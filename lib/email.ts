import { Resend } from "resend";

import { env } from "@/lib/env";

export const resend = new Resend(env.RESEND_API_KEY);

export async function sendEmail(input: { to: string; subject: string; html: string }) {
  return resend.emails.send({
    from: env.RESEND_FROM,
    ...input,
  });
}
