# MC Digital

Professional web development, modern frontend engineering, technical SEO, and high-performance digital solutions.

## 🚀 Tech Stack

- **Framework / Bundler:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS, PostCSS, Autoprefixer
- **Routing:** React Router DOM v7
- **Internationalization (i18n):** i18next & react-i18next
- **Icons:** Remix Icon
- **Quality Assurance:** ESLint, TypeScript Strict Type Checking, Vitest & React Testing Library
- **CI/CD:** GitHub Actions

## 📦 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or pnpm / yarn

### Installation

```bash
# Clone repository
git clone https://github.com/your-username/mcdigital.git
cd mcdigital

# Install dependencies
npm install
```

### Development

```bash
# Run local dev server with HMR
npm run dev
```

### Building for Production

```bash
# Type check and build
npm run build
```

### Testing

```bash
# Run unit tests
npm run test
```

## 🛠️ Scripts

- `npm run dev` — Start Vite development server
- `npm run build` — Build client bundle, prerender all public routes, and generate `sitemap.xml`
- `npm run validate:seo` — Check prerendered HTML, metadata, JSON-LD, links, and sitemap
- `npm run preview` — Locally preview production build
- `npm run lint` — Run ESLint checks
- `npm run type-check` — Run TypeScript compiler check (`tsc`)
- `npm run test` — Run unit tests via Vitest

## 🚢 Deployment

Optimized for deployment on Vercel, Netlify, Cloudflare, or any static hosting service.

- **Vercel / Netlify / Cloudflare:** Build command: `npm run build`, output directory: `out`.
- The build generates a static HTML file for every public route, e.g. `out/uslugi/index.html`.
- Hosts must serve the generated directory index files (redirecting `/path` to `/path/`), and serve `out/404.html` with HTTP 404 for unknown routes.

