/**
 * @file lib/data/contacts.ts
 *
 * Real contact info for the McKenna Center and the UPBI program. Sourced
 * from public footers and contact pages on upbi.org + igniteupbi.org.
 *
 * Centralised here so we never hard-code an email in a component and never
 * have to grep across the codebase when an address changes.
 */

export const MCKENNA_ADDRESS = {
  building: 'McKenna Center for Human Development and Global Business',
  street: '4139 Jenkins Nanovic Halls',
  city: 'Notre Dame',
  region: 'IN',
  postal: '46556',
  country: 'United States',
} as const

export const PROFESSOR = {
  /** Display name on first reference. */
  fullName: 'Dr. Michael H. Morris',
  /** Display name on subsequent references on the same page. */
  shortName: 'Dr. Morris',
  /** Spoken-style honorific for in-paragraph use. */
  honorific: 'professor',
  /** Institution. */
  affiliation: 'McKenna Center for Human Development and Global Business · University of Notre Dame',
  /** Public-facing direct contact. */
  email: 'mmorri24@nd.edu',
  phone: '+1 574-631-9880',
} as const

/**
 * Inquiry-type → email mapping for the routed contact form. Each row maps
 * a "what's this about?" answer to the right inbox at the McKenna Center.
 */
export const CONTACT_ROUTING = {
  apply: {
    label: 'Applying to a cohort',
    email: 'mespino6@nd.edu',
    name: 'Program intake (Marisol Espino)',
  },
  partner: {
    label: 'Partnering with UPBI / bringing it to a new city',
    email: PROFESSOR.email,
    name: PROFESSOR.fullName,
  },
  mentor: {
    label: 'Becoming a mentor',
    email: 'mespino6@nd.edu',
    name: 'Program intake (Marisol Espino)',
  },
  press: {
    label: 'Press / media',
    email: 'mckennacenter@nd.edu',
    name: 'McKenna Center main',
  },
  donate: {
    label: 'Supporting the program',
    email: 'mckennacenter@nd.edu',
    name: 'McKenna Center main',
  },
  other: {
    label: 'Something else',
    email: 'mckennacenter@nd.edu',
    name: 'McKenna Center main',
  },
} as const

export type InquiryType = keyof typeof CONTACT_ROUTING

export const INQUIRY_OPTIONS = (
  Object.entries(CONTACT_ROUTING) as [InquiryType, (typeof CONTACT_ROUTING)[InquiryType]][]
).map(([value, info]) => ({ value, label: info.label }))

/** General-purpose email when in doubt. */
export const GENERAL_EMAIL = 'mckennacenter@nd.edu'
