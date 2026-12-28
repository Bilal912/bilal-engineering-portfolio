# Bilal Tahir · Engineering Portfolio

A responsive, dependency-free portfolio website for backend engineering, cloud infrastructure and technical leadership. It presents five linked GitHub projects, a filterable project gallery and an original service-architecture illustration.

## Run locally

Requires Node.js 22 or newer.

```bash
npm run build
npm test
npm start
```

Open http://127.0.0.1:3000. Set `PORT` to change the local port. The generated site is in `dist/`.

## Customize

- Edit `src/projects.js` to change project descriptions, links and categories.
- Edit the page content in `src/build.js`.
- Edit `public/styles.css` for the responsive design and `public/architecture.svg` for the illustration.

All content is rendered into static HTML. Project filters are progressively enhanced with JavaScript, and all projects remain visible when JavaScript is disabled.

## GitHub Pages

The workflow builds and tests every push and pull request. On pushes to `main`, it deploys `dist/` to GitHub Pages. In repository **Settings → Pages → Build and deployment**, select **GitHub Actions**. The deployment URL appears in the workflow's `github-pages` environment.

Relative asset paths support GitHub Pages project URLs. No secrets or external runtime services are required.

## Accessibility

The site includes semantic landmarks, keyboard focus styles, a skip link, reduced-motion support and accessible filter states.
