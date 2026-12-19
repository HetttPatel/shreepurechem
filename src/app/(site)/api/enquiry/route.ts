import { primaryPhone } from '@/config/company'
import { submitEnquiry } from '@/services/enquiry'

/** Website enquiry submission: parses the request and maps the service result to HTTP. */
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null)
  if (!body || typeof body !== 'object') return Response.json({ message: 'Invalid request.' }, { status: 400 })

  const result = await submitEnquiry(body)
  if (result.ok) return Response.json({ ok: true }, { status: 201 })

  switch (result.reason) {
    case 'invalid':
      return Response.json({ message: 'Please correct the highlighted fields.', errors: result.errors }, { status: 400 })
    case 'spam':
      return Response.json({ message: 'Your enquiry could not be sent.' }, { status: 400 })
    case 'unavailable':
      return Response.json({ message: `Enquiries are not available right now. Please call ${primaryPhone.display} or message us on WhatsApp.` }, { status: 503 })
    default:
      return Response.json({ message: `We could not send your enquiry. Please try again or call ${primaryPhone.display}.` }, { status: 500 })
  }
}
