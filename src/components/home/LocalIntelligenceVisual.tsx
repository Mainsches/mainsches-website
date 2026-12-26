"use client";

import { useEffect, useRef } from "react";
import { BookOpen, Database, FileText, Mail } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/types";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import {
  LocalIntelligenceEngine,
  type SourceAnchor,
} from "./localIntelligenceEngine";

type DiagramDict = Dictionary["home"]["heroDiagram"];

const SOURCES = [
  {
    key: "documents",
    icon: FileText,
    position: "top-0 left-0 sm:left-[1%] sm:top-[3%] lg:left-0 lg:top-[4%]",
  },
  {
    key: "emails",
    icon: Mail,
    position: "top-0 right-0 sm:right-[1%] sm:top-[3%] lg:right-0 lg:top-[4%]",
  },
  {
    key: "knowledge",
    icon: BookOpen,
    position: "bottom-0 left-0 sm:left-[1%] sm:bottom-[9%] lg:left-0 lg:bottom-[10%]",
  },
  {
    key: "businessData",
    icon: Database,
    position: "right-0 bottom-0 sm:right-[1%] sm:bottom-[9%] lg:right-0 lg:bottom-[10%]",
  },
] as const;

/**
 * Homepage-only hero visual: a dimensional local-intelligence core gathering
 * information from the business. Other pages keep their existing diagrams.
 */
export function LocalIntelligenceVisual({ dict }: { dict: DiagramDict }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const fallbackRef = useRef<SVGSVGElement>(null);
  const sourceRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const reduceMotion = useReducedMotionSafe();

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    let engine: LocalIntelligenceEngine;
    try {
      engine = new LocalIntelligenceEngine(canvas, {
        reducedMotion: reduceMotion,
        compact: window.innerWidth < 768,
      });
    } catch {
      return;
    }

    const readSources = (): SourceAnchor[] => {
      const stageBox = stage.getBoundingClientRect();
      const compact = window.innerWidth < 768;
      return sourceRefs.current.flatMap((node) => {
        if (!node) return [];
        const box = node.getBoundingClientRect();
        const centerY = box.top - stageBox.top + box.height / 2;
        // Labels sit close to the core on small screens: start the path at
        // the icon edge facing the core so it clears the icon and its text.
        const towardCore = centerY < stageBox.height / 2 ? 1 : -1;
        return [
          {
            x: box.left - stageBox.left + box.width / 2,
            y: compact
              ? centerY + towardCore * (box.height / 2 + 2)
              : centerY,
          },
        ];
      });
    };

    const syncSize = () => {
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      engine.resize(width, height, window.innerWidth < 768);
      engine.setSources(readSources());
    };

    let visible = true;
    let pageVisible = document.visibilityState === "visible";

    const syncPlayback = () => {
      engine.setReducedMotion(reduceMotion);
      if (visible && pageVisible && !reduceMotion) engine.start();
      else engine.stop();
      if (reduceMotion || !visible || !pageVisible) syncSize();
    };

    const resizeObserver = new ResizeObserver(() => {
      syncSize();
    });
    const intersection = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        syncPlayback();
      },
      { threshold: 0.12 },
    );

    const onVisibility = () => {
      pageVisible = document.visibilityState === "visible";
      syncPlayback();
    };

    const onPointer = (event: PointerEvent) => {
      if (reduceMotion || window.matchMedia("(pointer: coarse)").matches) return;
      const box = stage.getBoundingClientRect();
      engine.setPointer(
        ((event.clientX - box.left) / box.width) * 2 - 1,
        ((event.clientY - box.top) / box.height) * 2 - 1,
      );
    };

    const onPointerLeave = () => engine.clearPointer();

    syncSize();
    syncPlayback();
    if (fallbackRef.current) fallbackRef.current.style.opacity = "0";

    resizeObserver.observe(stage);
    // Right-aligned icons move when the web font changes the label width.
    for (const node of sourceRefs.current) {
      if (node?.parentElement) resizeObserver.observe(node.parentElement);
    }
    intersection.observe(stage);
    document.addEventListener("visibilitychange", onVisibility);
    stage.addEventListener("pointermove", onPointer);
    stage.addEventListener("pointerleave", onPointerLeave);

    return () => {
      engine.destroy();
      resizeObserver.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      stage.removeEventListener("pointermove", onPointer);
      stage.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [reduceMotion]);

  return (
    <figure aria-label={dict.ariaLabel} className="relative w-full">
      <div
        ref={stageRef}
        className="relative mx-auto aspect-[6/5] w-full max-w-[22.5rem] sm:aspect-square sm:max-w-[30rem] lg:max-w-none lg:min-h-[36rem] xl:min-h-[40rem]"
      >
        <svg
          ref={fallbackRef}
          aria-hidden="true"
          viewBox="0 0 400 400"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full transition-opacity duration-500"
        >
          <defs>
            <radialGradient id="li-fallback-glow" cx="50%" cy="42%" r="50%">
              <stop offset="0%" stopColor="rgba(212,175,55,0.16)" />
              <stop offset="70%" stopColor="rgba(212,175,55,0)" />
            </radialGradient>
            <radialGradient id="li-fallback-core" cx="38%" cy="34%" r="68%">
              <stop offset="0%" stopColor="rgba(58,48,30,0.9)" />
              <stop offset="100%" stopColor="rgba(12,12,13,0.2)" />
            </radialGradient>
          </defs>
          <circle cx="200" cy="168" r="150" fill="url(#li-fallback-glow)" />
          <circle cx="200" cy="168" r="86" fill="url(#li-fallback-core)" />
          {FALLBACK_DOTS.map((dot) => (
            <circle
              key={`${dot.x}-${dot.y}`}
              cx={dot.x}
              cy={dot.y}
              r={dot.r}
              fill="rgba(226,208,154,0.72)"
            />
          ))}
        </svg>

        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
        />

        {SOURCES.map((source, index) => {
          const Icon = source.icon;
          return (
            <div
              key={source.key}
              className={`absolute z-10 flex items-center gap-1.5 sm:gap-2 ${source.position}`}
            >
              <span
                ref={(node) => {
                  sourceRefs.current[index] = node;
                }}
                className="flex size-5 items-center justify-center text-gold sm:size-8"
              >
                <Icon aria-hidden="true" className="size-4" strokeWidth={1.5} />
              </span>
              <span className="font-mono text-xs tracking-[0.04em] text-ink-soft uppercase sm:text-[0.68rem] sm:tracking-[0.14em]">
                {dict[source.key]}
              </span>
            </div>
          );
        })}
      </div>
      <figcaption className="sr-only">{dict.ariaLabel}</figcaption>
    </figure>
  );
}

const FALLBACK_DOTS = [
  { x: 156, y: 148, r: 1.3 },
  { x: 188, y: 136, r: 1.1 },
  { x: 222, y: 142, r: 1.4 },
  { x: 248, y: 164, r: 1.2 },
  { x: 258, y: 196, r: 1.3 },
  { x: 246, y: 228, r: 1.1 },
  { x: 214, y: 250, r: 1.4 },
  { x: 178, y: 246, r: 1.2 },
  { x: 150, y: 220, r: 1.3 },
  { x: 142, y: 184, r: 1.1 },
  { x: 176, y: 176, r: 1 },
  { x: 210, y: 168, r: 1.2 },
  { x: 232, y: 190, r: 1 },
  { x: 220, y: 216, r: 1.1 },
  { x: 186, y: 214, r: 1.3 },
  { x: 168, y: 196, r: 1 },
  { x: 200, y: 188, r: 1.5 },
  { x: 198, y: 210, r: 1.1 },
  { x: 236, y: 176, r: 1 },
  { x: 164, y: 164, r: 1 },
];
