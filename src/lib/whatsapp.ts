/** wa.me link: the number with country code as digits only, plus an optional prefilled message. */
export function whatsappLink(phone: string, message?: string): string {
  const base = `https://wa.me/${phone.replace(/\D/g, '')}`;
  // encodeURIComponent keeps spaces as %20; URLSearchParams would turn them into "+",
  // which some WhatsApp clients show literally.
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Readable phone for display: "+57 316 374 1060" for Colombian mobiles, otherwise unchanged. */
export function formatPhone(phone: string): string {
  return phone.replace(/^(\+57)(\d{3})(\d{3})(\d{4})$/, '$1 $2 $3 $4');
}
