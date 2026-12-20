# Melvin Reeves

Personal site for Melvin Reeves, AI innovator, systems design engineer, and technology architect.

This repository also names a future AI systems engineering agent. That agent software is not in this repository. The site says so on the project card.

## What is true on the page

- The portrait is the photograph Melvin supplied.
- Technology labels distinguish tools this website uses from topics still being explored.
- Project cards describe concepts. The diesel link goes to a public repository that contains a readme, not a finished catalog.
- LinkedIn, GitHub, and The Melvin Reeves Show are names in the footer. They are not links until real URLs are approved.
- The contact form does not send email until the variables in `.env.example` are set and a test message succeeds. Until then, submitting the form says that nothing was delivered.

## Run locally

Requires Node.js 22.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

`npm run start` listens on port 3000. On a host that assigns `PORT`, run `npx next start -H 0.0.0.0 -p $PORT`.

## Verification

On 13 November 2026 the production build was checked with `npm run lint`, `npm run typecheck`, and `npm run build`. Lint and the type check finished with no errors. The build finished and printed one warning: `metadataBase` is unset until `SITE_URL` is set, so Next.js used `http://localhost:3000` while generating the social image URL. That is expected before a domain is chosen.

A browser pass against `next start` checked 1440, 1100, 768, 390, and 320 pixel widths. The page did not scroll sideways. Process and architecture selection worked with a click and with the keyboard. Reduced motion turned the diagram animation off. The mobile menu opened. Submitting a filled form returned the not-delivered message. Submitting an empty form showed field errors.

`npm audit --omit=dev` reported no production vulnerabilities. `npm audit` reported 8 moderate issues in the ESLint toolchain. The suggested fix downgrades `eslint-config-next` to the Next.js 15 line, so it was not applied.

There is no automated test suite. Do not describe one as passing.

## Contact email

Copy `.env.example` to `.env.local` and fill in:

- `CONTACT_TO` — the inbox Melvin chooses
- `CONTACT_FROM` — a sender on a domain the provider has verified
- `EMAIL_PROVIDER` — `resend` is the only provider this code calls
- `EMAIL_API_KEY` — the provider secret, server-side only
- `SITE_URL` — the public origin, used for the contact origin check, canonical URL, sitemap, and structured data

The Resend call uses `POST https://api.resend.com/emails` with a plain-text body and `reply_to`. It treats only a 2xx response as accepted. Do not describe the form as delivering mail until that call has succeeded once.

The rate limit is five posts an hour per address, stored in the memory of one Node process. It resets on restart and does not coordinate across multiple servers.

## Deploy

Do not deploy until Melvin approves the host, the domain, and the cost. Nothing in this repository has been deployed.
