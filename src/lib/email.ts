import { env } from "@/lib/env";

export interface EmailPayload {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail(payload: EmailPayload): Promise<{ success: boolean; id?: string; error?: string }> {
  if (process.env.NODE_ENV === "development" || env.RESEND_API_KEY === "mock_resend_key") {
    console.log(
      `\x1b[34m[Email Dispatch (Mock)]\x1b[0m To: ${payload.to}\nSubject: ${payload.subject}`
    );
    return { success: true, id: `mock_email_${Date.now()}` };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "As-Sunnah Foundation <events@assunnahfoundation.org>",
        to: payload.to,
        subject: payload.subject,
        html: payload.html,
      }),
    });

    const data = await res.json();
    if (res.ok) {
      return { success: true, id: data.id };
    }
    return { success: false, error: data.message || "Failed to dispatch email" };
  } catch (err: unknown) {
    const error = err instanceof Error ? err.message : "Email error";
    return { success: false, error };
  }
}
