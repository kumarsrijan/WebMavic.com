"use client";
import emailjs from "@emailjs/browser";
import { useCallback, useRef, useState } from "react";
import { site } from "@/content/site";
import { toTemplateParams, whatsappEnquiryUrl, type Enquiry } from "@/lib/enquiry";

export type SendStatus = "idle" | "sending" | "sent" | "error" | "whatsapp";

// Read at call time; Next inlines NEXT_PUBLIC_* values at build.
function emailConfig() {
  const serviceId = process.env.NEXT_PUBLIC_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_TEMPLATE_ID1;
  const publicKey = process.env.NEXT_PUBLIC_PUBLIC_KEY;
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  return serviceId && templateId && publicKey && siteKey ? { serviceId, templateId, publicKey, siteKey } : null;
}

export function turnstileSiteKey(): string | undefined {
  return emailConfig()?.siteKey;
}

export function useEmailSend() {
  const [status, setStatus] = useState<SendStatus>("idle");
  const inFlight = useRef(false);

  const send = useCallback(async (enquiry: Enquiry, token: string) => {
    if (inFlight.current) return; // no double submit
    const cfg = emailConfig();
    if (!cfg) {
      // No email service keys in this build: hand the enquiry to WhatsApp, prefilled, so it still reaches us.
      window.open(whatsappEnquiryUrl(site.whatsapp, enquiry), "_blank", "noopener");
      setStatus("whatsapp");
      return;
    }
    inFlight.current = true;
    setStatus("sending");
    try {
      await emailjs.send(cfg.serviceId, cfg.templateId, toTemplateParams(enquiry, token), { publicKey: cfg.publicKey });
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  }, []);

  return { status, send };
}
