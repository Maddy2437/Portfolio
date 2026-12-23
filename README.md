# Madhav Soni portfolio hero

A responsive, single-screen introduction built with React, TypeScript, Vite, Tailwind utilities, and component-scoped stylesheets.

## Run locally

Use Node.js 22 and npm. Install dependencies with `npm ci`, then start Vite with `npm run dev`. Run `npm run build` for TypeScript checks and the production bundle. `npm run preview` serves the built site.

## Source layout

| Path | Responsibility |
| --- | --- |
| `src/App.tsx` | Composes the navigation and main content. |
| `src/components/Navbar/` | Bracketed monogram, desktop links, mobile disclosure, and buttons for the portfolio panels. |
| `src/components/Hero/Hero.tsx` | Positions the introduction and scene for each viewport. |
| `src/components/Hero/HeroContent.tsx` | Renders the name, campus, tagline, calls to action, and social profiles. |
| `src/components/Hero/PlanetScene.tsx` | Loads responsive artwork independently of the text. |
| `src/components/UI/` | Reusable CTA buttons and social links with their styles. |
| `src/components/PortfolioDialog/` | Portfolio panel content and native dialog. |
| `src/components/Contact/` | Contact profiles, resume link, contact form, and delivery adapter. |
| `src/config/portfolio.ts` | Editable navigation targets, GitHub, LinkedIn, and contact email. |
| `src/styles/` | Global typography, design tokens, focus styles, and motion preferences. |
| `public/images/` | Optimized artwork cropped from the supplied reference. |
| `public/fonts/` | Self-hosted DM Sans and a name-specific wordmark font derived from the reference lettering. |

## Hero interactions

The navigation and hero calls to action scroll to the relevant portfolio sections. Contact and Get In Touch both lead to the contact section.

Move the pointer across the planet to shift the artwork. Select the planet to toggle illumination. Reduced motion skips the pointer movement and retains the illumination control.

## About and project navigation

Open `/#about` or choose About Me from the Hero. The About page and project details use hash routes so direct links, Back, and Forward work with static hosting. The original Hero components are preserved.

Place the approved original photo at `src/assets/about/portrait.jpg` (PNG, JPEG, and WebP also supported). The build picks it up automatically. While the photo is pending, the frame shows initials.

## Contact section

Open `/#contact`. The email links open a blank, addressed draft using the configured professional email in `src/config/portfolio.ts`. The phone links use the corresponding `tel:` URI. The Download Resume link downloads the exact approved `public/Madhav_Soni_Resume.pdf` file with that filename. Replace that file when the owner approves a new resume.

### Activate direct email delivery (EmailJS)

The contact form sends via EmailJS's REST API when the three public identifiers are configured. It never reports success until EmailJS returns an accepted response. Delivery cannot be activated by a code change alone: the owner must create and connect an EmailJS service and template. Do not reuse a client or employer's service.

1. Sign into [EmailJS](https://dashboard.emailjs.com/) and create an email service with a supported sender mailbox you control. Authorize the mailbox in the provider's own UI and copy the Service ID.
2. Create a Contact Us email template. Set the fields exactly as follows:

   | Template field | Value |
   | --- | --- |
   | To Email | `f20240517@goa.bits-pilani.ac.in` (literal, fixed recipient) |
   | From Name | `{{from_name}}` |
   | From Email | Default verified email address of the connected service |
   | Reply-To | `{{reply_to}}` |
   | Subject | `New portfolio message from {{from_name}}` |

   Use the following template body:

   ```text
   Name: {{from_name}}
   Email: {{from_email}}

   Message:
   {{message}}
   ```

   Save the template and copy its Template ID. Keep the recipient fixed and do not add visitor-controlled To, CC, or BCC fields. Use escaped double-brace variables rather than raw HTML. Keep auto-replies off unless deliberately configured.
3. Copy the account's **Public Key**. Never paste a mailbox password, private access token, or private API key into a Vite environment variable. The three identifiers below are intentionally public in the browser build.
4. For local testing, copy `.env.example` to `.env.local` and fill in the three identifiers. For deployment, open the existing Vercel portfolio project's Settings → Environment Variables. Add the following to Production (also Preview if desired) and save:

   ```dotenv
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

5. Redeploy the portfolio so Vite can embed the identifiers at build time. If your EmailJS plan supports origin restrictions, allow the exact production portfolio origin and only authorized development origins. Use EmailJS's provider-side limits and monitor the contact quota. CAPTCHA is not wired into this form; enabling mandatory CAPTCHA in the dashboard alone will cause submissions to fail.
6. Send one test via the deployed contact form and verify that it reaches the BITS mailbox (check Spam/Junk too). Inspect Reply-To and verify all three form fields are present. Acceptance by EmailJS and actual inbox delivery are separate checks.

[EmailJS REST API documentation](https://www.emailjs.com/docs/rest-api/send/).

The form validates required fields, rejects whitespace-only messages and malformed email addresses, prevents simultaneous duplicate submission, times out after 15 seconds, and displays explicit success or failure feedback. Without a configured provider it reports the unavailable delivery state and never claims a message was sent.

If an existing custom delivery adapter is already configured instead of EmailJS, `VITE_CONTACT_FORM_ENDPOINT` remains supported. That endpoint must accept a POST with JSON fields `name`, `email`, `message`, route the recipient server-side to the BITS mailbox, use the visitor email as Reply-To, and return HTTP 204 or a successful response containing `{"ok":true}` only after accepting the message. Configure its CORS, validation and anti-spam controls. Partial EmailJS settings fail closed rather than sending via another adapter.

The email-address link and the contact form are deliberately independent.
