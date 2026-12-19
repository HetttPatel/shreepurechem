import config from '@payload-config'
import { getPayload } from 'payload'

import { validateEnquiry } from '@/lib/enquiry-validation'

/** Website enquiry submission — the only way enquiries are created. */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  if (!body || typeof body !== 'object') return Response.json({ message: 'Invalid request.' }, { status: 400 })

  // Honeypot: a hidden field people never fill in, but spam bots do.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return Response.json({ message: 'Your enquiry could not be sent.' }, { status: 400 })
  }

  const result = validateEnquiry(body)
  if (!result.ok) {
    return Response.json({ message: 'Please correct the highlighted fields.', errors: result.errors }, { status: 400 })
  }

  const { data } = result
  const payload = await getPayload({ config })
  try {
    await payload.create({
      collection: 'enquiries',
      overrideAccess: true,
      data: {
        name: data.name,
        company: data.company || undefined,
        email: data.email,
        phone: data.phone,
        city: data.city || undefined,
        message: data.message,
      },
    })
  } catch (error) {
    payload.logger.error({ err: error, msg: 'Failed to save website enquiry' })
    return Response.json({ message: 'We could not save your enquiry. Please try again or call us.' }, { status: 500 })
  }

  return Response.json({ ok: true }, { status: 201 })
}
