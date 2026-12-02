import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import type { ContactEntranceItem } from './useContactEntrance';
import { ContactIcon } from './ContactIcon';
import { contactDraft, contactEndpoint, deliverContact, type ContactMessage } from './delivery';

type Submission =
  | { state: 'idle' | 'sending' | 'sent' }
  | { state: 'error' | 'draft'; href: string };

export function ContactForm({ entrance, start }: { entrance: ContactEntranceItem; start: number }) {
  const [submission, setSubmission] = useState<Submission>({ state: 'idle' });
  const pending = useRef<AbortController | null>(null);

  useEffect(() => () => pending.current?.abort(), []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const message: ContactMessage = {
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      message: String(data.get('message') ?? '').trim(),
    };
    for (const key of ['name', 'message'] as const) {
      if (message[key]) continue;
      const field = form.elements.namedItem(key) as HTMLInputElement | HTMLTextAreaElement;
      field.setCustomValidity(key === 'name' ? 'Enter your name.' : 'Enter a message.');
      field.reportValidity();
      return;
    }

    const href = contactDraft(message);
    if (!contactEndpoint) {
      setSubmission({ state: 'draft', href });
      return;
    }

    const controller = new AbortController();
    pending.current = controller;
    setSubmission({ state: 'sending' });
    const timeout = window.setTimeout(() => controller.abort(), 15_000);
    try {
      await deliverContact(contactEndpoint, message, controller.signal);
      if (!form.isConnected) return;
      form.reset();
      setSubmission({ state: 'sent' });
    } catch {
      if (form.isConnected) setSubmission({ state: 'error', href });
    } finally {
      window.clearTimeout(timeout);
      pending.current = null;
    }
  }

  const sending = submission.state === 'sending';
  function resetFeedback() {
    if (submission.state !== 'idle' && !sending) setSubmission({ state: 'idle' });
  }

  return (
    <div className="contact-panel">
      <header className="contact-panel-heading">
        <motion.span className="contact-icon" {...entrance(start)}><ContactIcon name="email" /></motion.span>
        <motion.div {...entrance(start)}><h3>Send a Message</h3><p>I’ll get back to you as soon as possible.</p></motion.div>
      </header>
      <form className="contact-form" onSubmit={submit} onInput={resetFeedback} aria-busy={sending}>
        <fieldset disabled={sending} className="contact-fields">
          <motion.label {...entrance(start + 1)}>
            <span>Your Name</span>
            <span className="contact-field"><ContactIcon name="user" />
              <input type="text" name="name" placeholder="Enter your name" autoComplete="name" required maxLength={100}
                onInput={event => event.currentTarget.setCustomValidity('')} />
            </span>
          </motion.label>
          <motion.label {...entrance(start + 2)}>
            <span>Your Email</span>
            <span className="contact-field"><ContactIcon name="email" />
              <input type="email" name="email" placeholder="Enter your email" autoComplete="email" required maxLength={254} />
            </span>
          </motion.label>
          <motion.label className="contact-message" {...entrance(start + 3)}>
            <span>Message</span>
            <span className="contact-field"><ContactIcon name="message" />
              <textarea name="message" placeholder="Write your message..." required maxLength={5000}
                onInput={event => event.currentTarget.setCustomValidity('')} />
            </span>
          </motion.label>
        </fieldset>
        <motion.button className="contact-cta contact-send" {...entrance(start + 4)} type="submit" disabled={sending}>
          <ContactIcon name="send" />{sending ? 'Sending…' : 'Send Message'}<ContactIcon name="arrow" />
        </motion.button>
        {submission.state === 'sent' && <p className="contact-feedback" role="status">Message sent. Thanks for reaching out!</p>}
        {(submission.state === 'error' || submission.state === 'draft') && (
          <p className="contact-feedback" role={submission.state === 'error' ? 'alert' : 'status'}>
            {submission.state === 'error' ? 'Delivery could not be confirmed. ' : 'Direct delivery is unavailable. '}
            <a href={submission.href}>Open your draft in your email app</a>.
          </p>
        )}
      </form>
    </div>
  );
}
