# Portfolio update notes

## Changes in this revision

1. Kept the supplied professional portrait and the H/V brand mark.
2. Rewrote the hero statement to emphasise power electronics, electric drives, embedded hardware and electrical design.
3. Removed the `HVP — 2026` portrait badge and the `POWER · CONTROL · HARDWARE` line beneath the portrait.
4. Expanded the About section and corrected the interest wording to **Power Systems Engineering**.
5. Reordered projects to: high-gain DC–DC converter, Four-Quadrant DC Motor Drive, ElectraSense, vibration-based load estimation, ESP32-S3 custom PCB.
6. Updated the DC–DC converter with the topology, gain equation, operating point, PSIM ideal-simulation values and PCB/prototype details from the supplied report. Simulation values are labelled as simulation results.
7. Expanded the Four-Quadrant drive with the STM32F446RE firmware, IR2110/MOSFET bridge, PWM/ADC logic, dead time, direction-change delay and dynamic braking details from the project report.
8. Updated ElectraSense and load estimation from the supplied project brief and resume; included the ~91% result and IICPE 2026 accepted status for the load-estimation work.
9. Replaced the older generic ESP32 board entry with the ESP32-S3 four-layer board details and the supplied `PCBProjects/Altium/ESP32Design` GitHub destination.
10. Project badges now list software/tools only. Missing repository or certificate destinations are left without a placeholder message.
11. Removed the technical-transparency footnote, internship-scope caveat, skills subtitle note and achievement note requested for removal.
12. Rebuilt the skills section into discipline-based groups and subgroups.
13. Updated the portfolio contact email to `harshakvp.contact@gmail.com`.
14. Added distinct **View resume** and **Download resume** actions and updated the bundled resume PDF from the latest uploaded resume.
15. Restored the missing load-estimation project photograph at `public/images/project-load-estimation.jpeg`, matching the exact image path already referenced by Project 04. The five-project order and project copy were already present in the uploaded version and were left unchanged.

## Publish these changes to the existing Vercel site

The live site will not change until this revision is pushed to the GitHub repository linked to Vercel.

1. Extract `PortfolioWebsite-load-estimation-fixed.zip`.
2. Open your existing local clone of the GitHub `Portfolio` repository. If you do not have one yet, clone it:

   ```bash
   git clone https://github.com/harshakvp/Portfolio.git
   ```

3. Copy the *contents* of the extracted `PortfolioWebsite` folder into the repository root and overwrite the older files. Keep the root structure as `package.json`, `src/`, `public/`, etc. Do not create a nested `PortfolioWebsite/PortfolioWebsite/` directory.
4. In the repository folder, run:

   ```bash
   npm install
   npm run typecheck
   npm run build
   git add .
   git commit -m "Update engineering portfolio"
   git push origin main
   ```

5. Open the existing Vercel project. Vercel should automatically create a deployment for the new `main` commit. Wait for **Ready**, then refresh the existing `portfolio-lyart-psi-n39j0ko4ff.vercel.app` URL.

No Vercel project recreation, environment variables or manual domain changes are needed.

## Resume email detail

The portfolio contact actions now use `harshakvp.contact@gmail.com`. The uploaded resume PDF was kept unchanged; its contact line still shows `vp.harshak@gmail.com`. Update the source resume PDF and replace `public/resume.pdf` as well if the address should match in the downloadable document.
