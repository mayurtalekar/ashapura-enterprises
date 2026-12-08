# Maa Ashapura Group

Responsive marketing website for **Maa Ashapura Group** — Real Estate | Property Development | Civil Contracts | Infrastructure.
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
│   ├── common/   Shared UI: Button, SmartLink, Reveal, PageBanner, SectionHeading, cards, ImageSlider, StoryChapter, ...
│   └── home/     Home page sections
├── pages/        Home, About, Services, Companies, Team, Projects (completed/running/upcoming), Contact, NotFound
├── data/         Page content (siteConfig, pageContent, story, group, companies, team, services, projects, ...)
├── hooks/        useReveal, useCountUp, usePageTitle, useTheme
├── utils/        links.js (which routes are clickable)
├── styles/       variables.css, global.css, refine.css
├── App.jsx       routes
└── main.jsx
```

## Where to edit things

| What | Where |
|---|---|
| Page text, services, projects, values | `src/data/*.js` |
| About page story | `src/data/story.js` |
| Founders, professional counts, business activities | `src/data/group.js` |
| Sister concern companies | `src/data/companies.js` |
| Directors, professionals, photos | `src/data/team.js` |
| Which pages are clickable | `enabledPaths` in `src/data/siteConfig.js` |
| Phone, email, address, WhatsApp, map, social links, nav links | `src/data/siteConfig.js` |
| Logo | replace `src/assets/images/logo.png` (and `public/favicon.png`) |
| Colors, fonts, spacing | `src/styles/variables.css` |
| Project photos and details | `src/data/projects.js`; images in `src/assets/images/projects/` |
| Contact form submission | `// TODO` in `src/pages/Contact/Contact.jsx` (API / EmailJS) |

## Routes

`/`, `/about`, `/services`, `/companies`, `/team`, `/projects/completed`, `/projects/running`, `/projects/running/:id`, `/projects/upcoming`, `/projects/upcoming/:id`, `/contact`, and a 404 fallback.
The contact page accepts `?interest=` (buying, selling, builder, reseller, civil, general) and `?location=` to prefill the form.
