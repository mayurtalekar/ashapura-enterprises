# Ashapura Enterprises

Responsive marketing website for **Ashapura Enterprises** — Real Estate | Property Development | Civil Contracts.
Built with React + Vite, react-router-dom, react-icons and plain CSS (CSS variables). No backend.

## Run

```bash
npm install
npm run dev      # development server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Folder structure

```
public/favicon.png
src/
├── assets/images/logo.png
├── components/
│   ├── layout/   Navbar, Footer, Layout (Navbar + Outlet + Footer + WhatsApp button)
│   ├── common/   PageBanner, SectionHeading, Button, CTASection, ServiceCard, ProjectCard,
│   │             Reveal (scroll animation wrapper), iconMap, ScrollToTop
│   └── home/     HeroSection, IntroSection, ServicesPreview, ProjectsPreview, WhyChooseUs
├── pages/        Home, About, Services, Projects (completed/running/upcoming), Contact, NotFound
├── data/         ALL text content (siteConfig, services, projects, whyChooseUs, coreValues, pageContent)
├── hooks/        useReveal, usePageTitle
├── styles/       variables.css, global.css
├── App.jsx       routes
└── main.jsx
```

## Where to edit things

| What | Where |
|---|---|
| Page text, services, projects, values | `src/data/*.js` |
| Phone, email, address, WhatsApp, map, social links, nav links | `src/data/siteConfig.js` |
| Logo | replace `src/assets/images/logo.png` (and `public/favicon.png`) |
| Colors, fonts, spacing | `src/styles/variables.css` |
| Project photos | set the `image` field of an item in `src/data/projects.js` (import the image file) |
| Contact form submission | `// TODO` in `src/pages/Contact/Contact.jsx` (API / EmailJS) |

## Routes

`/`, `/about`, `/services`, `/projects/completed`, `/projects/running`, `/projects/upcoming`, `/contact`, and a 404 fallback.
The contact page accepts `?interest=` (buying, selling, builder, reseller, civil, general) and `?location=` to prefill the form.
