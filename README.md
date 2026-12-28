# Bilal Tahir · Engineering Portfolio

A responsive, dependency-free portfolio website for backend engineering, cloud infrastructure and technical leadership. It presents nine illustrated projects, five public code examples, a scroll-driven API walkthrough and four freelance services.

## Run locally

Requires Node.js 22 or newer.

```bash
npm run build
npm test
npm start
```

Open http://127.0.0.1:3000. Set `PORT` to change the local port. The generated site is in `dist/`.

## Customize

- Edit `src/showcase.js` for the gallery and services. The covers live in `public/work/` and the portrait is `public/bilal.webp`.
- Edit `src/projects.js` to change project descriptions, links and categories.
- Edit the page content in `src/build.js`.
- Edit `public/styles.css` for the responsive design and `public/architecture.svg` for the illustration.

All content is rendered into static HTML. Project filters are progressively enhanced with JavaScript, and all projects remain visible when JavaScript is disabled.

## GitHub Pages

The workflow builds and tests every push and pull request. On pushes to `main`, it deploys `dist/` to GitHub Pages. In repository **Settings → Pages → Build and deployment**, select **GitHub Actions**. The deployment URL appears in the workflow's `github-pages` environment.

Relative asset paths support GitHub Pages project URLs. No secrets or external runtime services are required.

## Accessibility

The site includes semantic landmarks, keyboard focus styles, a skip link, reduced-motion support and accessible filter states.

## Motion and verification

CSS view timelines reveal cards and draw the career timeline. The client script schedules scroll progress and diagram updates with requestAnimationFrame. Browsers without view timelines use an IntersectionObserver entrance effect. All content is available as static HTML.

After building, check the motion toggle, reduced motion, gallery filters, arrow keys in the cover viewer and the three order processing steps. Test the local server with a narrow screen as well as desktop. The private source copy can run locally without GitHub Pages enabled.
