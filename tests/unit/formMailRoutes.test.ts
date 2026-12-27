import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const sendMail = vi.fn().mockResolvedValue({});

vi.mock("nodemailer", () => ({
  default: {
    createTransport: () => ({ sendMail }),
  },
}));

async function postPilot(body: Record<string, unknown>) {
  const { POST } = await import("../../app/api/pilot/route");
  return POST(
    new Request("http://localhost/api/pilot", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "203.0.113.50",
      },
      body: JSON.stringify(body),
    }),
  );
}

async function postServices(body: Record<string, unknown>) {
  const { POST } = await import("../../app/api/services/route");
  return POST(
    new Request("http://localhost/api/services", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "203.0.113.50",
      },
      body: JSON.stringify(body),
    }),
  );
}

const pilotPayload = {
  name: "Alex Example",
  email: "alex@example.com",
  company: "Example GmbH",
  role: "Owner",
  interest: "pilot",
  message: "We would like to evaluate Mainsches Hub in a pilot.",
  consent: true,
  website: "",
  formStartedAt: Date.now() - 60_000,
};

const servicesPayload = {
  name: "Alex Example",
  email: "alex@example.com",
  company: "Example GmbH",
  phone: "+41 79 000 00 00",
  interest: "toolConsulting",
  message: "Valid message for services enquiry testing.",
  locale: "en",
  website: "",
  formStartedAt: Date.now() - 60_000,
};

describe("form notification emails", () => {
  beforeEach(() => {
    sendMail.mockClear();
    vi.stubEnv("SMTP_HOST", "smtp.example.com");
    vi.stubEnv("SMTP_PORT", "587");
    vi.stubEnv("SMTP_USER", "notify@example.com");
    vi.stubEnv("SMTP_PASS", "secret");
    vi.stubEnv("CONTACT_TO", "inbox@mainsches.com");
    vi.resetModules();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("pilot mail body does not include the client IP", async () => {
    const response = await postPilot(pilotPayload);
    expect(response.status).toBe(200);
    expect(sendMail).toHaveBeenCalledOnce();
    const mail = sendMail.mock.calls[0]![0] as {
      text: string;
      html: string;
    };
    expect(mail.text).not.toMatch(/\bIP\b|203\.0\.113\.50/);
    expect(mail.html).not.toMatch(/\bIP\b|203\.0\.113\.50/);
  });

  it("services mail body does not include the client IP", async () => {
    const response = await postServices(servicesPayload);
    expect(response.status).toBe(200);
    expect(sendMail).toHaveBeenCalledOnce();
    const mail = sendMail.mock.calls[0]![0] as {
      text: string;
      html: string;
    };
    expect(mail.text).not.toMatch(/\bIP\b|203\.0\.113\.50/);
    expect(mail.html).not.toMatch(/\bIP\b|203\.0\.113\.50/);
  });
});