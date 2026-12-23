export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();
const emailJsEndpoint = 'https://api.emailjs.com/api/v1.0/email/send';

// Preserve support for an existing, separately configured server-side adapter.
// A partially configured EmailJS integration must fail closed rather than route to another service.
const legacyEndpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim();
const emailJsConfigured = Boolean(serviceId && templateId && publicKey);
const emailJsRequested = Boolean(serviceId || templateId || publicKey);
export const contactDeliveryConfigured = emailJsConfigured || (!emailJsRequested && Boolean(legacyEndpoint));

export async function deliverContact(message: ContactMessage, signal: AbortSignal) {
  if (emailJsConfigured) {
    const response = await fetch(emailJsEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        template_params: {
          from_name: message.name,
          from_email: message.email,
          reply_to: message.email,
          message: message.message,
        },
      }),
      signal,
    });
    // EmailJS documents HTTP 200 with body OK on accepted submission.
    if (response.status === 200) {
      const result = (await response.text()).trim();
      if (result === 'OK' || result === '"OK"') return;
    }
    throw new Error('EmailJS did not confirm acceptance.');
  }

  if (!emailJsRequested && legacyEndpoint) {
    const response = await fetch(legacyEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(message),
      signal,
    });
    if (response.ok) {
      if (response.status === 204) return;
      const result = await response.json() as { ok?: boolean } | null;
      if (result?.ok === true) return;
    }
    throw new Error('Contact message was not accepted.');
  }

  throw new Error('Contact email delivery is not configured.');
}
