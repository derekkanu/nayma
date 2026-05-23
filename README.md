# Nayma

A clean, scalable [Next.js](https://nextjs.org) boilerplate using **Bun**, **Tailwind CSS v4**, and a custom **CVA-based design system**.

## Stack

| Concern           | Choice                                        |
| ----------------- | --------------------------------------------- |
| Runtime / PM      | [Bun](https://bun.sh)                         |
| Framework         | Next.js 16 (App Router, React 19, Turbopack)  |
| Language          | TypeScript (strict)                           |
| Styling           | Tailwind CSS v4 (CSS-based theme tokens)      |
| Component recipes | `class-variance-authority` + `tailwind-merge` |
| Theming           | `next-themes` (light / dark / system)         |
| Icons             | `lucide-react`                                |
| Linting           | ESLint (`eslint-config-next`)                 |

## Getting started

```bash
bun install        # install dependencies
bun dev            # start the dev server at http://localhost:3000
```

Other scripts:

```bash
bun run build      # production build
bun start          # serve the production build
bun run lint       # lint with ESLint
```

Copy `.env.example` to `.env.local` for local environment variables.

## Project structure

```
src/
├── app/                  # App Router: routes, layouts, global styles
│   ├── globals.css       # Tailwind import + design tokens (light/dark)
│   ├── layout.tsx        # Root layout: fonts, ThemeProvider, metadata
│   └── page.tsx          # Landing page showcasing the design system
├── components/
│   ├── ui/               # Design-system primitives (Button, Card, …)
│   ├── layout/           # App shell pieces (SiteHeader, …)
│   └── theme/            # ThemeProvider + ThemeToggle
├── config/
│   └── site.ts           # Site-wide metadata & navigation
├── hooks/                # Reusable React hooks (useMounted, …)
├── lib/
│   ├── fonts.ts          # next/font setup
│   └── utils.ts          # cn() class-merge helper
└── types/                # Shared TypeScript types
```

The `@/*` import alias maps to `src/*` (see `tsconfig.json`).

## Design system

Components live in [`src/components/ui`](src/components/ui) and are exported from a
barrel file, so you can import them together:

```tsx
import { Button, Card, CardContent, Input, Label } from "@/components/ui";

export function Example() {
  return (
    <Card>
      <CardContent className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="you@example.com" />
        <Button>Subscribe</Button>
      </CardContent>
    </Card>
  );
}
```

### Theming

Colors are defined as CSS variables in `src/app/globals.css` and mapped to Tailwind
utilities via `@theme inline`. To re-brand, edit the `oklch(...)` values under
`:root` (light) and `.dark` (dark) — every component updates automatically because
they reference semantic tokens like `bg-primary` and `text-muted-foreground`.

### Adding a component

1. Create `src/components/ui/<name>.tsx`.
2. Use the `cn()` helper for class merging and `cva()` for variants.
3. Re-export it from `src/components/ui/index.ts`.
