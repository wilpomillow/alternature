# alternature
AlterNature is your guide to greener swaps. Compare everyday products, see transparent eco scores and sourcing, and choose practical, affordable alternatives that cut waste and carbon.

## Table of Contents
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Local Development](#local-development)
- [Environment Variables](#environment-variables)
- [Content Authoring (MDX via Velite)](#content-authoring-mdx-via-velite)
- [Design System & UI](#design-system--ui)
- [Search & Recommendations](#search--recommendations)
- [Performance](#performance)
- [Accessibility](#accessibility)
- [Quality: Linting, Formatting, Testing](#quality-linting-formatting-testing)
- [Scripts](#scripts)
- [CI/CD](#cicd)
- [Infrastructure (AWS S3 + CloudFront)](#infrastructure-aws-s3--cloudfront)
- [Cost Guardrails](#cost-guardrails)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## Tech Stack
- **Framework:** Next.js 15 (App Router, Turbopack)  
- **Language:** TypeScript  
- **Styling:** Tailwind CSS, shadcn/ui, Radix primitives  
- **Animations:** Framer Motion  
- **Content:** MDX compiled with **Velite** (content → typed module at `.velite/`)  
- **Search:** Fuse.js (fuzzy client search) with optional embeddings layer  
- **Images:** `next/image` (static export mode)  
- **Build/Deploy:** Static export (`next export`) → S3 → CloudFront  
- **Infra as Code:** Terraform  
- **CI:** GitHub Actions with AWS OIDC (no long-lived keys)

---

## Architecture
- **Content-driven static site.** Recommendations live as MDX. Velite compiles frontmatter + body into a typed data module (`.velite`) consumed by pages.
- **Pure static export.** Routes are prebuilt (including dynamic slugs via `generateStaticParams`). Output lives in `/out`.
- **Edge delivery.** CloudFront serves from global edge with S3 as a **private** origin (Origin Access Control).
- **Client interactivity.** Search, filtering, animations, and light UI states run client-side.

**Why this architecture?**
- Minimal ops, very low cost, fast in AU/NZ, simple to reason about.
- Content updates are PRs to MDX; builds regenerate `.velite` and redeploy.

---

## Project Structure

```text
.
├─ content/                      # MDX recommendation entries (source of truth)
├─ public/                       # Static assets
├─ src/
│  ├─ app/                       # App Router pages/layouts
│  │  ├─ page.tsx                # Home
│  │  ├─ search/                 # Search results page
│  │  └─ recommendations/[slug]/page.tsx
│  ├─ components/                # UI components (shadcn/ui & custom)
│  ├─ lib/                       # Utilities (recommendations, search, etc.)
│  ├─ styles/                    # Tailwind & globals
│  └─ types/                     # Shared TypeScript types
├─ .velite/                      # GENERATED content API (ignored in git)
├─ infra/
│  ├─ terraform/
│  │  ├─ static-no-domain/       # S3 + CloudFront stack
│  │  └─ iam-github-oidc/        # GitHub Actions OIDC role
│  └─ README.md                  # infra notes (optional)
├─ .github/workflows/            # CI pipelines
├─ next.config.mjs
├─ tailwind.config.ts
├─ package.json
└─ README.md
```

---

## Local Development
Prereqs: Node 20.x LTS, npm 10+, Git
```
# install
npm ci

# dev server (Turbopack)
npm run dev

# type-check
npm run typecheck

# build (static export to ./out)
npm run build

# preview the exported site locally
npx serve out -p 3000
```

---

>Note: .velite/ is generated at build/dev time; do not commit it.

## Environment Variables
Copy `.env.example` → `.env.local` as needed. Keep secrets out of git.

Common vars (optional):
```
# Example analytics or feature flags
NEXT_PUBLIC_FEATURE_SEARCH_EMBEDDINGS=false
```

---

## Content Authoring (MDX via Velite)
Each product recommendation is an MDX file in `content/`:

```
---
id: 84
slug: upcycled-glass-vase
name: Upcycled Glass Vase
shortDescription: Hand-blown from reclaimed glass; every piece has a second life.
ecoScore: 82
image: /products/upcycled-glass-vase.jpg
why: Reduces demand for virgin glass and diverts waste from landfill.
howToUse: Rinse with warm soapy water; avoid thermal shock.
sustainability: >
  Crafted from post-consumer glass. Local production lowers transport emissions.
specs:
  material: 100% reclaimed glass
  size: 20cm x 8cm
  weight: 450g
pros:
  - Durable and timeless
  - Made from waste streams
cons:
  - Slight color variation
beforeYouSwitch:
  - Check fit for shelf height
  - Avoid sudden hot/cold water
---

Optional long-form notes can go here as MDX body — images, lists, etc.
```

*Field guide*

*`id` is numeric and unique (incrementing).
*`slug` drives the route /recommendations/[slug].
*`ecoScore` is 0–100; higher is better.
*`pros`, `cons`, `beforeYouSwitch`, `howToUse` enrich detail pages.

---

## Design System & UI

shadcn/ui for accessible primitives; components live in src/components/ui/*.

Typography: Tailwind utility classes (brand fonts via CSS variables or @import).

Eco Score badge: circular bg-green-600 with tabular numerals; hover grows inward with Framer Motion; accessible aria-label.

Responsive grid: grid-cols-* with sensible breakpoints; avoid single-column regressions.

## Conventions

Keep components small and composable.

Use variants patterns for style variations.

Prefer CSS utilities; keep custom CSS minimal.

## Search & Recommendations

Default: Fuse.js fuzzy search over compiled .velite fields (e.g., name, shortDescription, why, sustainability).

Optional embeddings: Toggle via NEXT_PUBLIC_FEATURE_SEARCH_EMBEDDINGS=true.
Precompute embeddings at build time with a lightweight model; store vectors beside the content index; run cosine similarity client-side. Future-proof for server/vector DB if needed.

## Performance

Static export + CDN edge caching.

Images: next/image with images.unoptimized = true for static export while keeping responsive sizing.

Animations: spring transitions tuned for smoothness (stiffness/damping calibrated).

Bundle hygiene: keep deps lean; prefer dynamic imports for heavy/rare code paths.

## Accessibility

Clear aria-labels on icon buttons and badges.

Sufficient color contrast (green badge on varied backgrounds).

Keyboard navigable; visible focus states.

Animations are decorative; no motion-only cues.

## Quality: Linting, Formatting, Testing

ESLint (Next.js + TypeScript rules)

Prettier for formatting

Type safety from Velite’s generated types

(Optional) Playwright / Vitest for E2E/unit testing

```
npm run lint
npm run format
```

## Scripts

(Adjust to your `package.json`)

```
{
  "scripts": {
    "dev": "next dev --turbo",
    "build": "next build && next export",
    "lint": "next lint",
    "typecheck": "tsc --noEmit",
    "format": "prettier --write ."
  }
}
```

## CI/CD

GitHub Actions auto-deploy on push to `main`:
*Build: `npm ci && npm run build` → outputs `./out`
*Deploy: `aws s3 sync ./out s3://$S3_BUCKET --delete`
*Cache bust: `aws cloudfront create-invalidation --paths "/*"`

Uses AWS OIDC to assume a scoped role (no static keys). See:

*`.github/workflows/deploy.yml`
*`infra/terraform/iam-github-oidc/` for the IAM role & permissions

## Infrastructure (AWS S3 + CloudFront)

Region: ap-southeast-2 (Sydney). No custom domain required.

Terraform stacks:
`infra/terraform/static-no-domain/` → S3 (private) + CloudFront (default cert) + OAC
`infra/terraform/iam-github-oidc/` → IAM role for GitHub Actions with least-privilege:
*S3 List/Put/Delete on your bucket
*CloudFront CreateInvalidation on your distribution

## Deploy infra

```
cd infra/terraform/static-no-domain
terraform init
terraform apply -var="bucket_name=<unique-bucket-name>"

# capture outputs: cloudfront_url, distribution_id
```

## Content deploy (manual)
```
npm run build
aws s3 sync ./out s3://<bucket> --delete
aws cloudfront create-invalidation --distribution-id <ID> --paths "/*"
```
## Cost Guardrails

*CloudFront: generous always-free tier; AU/NZ egress is low. S3→CloudFront origin transfer is free.
*S3: pennies/GB-month; CI uses --delete to avoid hoarding old builds.
*Route 53: not needed until you add a custom domain.

## Roadmap

✅ Static export + CDN
✅ MDX/Velite content model (pros/cons/howToUse/beforeYouSwitch/specs)
✅ Animated results grid + eco score badge
⏳ Optional semantic search embeddings
⏳ Basic analytics for popular searches/clicks
⏳ Dark mode polish + theming tokens
⏳ Integration tests (critical flows)

## Contributing

1. Branch from main.
2. Add or update MDX in content/.
3. `npm run dev` and verify types/content compile.

Open a PR with screenshots for UI changes.

Code style: small, composable components; composition over configuration; add tests for new logic.

## License

MIT © AlterNature

>Prefer a different license? Replace this section and add a LICENSE file at repo root.
