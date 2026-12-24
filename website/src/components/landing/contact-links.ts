export type ContactNumbers = {
  /** International numbers in E.164 format, including the leading plus sign. */
  whatsAppNumber?: string
  phoneNumber?: string
}

// LegalLife publishes the same number for calls and WhatsApp.
export const officePhone = '+66 92 903 0913'
export const officeEmail = 'legallife26@gmail.com'
export const officeMap = 'https://www.google.com/maps?cid=17746569236660213245'
export const legalName = 'LEGAL LIFE CO., LTD.'
const officeNumber = officePhone.replaceAll(' ', '')
export const officeNumbers = { phoneNumber: officeNumber, whatsAppNumber: officeNumber }

function internationalNumber(value?: string) {
  const number = value?.trim()
  return number && /^\+[1-9]\d{1,14}$/.test(number) ? number : undefined
}

export function contactLinks({ whatsAppNumber, phoneNumber }: ContactNumbers) {
  const chat = internationalNumber(whatsAppNumber)
  const phone = internationalNumber(phoneNumber)
  return {
    whatsApp: chat ? `https://wa.me/${chat.slice(1)}` : undefined,
    phone: phone ? `tel:${phone}` : undefined,
  }
}
