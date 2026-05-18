'use server'

import { CONTACT_ROUTING, type InquiryType } from '@/lib/data/contacts'

export type ContactResult = { ok: true } | { ok: false; message: string }

export async function submitContact(formData: FormData): Promise<ContactResult> {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const inquiry = String(formData.get('inquiry') ?? '').trim() as InquiryType | ''
  const city = String(formData.get('city') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()

  if (!name || !email || !inquiry || !message) {
    return { ok: false, message: 'Please fill in every required field.' }
  }
  if (message.length < 20) {
    return {
      ok: false,
      message: 'Tell us a bit more — at least 20 characters.',
    }
  }
  const route = CONTACT_ROUTING[inquiry]
  if (!route) {
    return { ok: false, message: 'That inquiry type isn&apos;t recognised.' }
  }

  // TODO: send via Resend once RESEND_API_KEY is set:
  //   resend.emails.send({ to: route.email, replyTo: email, ... })
  console.log('[contact form]', {
    name,
    email,
    inquiry,
    city,
    routeTo: route.email,
    length: message.length,
  })

  return { ok: true }
}
