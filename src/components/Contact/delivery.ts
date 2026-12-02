import { contactEmail } from '../../config/portfolio';

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

export const contactEndpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim();

export function contactDraft({ name, email, message }: ContactMessage) {
  const subject = encodeURIComponent('Portfolio message from ' + name);
  const body = encodeURIComponent(message + '\n\nFrom ' + name + ' (' + email + ')');
  return `mailto:${contactEmail}?subject=${subject}&body=${body}`;
}

export async function deliverContact(endpoint: string, message: ContactMessage, signal: AbortSignal) {
  const response = await fetch(endpoint, {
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
