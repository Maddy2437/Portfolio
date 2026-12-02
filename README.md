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

Place the approved original photo at `src/assets/about/portrait.jpg` (PNG, JPEG, and WebP also supported) and the résumé at `src/assets/about/resume.pdf`. The build picks them up automatically. While these assets are pending, the frame shows initials and the résumé control is disabled.

## Contact section

Open `/#contact` to reach the contact section. A real resume at `src/assets/about/resume.pdf` is picked up at build time. Set `VITE_RESUME_URL` to use another approved asset.

Set `VITE_CONTACT_FORM_ENDPOINT` before building to enable direct delivery. The endpoint must accept a `POST` with JSON fields `name`, `email`, and `message`, then return HTTP 204 or a successful JSON response containing `{"ok":true}` after accepting the message. Configure CORS for the portfolio origin if the endpoint is hosted elsewhere. Keep delivery credentials, recipient routing, validation, and spam controls on the server. Without an endpoint, the form validates the fields and provides an email draft for visitors to send from their email app.
