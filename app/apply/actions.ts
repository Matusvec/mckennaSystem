'use server'

export type ApplicationInput = {
  name: string
  email: string
  city: string
  country: string
  business_name: string
  stage: string
  industry: string
  revenue: string
  biggest_thing: string
  ferpa_consent: boolean
}

export type ApplicationResult = { ok: true } | { ok: false; message: string }

export async function submitApplication(
  input: ApplicationInput,
): Promise<ApplicationResult> {
  if (!input.ferpa_consent) {
    return {
      ok: false,
      message: "Please confirm consent before submitting.",
    }
  }
  if (input.biggest_thing.trim().length < 30) {
    return {
      ok: false,
      message: "We need at least 30 characters on the open-ended answer.",
    }
  }

  // TODO: insert into `applications` table once Track A schema is live.
  // TODO: send confirmation email via Resend once RESEND_API_KEY is set.
  // For now log so a dev can see the data leaves the client.
  console.log('[apply form]', {
    ...input,
    biggest_thing_len: input.biggest_thing.length,
  })

  return { ok: true }
}
