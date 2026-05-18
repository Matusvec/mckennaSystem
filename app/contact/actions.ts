'use server'

export type ContactResult = { ok: true } | { ok: false; message: string }

export async function submitContact(formData: FormData): Promise<ContactResult> {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const inquiry = String(formData.get('inquiry') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()

  if (!name || !email || !inquiry || !message) {
    return { ok: false, message: 'Please fill in every field.' }
  }
  if (message.length < 20) {
    return {
      ok: false,
      message: 'Tell us a bit more — at least 20 characters.',
    }
  }

  // TODO: wire to Resend (server-side) once RESEND_API_KEY is in env.
  // For now log so the request leaves a trace during dev.
  console.log('[contact form]', { name, email, inquiry, length: message.length })

  return { ok: true }
}
