# NDEP — Software Engineering Portfolio

> **Modular Next.js 16 + React 19 Engineering Portfolio with Static Case Studies, 3D WebGL Surface, and Dual Glacier/Midnight Theme System.**

[![Live Portfolio](https://img.shields.io/badge/Live%20Site-Vercel-black.svg?style=for-the-badge&logo=vercel)](https://ndep-portfolio.vercel.app/)
[![GitHub Repo](https://img.shields.io/badge/GitHub-Repository-181717.svg?style=for-the-badge&logo=github)](https://github.com/dheerajeshwar32/Portfolio)

[![Framework](https://img.shields.io/badge/Next.js-16.2.1%20(Turbopack)-000000.svg?logo=next.js)]()
[![UI](https://img.shields.io/badge/React-19%20%2B%20Tailwind%20CSS%20v4-38BDF8.svg?logo=react)]()
[![Motion](https://img.shields.io/badge/Animations-Motion%20%2B%20Three.js-F59E0B.svg)]()

> 🌐 **Live Deployment**: [https://ndep-portfolio.vercel.app/](https://ndep-portfolio.vercel.app/)

---

## ✨ Key Features

- **Modular Single-Source Architecture**: All projects, deep-dive case studies, experience timelines, skills, education history, and credentials live in `lib/data.ts`, keeping presentation sections declarative and maintainable.
- **Static Site Generated Case Studies (`/projects/[slug]`)**: Dynamic App Router pages pre-rendered at build time for flagship web apps (`PerfectByte`, `CarbonRoute`, `KYC`, `Estora`) and core CS engineering systems (`VITAL`, `Simmer`, `VaultFS`).
- **Portal-Isolated Accessible Modals**: Project quick-view overlays render via `createPortal` into `document.body` (`z-[9990]`) with scroll lock, `Escape` / keyboard navigation, `role="dialog"` semantics, and dedicated GitHub + Live Demo actions.
- **Dual Theme Design Tokens**: *Glacier Silver & Ocean* light mode and *Cosmic Midnight Navy* dark mode powered by CSS custom properties and `next-themes`.
- **Interactive Motion & WebGL Surface**: Animated 3D Three.js dotted wave canvas (`DottedSurface`), scroll-linked text reveal (`MagicText`), magnetic buttons, hover spotlights, scroll-spy navigation tabs, and physics cursor.
- **SEO & Agentic Discovery**: Built-in OpenGraph & Twitter card artwork, dynamic `sitemap.xml`, `robots.txt`, and `llms.txt`.

---

## 📁 Project Structure

```text
Portfolio/
├── app/
│   ├── projects/[slug]/page.tsx   # SSG case study pages
│   ├── globals.css                # Tailwind v4 & Glacier/Midnight CSS tokens
│   ├── layout.tsx                 # Root metadata & ThemeProvider
│   ├── page.tsx                   # Main landing page with scroll-spy navbar
│   ├── robots.ts                  # Robots rules referencing sitemap
│   └── sitemap.ts                 # Dynamic sitemap from lib/data.ts
├── components/
│   ├── sections/                  # About, Experience, Projects, Skills, Education, Contact
│   └── ui/                        # ArticleCard modal, Tabs, DottedSurface, FlipLinks, MagicText
├── lib/
│   ├── data.ts                    # Typed projects, case studies, skills, experience & certs
│   ├── fonts.ts                   # Shared Inter & Space Grotesk configuration
│   └── utils.ts                   # Tailwind class merge helper
└── public/
    ├── avatar.png                 # Profile image
    └── llms.txt                   # Machine-readable portfolio summary
```

---

## 🚀 Local Development

```bash
# 1. Clone repository
git clone https://github.com/dheerajeshwar32/Portfolio.git
cd Portfolio

# 2. Install dependencies
npm ci

# 3. Start development server
npm run dev

# 4. Run lint & production build
npm run lint
npm run build
```

---

## 👤 Author

* **Nagula Dheeraj Eshwar Prudhvi**
* GitHub: [@dheerajeshwar32](https://github.com/dheerajeshwar32)
* LinkedIn: [nagula-dheeraj-eshwar-b297a2320](https://www.linkedin.com/in/nagula-dheeraj-eshwar-b297a2320/)
