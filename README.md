# Yashvardhan Singh Kothari — Personal Portfolio

A fast, responsive personal portfolio showcasing my skills, projects and education across full-stack web development, AI, and data analytics (Power BI + SQL).

Rebuilt on a modern stack with a calm **glassmorphism** theme in black, white and green, and kept deliberately lightweight so it runs comfortably on free-tier hosting.

---

## Live Demo

https://portfolio-yashvardhan-kothari.vercel.app/

---

## Features

- Glassmorphism UI: frosted-glass panels over soft, slowly drifting green light
- Black, white and green palette designed for a calm, readable experience
- Fully responsive, with a floating glass navbar and mobile menu
- Scroll-spy navigation and a scroll progress indicator
- Typewriter hero text and scroll-triggered reveal animations
- Skills section with animated progress bars
- Project showcase with Live and GitHub links
- Downloadable resume
- Contact form powered by EmailJS (loaded only when a message is sent)
- Respects `prefers-reduced-motion`
- Accessible markup: semantic landmarks, labelled form fields, ARIA states

---

## Tech Stack

| Area        | Technology                                  |
| ----------- | ------------------------------------------- |
| UI          | React 18 (function components + hooks)      |
| Language    | TypeScript (strict mode)                    |
| Build tool  | Vite 5                                      |
| Styling     | Tailwind CSS 3 + PostCSS / Autoprefixer     |
| Contact     | EmailJS (`@emailjs/browser`)                |
| Hosting     | Vercel (any static host works)              |

### Built to stay within free-tier limits

- **~58 KB gzipped** total JavaScript + CSS on first load
- Replaced Particles.js, AOS, Typed.js, Font Awesome and the custom cursor with small purpose-built hooks and inline SVG icons: no extra runtime libraries
- EmailJS is code-split and only downloaded when the form is submitted
- Images are lazy-loaded with fixed dimensions (no layout shift)
- Only one web font (Poppins, four weights)
- Pure static output: no server, no database, no paid services

---

## Project Structure

```
portfolio/
├── index.html              # Vite entry, meta tags, favicon, fonts
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── .env.example            # Optional EmailJS overrides
└── src/
    ├── main.tsx            # App bootstrap
    ├── App.tsx             # Page composition
    ├── index.css           # Tailwind layers + glass / reveal styles
    ├── data.ts             # All content: skills, projects, education, links
    ├── hooks.ts            # useReveal, useTyped, useActiveSection
    └── components/
        ├── Background.tsx  # Blurred green orbs behind the glass
        ├── Navbar.tsx      # Glass navbar, progress bar, back-to-top
        ├── Hero.tsx
        ├── Sections.tsx    # About, Skills, Projects, Education
        ├── Contact.tsx     # EmailJS form
        ├── Footer.tsx
        ├── icons.tsx       # Inline SVG icons
        └── ui.tsx          # Reveal + Section helpers
```

---

## Getting Started

Requires Node.js 18 or newer.

```bash
git clone https://github.com/yashvskothari/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Then open the local URL printed in the terminal (usually http://localhost:5173).

### Scripts

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Start the dev server with hot reload          |
| `npm run build`   | Type-check and create the production build    |
| `npm run preview` | Preview the production build locally          |

---

## Customization

Nearly everything lives in **`src/data.ts`**, so you rarely need to touch a component:

- Name, resume link, social links and profile photo: `profile`
- Typing animation roles: `roles`
- Skills and levels: `skills`
- Projects (title, description, image, Live and GitHub links): `projects`
- Education timeline: `education`

**Colors:** the green shades are standard Tailwind `emerald` / `teal` / `green` utilities. Search for `emerald` to retune the accent, and edit `bg-ink` (`#040706`) in `tailwind.config.js` for the base black.

**Glass look:** adjust the `.glass` class in `src/index.css` (blur strength, border and background opacity).

---

## Contact Form (EmailJS)

The form works out of the box with the existing credentials. To use your own:

1. Create an [EmailJS](https://www.emailjs.com/) account and connect an email service.
2. Create an email template that uses the fields `name`, `email`, `subject`, `message`.
3. Copy `.env.example` to `.env` and fill in:

```
VITE_EMAILJS_PUBLIC_KEY=
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
```

When these are empty, the built-in defaults in `src/components/Contact.tsx` are used.

---

## Deployment

The site builds to static files in `dist/`.

**Vercel (recommended)**

1. Import the GitHub repository in Vercel.
2. Framework preset: **Vite** (build command `npm run build`, output directory `dist`).
3. Deploy. Every push to `main` redeploys automatically.

**Netlify / GitHub Pages / any static host:** run `npm run build` and publish the `dist/` folder.

---

## Assets

Images, favicon and the resume PDF are served from the `Portfolio-assets` repository through the jsDelivr CDN, so there is nothing heavy in this repo. To change the resume, replace the PDF in that assets repo and keep the filename referenced in `src/data.ts`.

---

## Author

**Yashvardhan Singh Kothari**

- GitHub: https://github.com/yashvskothari
- LinkedIn: https://linkedin.com/in/yashvardhansinghkothari
- Email: yashkotjpr@gmail.com

---

## Disclaimer

This portfolio was designed and developed for personal branding and professional showcase purposes.

The design, code, and content may be customized for personal use. Third-party libraries remain the property of their respective authors and are used under their respective licenses.
