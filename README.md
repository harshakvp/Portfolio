# Harshak V P — Electrical & Electronics Engineering Portfolio

A responsive, single-page engineering portfolio built with Next.js App Router, React, TypeScript, Tailwind CSS, Lucide icons and Next.js Image.

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run typecheck
npm run build
npm run start
```

## Deploy to Vercel

1. Create a Git repository and push this project.
2. Import the repository in Vercel.
3. Keep the default Next.js framework preset and build command (`next build`).
4. Deploy. No environment variables or external services are required.

## Included functionality

- Sticky responsive navigation, active-section indication and smooth scrolling.
- Five project entries with one supplied primary photograph each.
- Accessible project-detail dialog with objective, individual contributions, implementation, results and technologies.
- Confirmed GitHub, Google Drive, LinkedIn and certification links only.
- Resume download from `public/resume.pdf`.
- Contact form that prepares an email in the visitor's default mail application (no backend submission is represented).
- Back-to-top control and reduced-motion support.

## Content and asset notes

- Project facts and academic data are based on the supplied resume and website brief.
- The high-gain converter is marked ongoing; its power and voltage values are presented as design targets, not measured prototype results.
- The Four-Quadrant project separates PCB and embedded workstream dates and describes dynamic braking only.
- Repository links are shown only for the Four-Quadrant drive and ElectraSense, where URLs were supplied. The ESP32 PCB design has the supplied Google Drive resource link. No unprovided repository URLs were fabricated.
- Certificate links are enabled only for the supplied MathWorks, Udemy and freeCodeCamp URLs. The two credentials without supplied URLs are labelled accordingly.
- The internship ID photograph has its personal badge details blurred for public display.

## Main folders

```text
src/
  app/             App Router page, metadata and global styles
  components/      Navigation, section heading and project details dialog
  lib/             Verified portfolio content
public/
  images/          Supplied portfolio photographs
  resume.pdf       Supplied resume
```
