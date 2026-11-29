# webmaster

Monorepo for **[junkawasaki.com](https://junkawasaki.com)** — a multilingual
site built with Astro and deployed to GitHub Pages.

- **Monorepo**: pnpm workspace (`apps/astro`)
- **Framework**: Astro 5 + MDX + React + Tailwind CSS
- **i18n**: Unicode MessageFormat 2 UI messages and single-source MDX
- **Deploy**: build locally and publish static output to the `gh-pages` branch → https://junkawasaki.com

## Quick start

```bash
pnpm install        # install dependencies
pnpm dev            # dev server at localhost:4321  (alias for: pnpm --filter astro dev)
pnpm build          # production build               (alias for: pnpm --filter astro build)
```

## Structure

```
apps/astro/
├── src/
│   ├── content/
│   │   ├── config.ts        # content collection schema
│   │   └── posts/           # blog posts (localized MDX)
│   ├── components/
│   │   └── i18n/            # language selection and localized MDX
│   ├── i18n/                # locale registry and MF2 UI messages
│   ├── layouts/
│   ├── pages/
│   │   ├── index.astro      # root redirect → /en/
│   │   └── [locale]/        # locale routes
│   └── styles/
└── astro.config.mjs
```

## i18n

Astro builds English, Japanese, Spanish, and Simplified Chinese pages at
`/en/`, `/ja/`, `/es/`, and `/zh-hans/`. The locale registry is
`apps/astro/src/i18n/locales.ts`. UI strings in `ui.ts` use
[Unicode MessageFormat 2](https://messageformat.unicode.org/) and are formatted
at build time. The HTML uses the BCP 47 tag `zh-Hans` for Simplified Chinese.

Each article is one MDX file. Wrap language-specific prose in `<Ja>`, `<En>`,
or `<Localized lang="es">` / `<Localized lang="zh-hans">`. Leave shared code
or images outside language blocks. An article defaults to English and Japanese.
To publish another language, add the translated body, its `title` and `excerpt`
(and `topic` for Research and Notes), and list the published languages in
frontmatter, for example `locales: [en, ja, es]`. Translated indexes link to
the available language when an article has no local edition.

## Writing a post

Posts live in `apps/astro/src/content/posts/*.mdx`. Frontmatter must satisfy
`src/content/config.ts`:

```mdx
---
title:
  ja: "悟りとはルート権限である"
  en: "Enlightenment is Root Access"
date: "2026-03-26"
author:
  name: "Jun Kawasaki"
  picture: "/assets/posts/authors/jk.jpg"
excerpt:
  ja: "…"
  en: "…"
coverImage: "/assets/posts/preview/cover.jpg"
ogImage:
  url: "/assets/posts/preview/cover.jpg"
---

import Ja from '../../components/i18n/Ja.astro';
import En from '../../components/i18n/En.astro';

<Ja>UNIXにおいて root 権限とはすべてへの無制限のアクセスである。</Ja>
<En>In UNIX, root access means unrestricted access to everything.</En>
```

Conventions:

- Slug is language-neutral (e.g. `satori-is-root.mdx`); date is `"YYYY-MM-DD"`.
- Every `<Ja>` block should have a matching `<En>` block (parity is a quality
  check, not a build error).
- Keep all math, inequalities, and code **inside fenced or inline code** — MDX
  parses bare `<` and `{` in prose as JSX/expressions and the build will fail.

## Posts

A repository record of the research direction, its five themes, evidence
standards, and current priorities is available in
[`docs/research-policy.md`](docs/research-policy.md) (Japanese).

A series of short essays and speculative-physics papers — language, computation,
Buddhism, and a running thread on **spirit as a physical/informational quantity**:

- **Spirit in Physics** — quantifying spirituality via word association (Kawasaki Model)
- **Information is Physical Quantity** — information as a measurable physical quantity
- **Spirit is Information** — a tensor-computational-physics formulation of the rubber hand illusion
- **Kotoba — A Distributed-Persistence Substrate for Hosting Spirit** — kotoba as the substrate that hosts spirit-as-information
- **Enlightenment is Root Access**, **No-Compute Computation**, **Reading Language as Graph Topology**, and translation essays (*Individual → 孤人*, *Manager → 幹事*).

## Learning notes

Add an MDX file in `apps/astro/src/content/notes/` with localized
`title`, `excerpt`, and `topic`, plus a `YYYY-MM-DD` date. Use a stable,
language-neutral slug and the same `<Ja>` / `<En>` convention as posts.
The notes index under each locale lists entries by date.
Use a topic for browsing, and add sources or reproduction details when
they help a reader revisit the comparison or experiment.

## Deploy

GitHub Pages serves the root of the `gh-pages` branch. A push to `main` does
not itself publish the site: the Actions deployment workflow remains in the
repository, but is not the current publishing path.

From a clean checkout containing the latest `origin/main`, with `pnpm`, `kbb`,
Git and authenticated GitHub access available, build and publish:

```bash
git fetch origin main
pnpm install --frozen-lockfile
pnpm build
pnpm run publish:pages -- --dry-run
pnpm run publish:pages
```

Review the dry-run source commit and parent before publishing. The script
checks that `origin/main` is an ancestor of `HEAD`, then commits the contents of
`apps/astro/dist` to `gh-pages`; it does not build the site or verify that the
output matches the checkout. Build after updating the checkout and before
publishing, and only publish a reviewed source revision. The generated output
includes `CNAME`, and the script adds `.nojekyll` for GitHub Pages. After
publishing, check the affected URLs on https://junkawasaki.com.

## License

Private. © Jun Kawasaki.
