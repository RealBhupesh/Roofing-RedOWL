# RedOwl Roofing

A website concept for roofing and home-service contractors, by [RedOwl Studio](https://redowl.studio). The business is fictional. Nothing typed into the site is sent or stored, and every page asks search engines not to index it.

Built with Next.js 16 (App Router, fully static pages), React 19, TypeScript and Tailwind CSS 4.

## Run it

Needs Node 22 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. To see the version visitors would get:

```bash
npm run build
npm run start
```

No environment variables are needed. `.env.example` lists the two that exist:

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_MODE` | `demo` | `demo` or `production`. Anything else stops the build. |
| `NEXT_PUBLIC_SITE_URL` | none | Absolute URL used for social sharing links. Required, with `https://`, in production. |

Both are read at build time. Rebuild after changing them.

## Change the content

| To change | Edit |
| --- | --- |
| Name, wordmark, colors, contact details, navigation | `config/site.ts` |
| Services, projects, materials, questions | `content/*.ts` |
| Type scale, spacing, the shared roof slope (`--pitch`) | `app/globals.css` |
| Form questions and messages | `lib/estimate-schema.ts` |

Phone, email, address, credentials and social links appear only once they are filled in. While they are empty there is no placeholder and no dead link.

Adding an entry to `content/services.ts` or `content/projects.ts` creates its page. A new service also needs adding to `serviceValues` in `lib/estimate-schema.ts`.

## Adapt it for a client

Production mode is closed until it is earned. With `NEXT_PUBLIC_SITE_MODE=production`, the build stops and lists what is missing until `config/site.ts` has:

- an `https://` site URL, a phone number, an email address and at least one service area;
- `approvals` for content, imagery, the privacy notice and tested lead delivery, each set to `true` by a person who checked.

**Lead delivery does not exist yet.** `lib/estimate-adapter.ts` defines the boundary, and the production branch throws on purpose. Build a server handler that validates again, limits abuse and confirms delivery, then test it end to end before approving it. Setting `leadDeliveryTested: true` without doing so gives visitors a form that fails.

Replace the illustrative projects with the client's own approved photographs, and the privacy page with a notice the client has approved. Both are written for a demonstration.

## Images and type

- **Photographs** are used under the [Unsplash License](https://unsplash.com/license). Photographer, source and any retouching for each one are in `content/credits.ts`.
- **Roof layers and material studies** are original 3D renders, made with `art/roof.py` (Blender's `bpy` module).
- **The evening light** is original: a WebGL shader in `components/shared/light-field.tsx`. `art/light.mjs` saves its first frame as the still used everywhere else, and wherever WebGL or motion is off.
- **The coverage map** is original, made with `art/contours.mjs`. Its towns are invented.
- **Mona Sans** is self-hosted under the SIL Open Font License, included as `app/fonts/OFL.txt`.

The finished images are in `public/`, so none of the `art/` scripts are needed to run or build the site. `npm run images` rebuilds the photographs from their sources.

## Test it

```bash
npm run lint
npm run typecheck
npm test
npx playwright install chromium
npm run build
npm run test:e2e
```

The browser tests run against the production build, so build first.

### Results, December 14, 2026

Lint, typecheck and the production build pass. 62 unit tests and 108 browser tests pass. Every page, both form steps, their error states and the confirmation have no axe violations. Text over the light was also measured pixel by pixel at four widths, because axe skips text on images: all of it meets WCAG AA.

Lighthouse 13.8, mobile, median of three runs against the production build on a local machine:

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | Transfer |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home | 100 | 100 | 100 | 66 | 1.8 s | 0 | 485 KB |
| Roof replacement | 99 | 100 | 100 | 66 | 2.3 s | 0 | 483 KB |
| Estimate | 100 | 100 | 100 | 63 | 1.6 s | 0 | 371 KB |
| Our Work | 100 | 100 | 100 | 66 | 1.9 s | 0 | 587 KB |

SEO is low because the demo blocks indexing on purpose. Expect a hosted site to score a little lower than a local one.

Keyboard focus, reduced motion and layouts from 320 to 2560px were checked in Chromium. Safari, Firefox, physical phones and screen readers have not been tested. Screenshots are in `docs/screenshots`; `npm run screenshots` retakes them from a running site.

## Deploy it

It is a standard Next.js project with no database or secrets. On Vercel, import the repository and keep the detected settings. Set `NEXT_PUBLIC_SITE_URL` to the final address. Leave `NEXT_PUBLIC_SITE_MODE` unset for the demo. Any Node host that can run `npm run build` and `npm run start` also works. The security headers come from `next.config.ts`, so use a host that runs Next.js, not a static export.

After deploying, check that the demo banner shows, that the response carries `X-Robots-Tag: noindex, nofollow`, and that the sample form completes.

It has not been deployed yet.

## Where it departs from the brief

- **Type.** Mona Sans instead of Manrope or Inter: one variable family covers the wide headlines and the text.
- **Hero headline.** About 80px at 1440px wide, above the suggested 56–72px. The line above the headline was left out because the header and banner already say it.
- **Trust strip.** Its four points became the interactive cards under the hero: a scope of work, a roof-pitch study, a material picker and project updates. Every document and number in them is marked as a sample or worked out from real geometry.
- **Background.** Near-white instead of the suggested limestone, so the light and the shadows read clearly.
- **Page width.** Content is 1280px wide, then widens on screens above about 1640px so the hero keeps its composition.
- **Content security policy.** `script-src` allows inline scripts. Next.js needs them on static pages, and nonces would make every page dynamic. All other origins are blocked.
- **ESLint 9**, because a plugin that `eslint-config-next` depends on does not support 10 yet.
