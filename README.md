# Atharva Garde — Premium GitHub Pages Portfolio

An original, high-contrast, editorial portfolio with interactive case studies, a clickable systems illustration, and an interactive reporting transformation walkthrough. Plain HTML, CSS, JavaScript—no build step.

## Deploy to your existing GitHub Pages repository

Repository: `https://github.com/atharva1113/atharva_portfolio`
Website: `https://atharva1113.github.io/atharva_portfolio/`

1. Download and extract the ZIP.
2. Open your GitHub repository and upload **`index.html`, `styles.css`, and `script.js` to the repository root**, replacing the older versions. The files must not be placed inside another folder.
3. Upload **your chosen public résumé PDF** as `resume.pdf` to the same root. It is *not* included automatically because we should not publish an arbitrary previous résumé. All résumé buttons point to `resume.pdf`; until it exists, they display an upload hint when clicked on a deployed site.
4. Commit the changes. Your existing `main` / `/(root)` GitHub Pages configuration will redeploy automatically.

No need to change the Pages settings or custom domain. `.github/workflows/deploy.yml` is optional if you already deploy from a branch; this package doesn't add a duplicate workflow.

## Files

- `index.html`: site markup and content sections.
- `styles.css`: responsive art direction, typography, cards, motion and layouts.
- `script.js`: project data, filters, dialogs, system node interactions, reporting lab, mobile menu and résumé availability handling.
- `README.md`: instructions.

## Before sharing

- Verify the professional email: `Atharva.Garde@utdallas.edu`.
- Verify the LinkedIn profile URL stored in HTML.
- Upload the correct résumé under `resume.pdf`.
- Review all outcomes, wording and project claims for accuracy. Proprietary Amazon code and internal assets aren't included.
- Add project GitHub links *only after confirming the correct repositories*.
- Try the site on desktop and mobile. Accessibility includes keyboard focus, native buttons, `dialog`, aria-pressed controls, and reduced-motion support.

## Local preview

Double-click `index.html` (the visual site works without a local server). The résumé link needs a real PDF and an HTTP server to test downloads end to end.

The repository's Pages URL includes `/atharva_portfolio/`, so internal assets intentionally use **relative paths**.
