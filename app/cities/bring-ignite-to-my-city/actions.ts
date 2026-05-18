'use server'

import { PROFESSOR } from '@/lib/data/contacts'

export type BringIgniteResult = { ok: true } | { ok: false; message: string }

export async function submitBringIgnite(
  formData: FormData,
): Promise<BringIgniteResult> {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const organization = String(formData.get('organization') ?? '').trim()
  const role = String(formData.get('role') ?? '').trim()
  const city = String(formData.get('city') ?? '').trim()
  const org_type = String(formData.get('org_type') ?? '').trim()
  const timeframe = String(formData.get('timeframe') ?? '').trim()
  const context = String(formData.get('context') ?? '').trim()

  if (
    !name ||
    !email ||
    !organization ||
    !role ||
    !city ||
    !org_type ||
    !timeframe ||
    !context
  ) {
    return { ok: false, message: 'Please fill in every field.' }
  }
  if (context.length < 50) {
    return {
      ok: false,
      message: 'Tell Dr. Morris more about your local context — at least 50 characters.',
    }
  }

  // TODO: send via Resend with replyTo set to inquirer email, routed to
  // PROFESSOR.email. Until RESEND_API_KEY is configured, log the routing.
  console.log('[bring-ignite-to-my-city]', {
    routeTo: PROFESSOR.email,
    name,
    email,
    organization,
    role,
    city,
    org_type,
    timeframe,
    contextLength: context.length,
  })

  return { ok: true }
}
