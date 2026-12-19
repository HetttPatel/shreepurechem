// Shared by the enquiry form (browser) and the /api/enquiry endpoint (server).

export type EnquiryField = 'name' | 'company' | 'email' | 'phone' | 'city' | 'message'
export type EnquiryErrors = Partial<Record<EnquiryField, string>>
export type Enquiry = Record<EnquiryField, string>

const MAX: Record<EnquiryField, number> = { name: 100, company: 150, email: 254, phone: 20, city: 100, message: 2000 }

export function validateEnquiry(raw: unknown): { ok: true; data: Enquiry } | { ok: false; errors: EnquiryErrors } {
  const input = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>
  const value = (key: EnquiryField) => (typeof input[key] === 'string' ? (input[key] as string).trim() : '')
  const data = Object.fromEntries((Object.keys(MAX) as EnquiryField[]).map((k) => [k, value(k)])) as Enquiry
  const errors: EnquiryErrors = {}

  if (!data.name) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) errors.email = 'Please enter a valid email address.'
  const digits = data.phone.replace(/\D/g, '').length
  if (!/^[+()\-.\s\d]+$/.test(data.phone) || digits < 7 || digits > 15) errors.phone = 'Please enter a valid phone number.'
  if (!data.message) errors.message = 'Please tell us what you need.'

  for (const key of Object.keys(MAX) as EnquiryField[]) {
    if (!errors[key] && data[key].length > MAX[key]) errors[key] = `Please keep this under ${MAX[key]} characters.`
  }

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data }
}
