export type Enquiry = {
  name: string;
  email: string;
  phone?: string;
  service?: string;
  details: string;
  source: "contact" | "demo-edmavic" | "demo-cdc";
  institution?: string;
};

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEnquiry(e: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (!e.name.trim()) errors.name = "Tell us your name.";
  if (!EMAIL.test(e.email.trim())) errors.email = "Enter a valid email address.";
  const details = e.details.trim();
  if (details.length < 10) errors.details = "A few more words, please (10 characters minimum).";
  else if (details.length > 5000) errors.details = "Please keep it under 5000 characters.";
  return errors;
}

export function composeEnquiryMessage(e: Enquiry): string {
  const lines: [string, string | undefined][] = [
    ["Source", e.source],
    ["Institution", e.institution],
    ["Interested in", e.service],
  ];
  const meta = lines.filter(([, v]) => v?.trim()).map(([k, v]) => `${k}: ${v!.trim()}`);
  return [...meta, "", e.details.trim()].join("\n");
}

/** Variable names match the existing EmailJS template (NEXT_PUBLIC_TEMPLATE_ID1). */
export function toTemplateParams(e: Enquiry, captchaToken: string): Record<string, string> {
  const phone = e.phone?.trim() ?? "";
  return {
    name: e.name.trim(),
    email: e.email.trim(),
    phone,
    whatsapp: phone,
    message: composeEnquiryMessage(e),
    services: e.source,
    captcha_token: captchaToken,
  };
}

/** WhatsApp deep link with the enquiry prefilled; used when email sending is not configured. */
export function whatsappEnquiryUrl(whatsapp: string, e: Enquiry): string {
  const text = [`Hi WebMavic, I'm ${e.name.trim()} (${e.email.trim()}${e.phone?.trim() ? `, ${e.phone.trim()}` : ""}).`, composeEnquiryMessage(e)].join("\n\n");
  return `https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}
