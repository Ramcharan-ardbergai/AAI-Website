# ardbergAI website

Company marketing website built with Next.js App Router, React, TypeScript, Tailwind CSS v4 and shadcn/Base UI.

## Designs

- **Palette1 (`/`)**: Palette3's company story, services, industry orbit, FAQ and enquiry interfaces, styled with the nanobot lab's light ground, black text, violet accent and Schibsted Grotesk/Geist Mono typography. A bounded square-particle hero moves between scattered, connected and working formations.
- **Palette1 colors**: `/palette/violet`, `/palette/signal`, `/palette/navy`, plus the header's **RGB colors** editor with color picking, hexadecimal values, RGB channels and presets. Custom colors persist separately for each Palette1 color route; Reset restores that route's defaults.
- **Palette2 (`/palette2`)**: original full-page nanobot swarm and editable color presets.
- **Palette3 (`/palette3`)**: original orbit design, with violet, signal and navy previews under `/palette3/<color>`.
- `/version-2` redirects to `/`.

## Run

```bash
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
npm start
```

PowerShell users whose execution policy blocks npm.ps1 can use `npm.cmd` instead of `npm`. Building downloads Google Fonts and requires access to fonts.googleapis.com.

## Where to edit

| What | Where |
| --- | --- |
| Business copy, FAQ, navigation, industries and contact address | `lib/version2-content.ts` |
| Palette1 and Palette3 section composition | `components/site/HomeSections.tsx` |
| Route-aware page shell | `components/site/ThemeFrame.tsx` |
| Palette1 nano colors and visual styling | `components/nano/company.css` |
| Palette1 scroll-driven introduction and approach | `components/nano/CompanyStory.tsx` |
| Header "Palettes" dropdown (Palette1–4) | `components/site/PalettesMenu.tsx` |
| Color combinations and custom color editor (all palettes) | `components/nano/ThemePicker.tsx` |
| Palette2 layout and swarm | `components/nano/NanoHome.tsx`, `nano.css`, `swarm.ts` |
| Palette3 colors | `app/globals.css` |
| Palette labels and route metadata | `lib/palettes.ts` |
| Hero interaction and canvas | `components/version2/sections/HeroCore.tsx`, `intelligence-core.ts` |
| Contact form/chat and message formatting | `components/site/ContactDialog.tsx`, `ContactChat.tsx`, `lib/contact.ts` |
| Fonts and page metadata | `app/layout.tsx` |
| Brand mark | `public/logo.png` |

Contact interfaces prepare an email in the visitor's mail application; they do not submit to a backend. Confirm content marked TODO, including the contact email, before launch.

See [REPOSITORY_CONTEXT.md](REPOSITORY_CONTEXT.md) for the component inventory and Git history. Follow [AGENTS.md](AGENTS.md) and the installed Next.js documentation before changing application code.
