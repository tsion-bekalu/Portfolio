# Tsion Bekalu – Portfolio

React + TypeScript + Tailwind CSS + Lucide icons, built with Vite.

## Run locally
Requires Node.js 18+.
```
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Structure
```
index.html            SEO metadata, fonts, favicon link
public/favicon.svg    Favicon
public/projects/      Put project screenshots here
src/data.ts           ALL content: profile, projects, experience, skills
src/components/       Navbar, Section, Projects (cards + modal), Sections (Hero, About, Experience, Skills, Contact)
tailwind.config.js    Color palette and fonts
```

## Common edits (all in `src/data.ts`)
- **Email / LinkedIn:** fill in `profile.email` and `profile.linkedin`. The Contact section switches from placeholders to real links and enables the email button.
- **Screenshots:** copy an image (PNG/JPG/WebP, about 1200px wide) to `public/projects/`, then set `image: "/projects/your-file.png"` on that project.
- **Team vs individual:** set `collaboration` to `"team"` or `"individual"`. Projects 2 and 3 are `"unspecified"` because it wasn't confirmed; no badge shows until you set it.
- **Add a project:** add a new object to the `projects` array (title, type, collaboration, tech, description, github, optional image). The card and detail modal appear automatically.
- **Page title / description:** edit `index.html`.

## v2 additions
- **Accent color picker** (bottom-left): Cocoa, Moss, Plum, Ochre. Colors are CSS variables in `src/index.css`; add a theme by adding a `[data-theme="name"]` block and an entry in `ThemePicker.tsx`.
- **Project filters** use each project's `category` ("Web" | "Mobile") and `collaboration` in `src/data.ts`.
- **Certifications** are in `src/data.ts`. Add `year` and `link` (credential URL) when you have them; a "Verify" link appears automatically.
- **Hero art** (`HeroArt.tsx`) drifts with the pointer; motion is disabled for reduced-motion users.

## v3 (template look)
- Illustrations are inline SVG in `src/components/Illustrations.tsx` and follow the accent color picker.
- **Download CV:** copy your CV to `public/` and set `profile.cv` in `src/data.ts`; the hero button switches from "Contact Me" to "Download CV".
- **Experience dates:** add `period: "2024"` to an entry in `experience` to show it.
- **"My Process"** is generic wording in `src/data.ts`; edit or delete it. Remove `<Process />` from `App.tsx` to drop the section.
- The picker defaults to Orange (matches your reference); Cocoa is your original beige-brown.

## v4
- **Skills** are now 3 groups (edit in `src/data.ts`).
- **Certificates:** put images in `public/certificates/` and set `image: "/certificates/name.png"` per certificate. Hover/focus/tap an icon to preview.
- **Characters** (`Characters.tsx`): a walking girl under the hero and a tail-wagging cat on the footer. Remove `<WalkLane />` in `App.tsx` or `<Cat />` in `Sections.tsx` to drop them. They stand still for reduced-motion users.

## v5
- Real content added from the CV (dates, bullets, contact). The CV is `public/Tsion-Bekalu-CV.pdf`; replace the file to update it.
- **Design Work** section: items in `designWork` (`src/data.ts`). Add a public Figma prototype link with `figma: "https://..."`.
- Images were converted to WebP in `public/projects/` and `public/certificates/`.
