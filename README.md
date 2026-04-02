# Designer Portfolio Starter

A clean, extensible portfolio starter built with Next.js App Router and Tailwind CSS.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```text
src/
├─ app/
│  ├─ globals.css
│  ├─ layout.tsx
│  ├─ page.tsx
│  └─ projects/[slug]/page.tsx
├─ components/
│  ├─ layout/
│  ├─ sections/
│  └─ ui/
├─ data/
│  ├─ projects.ts
│  └─ site.ts
├─ lib/
│  └─ utils.ts
└─ types/
   └─ project.ts
```

## Customization

- Update profile content in `src/data/site.ts`
- Replace project case studies in `src/data/projects.ts`
- Adjust theme variables in `src/app/globals.css`

## Current Features

- Responsive homepage with `Navbar`, `Hero`, `Projects`, `About`, `Contact`, and `Footer`
- Dynamic project detail route at `/projects/[slug]`
- Reusable UI and section components for future expansion
