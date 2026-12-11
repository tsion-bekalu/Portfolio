# Tsion Bekalu | Portfolio

Personal portfolio website of **Tsion Bekalu**, a Software Engineering student at Addis Ababa University (BSc, 2023–2028), built to apply for software engineering internships.

**Live site:** https://your-link.vercel.app

## About

The site presents my projects, UI/UX design work, internship experience, skills and certifications in one place. It is fully responsive and designed to be easy to read on desktop, tablet and mobile.

## Sections

- **Home:** introduction and links to my projects and CV
- **About:** background, education and areas of interest
- **Skills:** languages, web, mobile and data tools, and design tools
- **Selected Work:** coding projects with screenshots, filters and detail pop-ups
- **Design Work:** UI/UX projects, with a scrollable view of each project's screens
- **Experience:** vertical timeline of my UI/UX design internships
- **Certifications:** browsable certificates with verification links
- **Contact:** email, LinkedIn and GitHub

## Tech stack

- React 18 and TypeScript
- Tailwind CSS
- Vite
- Lucide and React Icons

## Run locally

Requires Node.js 18 or newer.

```bash
git clone https://github.com/tsion-bekalu/portfolio.git
cd portfolio
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

Other commands:

```bash
npm run build     # create a production build in dist/
npm run preview   # preview the production build locally
```

## Project structure

```
public/
  projects/            project and design screenshots
  certificates/        certificate images
  Tsion-Bekalu-CV.pdf  downloadable CV
src/
  data.ts              all site content (projects, experience, skills, certificates)
  App.tsx              page layout
  index.css            colors and animations
  components/
    Navbar.tsx
    Section.tsx
    Sections.tsx       Hero, About, Experience, Process, Contact
    Skills.tsx
    Projects.tsx       Selected Work and Design Work
    Certifications.tsx
    Illustrations.tsx
    Characters.tsx
```

## Updating the content

Almost everything is edited in `src/data.ts`:

- **Add a project:** add an object to `projects` (or `designWork`) with a title, description, technologies, GitHub link and optional image.
- **Add screenshots:** put images in `public/projects/` and set `image: "/projects/your-file.webp"`.
- **Add a certificate:** put the image in `public/certificates/` and add an entry to `certifications`.
- **Update contact details or CV:** edit the `profile` object.

## Deployment

The site is deployed on Vercel. Every push to the `main` branch publishes the latest version automatically.

## Contact

- Email: tbekalu80@gmail.com
- LinkedIn: https://www.linkedin.com/in/tsion-bekalu-68198435a/
- GitHub: https://github.com/tsion-bekalu
