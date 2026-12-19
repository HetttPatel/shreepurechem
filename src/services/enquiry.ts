import 'server-only'

import { company } from '@/config/company'
import { validateEnquiry, type Enquiry, type EnquiryErrors } from '@/lib/enquiry-validation'

import { defaultMailer, type Mailer } from './mailer'

export type EnquiryResult =
  | { ok: true }
  | { ok: false; reason: 'invalid'; errors: EnquiryErrors }
  | { ok: false; reason: 'spam' | 'unavailable' | 'failed' }

function toMessage(e: Enquiry) {
  const text = [
    `Name: ${e.name}`,
    `Company: ${e.company || '-'}`,
    `Email: ${e.email}`,
    `Phone: ${e.phone}`,
    `City: ${e.city || '-'}`,
    '',
    e.message,
  ].join('\n')
  return { subject: `Website enquiry from ${e.name}`, text, replyTo: e.email }
}

/**
 * Handles one website enquiry end to end: spam check, validation, then email.
 * Pass a mailer in tests; by default the environment's mailer is used.
 */
export async function submitEnquiry(raw: unknown, mailer: Mailer | null = defaultMailer()): Promise<EnquiryResult> {
  // Honeypot: a hidden field that people never fill in but spam bots do.
  const trap = raw && typeof raw === 'object' ? (raw as Record<string, unknown>).website : undefined
  if (typeof trap === 'string' && trap.trim() !== '') return { ok: false, reason: 'spam' }

  const checked = validateEnquiry(raw)
  if (!checked.ok) return { ok: false, reason: 'invalid', errors: checked.errors }

  if (!mailer) return { ok: false, reason: 'unavailable' }
  try {
    await mailer.send(toMessage(checked.data))
    return { ok: true }
  } catch (error) {
    console.error(`Enquiry email to ${company.name} failed`, error)
    return { ok: false, reason: 'failed' }
  }
}
