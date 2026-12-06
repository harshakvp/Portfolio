# Harshak V P — Electrical & Electronics Engineering Portfolio

A responsive, single-page engineering portfolio built with Next.js App Router, React, TypeScript, Tailwind CSS, Lucide icons and Next.js Image.

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Production checks

```bash
npm run typecheck
npm run build
npm run start
```

## Deploy / update the Vercel site

The Vercel project should remain connected to the GitHub repository's `main` branch. To publish an update:

1. Replace the repository files with the contents of this project folder (copy the contents, not the enclosing folder, into the repository root).
2. Commit and push the changes to `main`:

   ```bash
   git add .
   git commit -m "Update engineering portfolio"
   git push origin main
   ```

3. Vercel automatically builds and deploys the new commit. Check **Vercel → Portfolio → Deployments** for the build status.

For local work, use `npm install`, `npm run dev`, `npm run typecheck` and `npm run build` before pushing.

No environment variables, external services or database are required. The contact form opens a pre-filled email using the visitor's default email application.

## Included functionality

- Sticky responsive navigation, active-section indication and smooth scrolling.
- Five project entries in the requested order, each with one supplied primary photograph.
- Project-detail dialogs with objective, contributions, implementation, results and software/tools.
- Supplied GitHub, LinkedIn, Notion and certificate links.
- Separate **View resume** and **Download resume** actions.
- Internship section with the supplied photograph (personal ID details obscured).
- Structured technical skills, research/publication section, contact links and mailto-based contact form.
- Back-to-top control and reduced-motion support.

## Content notes

- Project descriptions are based on the supplied resume, project reports and project README details.
- Converter simulation metrics are explicitly identified as ideal PSIM simulation results, not experimental measurements. The project remains in progress.
- The Four-Quadrant drive distinguishes the STM32F446RE implementation from the earlier ATmega328P prototype report. It describes dynamic braking only.
- The ESP32-S3 PCB project uses the supplied `PCBProjects/Altium/ESP32Design` GitHub path and describes the board as a four-layer design.
- Project labels in the portfolio are limited to software/tools where a tool is identified in the supplied material.

## Main folders

```text
src/
  app/             App Router page, metadata and global styles
  components/      Navigation, section heading and project details dialog
  lib/             Portfolio content and project data
public/
  images/          Supplied portfolio photographs
  resume.pdf       Supplied resume
```

**Resume email check:** the website contact links use `harshakvp.contact@gmail.com`. The supplied resume PDF is preserved unchanged and still lists `vp.harshak@gmail.com`; replace `public/resume.pdf` with a revised PDF if you want the downloadable resume to show the same address.
