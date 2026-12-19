import 'server-only'

export type MailMessage = { subject: string; text: string; replyTo?: string }

/** Where enquiries go. Two adapters exist, so tests and local development never send real email. */
export interface Mailer {
  send(message: MailMessage): Promise<void>
}

/** Sends through Resend's HTTP API. Needs no SDK. */
export function resendMailer(config: { apiKey: string; from: string; to: string }): Mailer {
  return {
    async send({ subject, text, replyTo }) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${config.apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: config.from, to: [config.to], subject, text, reply_to: replyTo }),
      })
      if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text()}`)
    },
  }
}

/** Prints the message instead of sending it. */
export const consoleMailer: Mailer = {
  async send({ subject, text }) {
    console.info(`[enquiry email]\n${subject}\n\n${text}`)
  },
}

/**
 * The mailer for this environment, or null when none is configured.
 * Production needs RESEND_API_KEY, ENQUIRY_FROM and ENQUIRY_TO. Development falls back to the console,
 * and ENQUIRY_MAILER=console forces it anywhere (used by tests and review previews).
 */
export function defaultMailer(env: NodeJS.ProcessEnv = process.env): Mailer | null {
  if (env.ENQUIRY_MAILER === 'console') return consoleMailer
  const { RESEND_API_KEY: apiKey, ENQUIRY_FROM: from, ENQUIRY_TO: to } = env
  if (apiKey && from && to) return resendMailer({ apiKey, from, to })
  return env.NODE_ENV === 'production' ? null : consoleMailer
}
