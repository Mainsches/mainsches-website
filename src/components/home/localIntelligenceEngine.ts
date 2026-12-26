/**
 * Procedural renderer for the homepage intelligence core.
 *
 * Geometry lives in 3D and is projected with one perspective camera.
 * Animation state stays in this module so frames never re-render React.
 */

export interface SourceAnchor {
  x: number;
  y: number;
}

export interface EngineOptions {
  reducedMotion: boolean;
  compact: boolean;
}

interface Particle {
  x: number;
  y: number;
  z: number;
  size: number;
  twinkle: number;
  shell: number;
}

interface Projected {
  x: number;
  y: number;
  z: number;
  scale: number;
  depth: number;
}

const GOLD = { r: 212, g: 175, b: 55 };
const CHAMPAGNE = { r: 226, g: 208, b: 154 };
const IVORY = { r: 244, g: 236, b: 214 };

function rgba(
  color: { r: number; g: number; b: number },
  alpha: number,
): string {
  return `rgba(${color.r},${color.g},${color.b},${alpha})`;
}

function fibonacciSphere(
  count: number,
  radius: number,
  phase: number,
  size: number,
): Particle[] {
  const particles: Particle[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i += 1) {
    const y = count === 1 ? 0 : 1 - (i / (count - 1)) * 2;
    const ring = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i + phase;
    const jitter = (((i * 17) % 11) - 5) * 0.0045;
    particles.push({
      x: Math.cos(theta) * ring * radius + jitter,
      y: y * radius + jitter * 0.6,
      z: Math.sin(theta) * ring * radius - jitter * 0.4,
      size,
      twinkle: (i * 0.173) % 1,
      shell: radius,
    });
  }
  return particles;
}

function rotate(
  x: number,
  y: number,
  z: number,
  yaw: number,
  pitch: number,
): { x: number; y: number; z: number } {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const x1 = x * cy + z * sy;
  const z1 = -x * sy + z * cy;
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  return {
    x: x1,
    y: y * cp - z1 * sp,
    z: y * sp + z1 * cp,
  };
}

function project(
  x: number,
  y: number,
  z: number,
  cx: number,
  cy: number,
  radius: number,
): Projected {
  const perspective = 2.85;
  const scale = perspective / (perspective + z);
  return {
    x: cx + x * scale * radius,
    y: cy + y * scale * radius,
    z,
    scale,
    depth: Math.min(1, Math.max(0, (z + 1.05) / 2.1)),
  };
}

function nearestNeighbors(particles: Particle[], k: number): number[][] {
  return particles.map((particle, index) => {
    const ranked = particles
      .map((other, otherIndex) => {
        if (otherIndex === index || other.shell !== particle.shell) {
          return { otherIndex, dist: Infinity };
        }
        const dx = particle.x - other.x;
        const dy = particle.y - other.y;
        const dz = particle.z - other.z;
        return { otherIndex, dist: dx * dx + dy * dy + dz * dz };
      })
      .sort((a, b) => a.dist - b.dist)
      .slice(0, k)
      .map((entry) => entry.otherIndex);
    return ranked;
  });
}

function quadratic(
  t: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number,
): { x: number; y: number } {
  const u = 1 - t;
  return {
    x: u * u * ax + 2 * u * t * bx + t * t * cx,
    y: u * u * ay + 2 * u * t * by + t * t * cy,
  };
}

export class LocalIntelligenceEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private particles: Particle[] = [];
  private neighbors: number[][] = [];
  private width = 0;
  private height = 0;
  private compact = false;
  private reducedMotion = false;
  private running = false;
  private frame = 0;
  private clockOrigin = 0;
  private lastTime = 0;
  private yaw = 0.62;
  private pitch = -0.22;
  private pointerX = 0;
  private pointerY = 0;
  private sources: SourceAnchor[] = [];

  constructor(canvas: HTMLCanvasElement, options: EngineOptions) {
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) {
      throw new Error("Canvas 2D context unavailable");
    }
    this.canvas = canvas;
    this.ctx = ctx;
    this.reducedMotion = options.reducedMotion;
    this.compact = options.compact;
    this.rebuildParticles();
  }

  setSources(sources: SourceAnchor[]) {
    this.sources = sources;
  }

  setReducedMotion(reduced: boolean) {
    this.reducedMotion = reduced;
    if (reduced) {
      this.stop();
      this.draw(0);
    }
  }

  resize(width: number, height: number, compact: boolean) {
    const densityChanged = compact !== this.compact;
    this.compact = compact;
    this.width = width;
    this.height = height;
    const dpr = Math.min(window.devicePixelRatio || 1, compact ? 1.5 : 2);
    this.canvas.width = Math.max(1, Math.round(width * dpr));
    this.canvas.height = Math.max(1, Math.round(height * dpr));
    this.canvas.style.width = `${width}px`;
    this.canvas.style.height = `${height}px`;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (densityChanged) this.rebuildParticles();
    if (!this.running) this.draw(this.reducedMotion ? 0 : this.lastTime);
  }

  setPointer(nx: number, ny: number) {
    this.pointerX = nx;
    this.pointerY = ny;
  }

  clearPointer() {
    this.pointerX = 0;
    this.pointerY = 0;
  }

  start() {
    if (this.reducedMotion || this.running) {
      this.draw(this.reducedMotion ? 0 : this.lastTime);
      return;
    }
    this.running = true;
    this.clockOrigin = performance.now() - this.lastTime * 1000;
    const tick = (now: number) => {
      if (!this.running) return;
      this.lastTime = (now - this.clockOrigin) / 1000;
      this.draw(this.lastTime);
      this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
  }

  stop() {
    this.running = false;
    if (this.frame) cancelAnimationFrame(this.frame);
    this.frame = 0;
  }

  destroy() {
    this.stop();
  }

  private rebuildParticles() {
    const outer = this.compact ? 188 : 520;
    const mid = this.compact ? 72 : 190;
    const core = this.compact ? 32 : 88;
    this.particles = [
      ...fibonacciSphere(outer, 1, 0, 1),
      ...fibonacciSphere(mid, 0.68, 0.55, 0.78),
      ...fibonacciSphere(core, 0.3, 1.2, 0.7),
    ];
    this.neighbors = nearestNeighbors(this.particles, this.compact ? 2 : 3);
  }

  private coreMetrics() {
    const cx = this.width * 0.5;
    const cy = this.compact ? this.height * 0.38 : this.height * 0.48;
    const radius = this.compact
      ? this.width * 0.28
      : Math.min(this.width, this.height) * 0.31;
    return { cx, cy, radius };
  }

  private draw(time: number) {
    const { ctx, width, height } = this;
    if (width < 2 || height < 2) return;

    ctx.clearRect(0, 0, width, height);

    const { cx, cy, radius } = this.coreMetrics();
    const breath = this.reducedMotion ? 1 : 1 + Math.sin(time * 0.48) * 0.016;

    if (!this.reducedMotion) {
      const targetYaw = 0.62 + time * 0.07 + this.pointerX * 0.16;
      const targetPitch =
        -0.22 + Math.sin(time * 0.19) * 0.035 + this.pointerY * 0.09;
      this.yaw += (targetYaw - this.yaw) * 0.04;
      this.pitch += (targetPitch - this.pitch) * 0.04;
    }

    this.drawAtmosphere(cx, cy, radius);
    this.drawSources(cx, cy, radius * breath, time);
    this.drawVolume(cx, cy, radius * breath);
    this.drawNetwork(cx, cy, radius * breath, time);
  }

  private drawAtmosphere(cx: number, cy: number, radius: number) {
    const { ctx } = this;
    const glow = ctx.createRadialGradient(
      cx,
      cy,
      radius * 0.1,
      cx,
      cy,
      radius * 2.35,
    );
    glow.addColorStop(0, "rgba(212,175,55,0.11)");
    glow.addColorStop(0.42, "rgba(212,175,55,0.03)");
    glow.addColorStop(1, "rgba(11,11,12,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, this.width, this.height);
  }

  private drawVolume(cx: number, cy: number, radius: number) {
    const { ctx } = this;
    const body = ctx.createRadialGradient(
      cx - radius * 0.26,
      cy - radius * 0.3,
      radius * 0.04,
      cx,
      cy,
      radius * 1.08,
    );
    body.addColorStop(0, "rgba(62,50,30,0.42)");
    body.addColorStop(0.28, "rgba(22,18,14,0.72)");
    body.addColorStop(0.62, "rgba(12,11,10,0.5)");
    body.addColorStop(1, "rgba(11,11,12,0)");
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.08, 0, Math.PI * 2);
    ctx.fillStyle = body;
    ctx.fill();

    const nucleus = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 0.34);
    nucleus.addColorStop(0, "rgba(226,208,154,0.16)");
    nucleus.addColorStop(0.45, "rgba(212,175,55,0.05)");
    nucleus.addColorStop(1, "rgba(212,175,55,0)");
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.34, 0, Math.PI * 2);
    ctx.fillStyle = nucleus;
    ctx.fill();

    const rim = ctx.createRadialGradient(
      cx,
      cy,
      radius * 0.9,
      cx,
      cy,
      radius * 1.08,
    );
    rim.addColorStop(0, "rgba(226,208,154,0)");
    rim.addColorStop(0.55, "rgba(226,208,154,0.10)");
    rim.addColorStop(1, "rgba(226,208,154,0)");
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.08, 0, Math.PI * 2);
    ctx.fillStyle = rim;
    ctx.fill();
  }

  private drawNetwork(cx: number, cy: number, radius: number, time: number) {
    const { ctx, particles, neighbors } = this;
    const projected: Projected[] = particles.map((particle) => {
      const drift = this.reducedMotion
        ? 1
        : 1 + Math.sin(time * 0.7 + particle.twinkle * 8) * 0.012;
      const spun = rotate(
        particle.x * drift,
        particle.y * drift,
        particle.z * drift,
        this.yaw,
        this.pitch,
      );
      return project(spun.x, spun.y, spun.z, cx, cy, radius);
    });

    ctx.lineCap = "round";
    for (let i = 0; i < particles.length; i += 1) {
      const a = projected[i];
      const links = neighbors[i];
      const particle = particles[i];
      if (!a || !links || !particle || particle.shell < 0.9) continue;
      for (const j of links) {
        if (j < i) continue;
        const b = projected[j];
        if (!b) continue;
        const depth = (a.depth + b.depth) * 0.5;
        if (depth < 0.32) continue;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = rgba(CHAMPAGNE, 0.05 + depth * 0.16);
        ctx.lineWidth = this.compact ? 0.5 : 0.65;
        ctx.stroke();
      }
    }

    const order = projected
      .map((point, index) => ({ point, index }))
      .sort((left, right) => left.point.z - right.point.z);

    for (const { point, index } of order) {
      const particle = particles[index];
      if (!particle) continue;
      const twinkle = this.reducedMotion
        ? 0.88
        : 0.78 + Math.sin(time * 1.15 + particle.twinkle * 14) * 0.16;
      const depth = point.depth;
      const limb = 1 - Math.min(1, Math.abs(point.z));
      const alpha = (0.05 + depth * 0.88 + limb * 0.1) * twinkle;
      const size =
        (this.compact ? 0.95 : 1.28) *
        particle.size *
        (0.55 + depth * 0.85 + limb * 0.2) *
        point.scale;
      ctx.beginPath();
      ctx.arc(point.x, point.y, Math.max(0.35, size), 0, Math.PI * 2);
      ctx.fillStyle = rgba(depth > 0.7 ? IVORY : depth > 0.4 ? CHAMPAGNE : GOLD, alpha);
      ctx.fill();
    }
  }

  private drawSources(cx: number, cy: number, radius: number, time: number) {
    const { ctx } = this;
    this.sources.forEach((source, index) => {
      const dx = source.x - cx;
      const dy = source.y - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const attachX = cx + (dx / dist) * radius * 0.92;
      const attachY = cy + (dy / dist) * radius * 0.92;
      const bend =
        (index % 2 === 0 ? 1 : -1) * Math.min(this.width, this.height) * 0.07;
      const mx = (source.x + attachX) / 2 + (-dy / dist) * bend;
      const my = (source.y + attachY) / 2 + (dx / dist) * bend;

      ctx.beginPath();
      ctx.moveTo(source.x, source.y);
      ctx.quadraticCurveTo(mx, my, attachX, attachY);
      ctx.strokeStyle = "rgba(212,175,55,0.2)";
      ctx.lineWidth = 1;
      ctx.stroke();

      const pulse = this.reducedMotion ? 0.58 : (time * 0.16 + index * 0.24) % 1;
      const head = quadratic(pulse, source.x, source.y, mx, my, attachX, attachY);
      const tail = quadratic(
        Math.max(0, pulse - 0.07),
        source.x,
        source.y,
        mx,
        my,
        attachX,
        attachY,
      );

      ctx.beginPath();
      ctx.moveTo(tail.x, tail.y);
      ctx.lineTo(head.x, head.y);
      ctx.strokeStyle = "rgba(236,220,176,0.62)";
      ctx.lineWidth = 1.35;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(head.x, head.y, 1.55, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(244,236,214,0.92)";
      ctx.fill();
    });
  }
}
