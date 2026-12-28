import { mkdir, cp, writeFile, rm } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { projects, categories } from './projects.js';

const escape = value => String(value).replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[c]);
const base = process.env.SITE_BASE || './';
const asset = name => {
  const digest = createHash('sha256').update(readFileSync(new URL('../public/' + name, import.meta.url))).digest('hex').slice(0, 12);
  return escape(base.replace(/\/?$/, '/') + name + '?v=' + digest);
};
const cards = projects.map(p => `
  <article class="project-card" data-category="${escape(p.category)}">
    <div class="card-top"><span class="project-number">${escape(p.number)} / PROJECT</span><span class="category">${escape(p.category)}</span></div>
    <h3>${escape(p.name)}</h3>
    <p>${escape(p.description)}</p>
    <ul class="tags" aria-label="Technologies">${p.stack.map(t => `<li>${escape(t)}</li>`).join('')}</ul>
    <a class="repo-link" href="https://github.com/Bilal912/${escape(p.slug)}">Explore repository <span aria-hidden="true">↗</span></a>
  </article>`).join('');
const filters = categories.map((c, i) => `<button type="button" data-filter="${escape(c)}" aria-pressed="${i === 0}">${escape(c)}</button>`).join('');
const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0c1020">
  <meta name="description" content="Bilal Tahir — CTO and hands-on backend engineer. Explore cloud infrastructure, Node.js and DevOps portfolio projects.">
  <meta property="og:title" content="Bilal Tahir | Engineering Portfolio">
  <meta property="og:description" content="Backend engineering, cloud infrastructure and technical leadership.">
  <title>Bilal Tahir | Engineering Portfolio</title>
  <link rel="icon" type="image/svg+xml" href="${asset('mark.svg')}">
  <link rel="stylesheet" href="${asset('styles.css')}">
  <script src="${asset('site.js')}" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="shell nav">
      <a class="brand" href="#top" aria-label="Bilal Tahir home"><span class="brand-mark">BT</span><span>Bilal Tahir</span></a>
      <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#expertise">Expertise</a><a href="#about">About</a></nav>
      <a class="nav-contact" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
    </div>
  </header>
  <main id="main">
    <section class="hero shell" id="top" aria-labelledby="hero-title">
      <div class="hero-copy">
        <div class="eyebrow"><span class="status-dot"></span> CTO AT ERSTECH · LAHORE, PK</div>
        <h1 id="hero-title">Bilal Tahir<span class="accent">.</span><br><span class="hero-line">Backend &amp; cloud.</span></h1>
        <p class="hero-description">I build fintech APIs, move applications to Google Cloud and lead engineering teams from the first design review to production.</p>
        <div class="hero-actions"><a class="primary" href="#work">Explore my work <span aria-hidden="true">↗</span></a><a class="secondary" href="https://github.com/Bilal912">GitHub profile <span aria-hidden="true">↗</span></a></div>
        <div class="hero-meta"><span>Node.js</span><span>Cloud &amp; DevOps</span><span>Technical leadership</span></div>
      </div>
      <div class="hero-art">
        <div class="scene" aria-hidden="true" data-source="architecture.svg">${readFileSync(new URL("../public/architecture.svg", import.meta.url), "utf8")}</div>
        <div class="art-caption"><span>FIG 01</span><span>Service architecture</span><button type="button" class="art-live" hidden>Pause motion</button></div>
      </div>
    </section>
    <section class="section work-section" id="work" aria-labelledby="work-title">
      <div class="shell">
        <div class="section-heading"><div><div class="eyebrow">01 / SELECTED WORK</div><h2 id="work-title">In production</h2></div><p>Selected work from my roles in software development, infrastructure and engineering leadership.</p></div>
        <div class="cases">
          <article class="migration"><div class="eyebrow">GOOGLE CLOUD / MIGRATION</div><strong>13 VMs</strong><h3>Two organizations, one migration effort</h3><p>I moved virtual machines from VPS hosting to Compute Engine. I removed public SSH access, set up IAP tunnels and restricted outbound traffic with VPC firewall rules.</p></article>
          <div class="stories">
            <article><h3>Koker <small>Trading platform</small></h3><p>I integrated HTX APIs for prices, wallet balances, deposits and withdrawals. I also built the flow for placing and tracking buy and sell orders.</p></article>
            <article><h3>LiftSplit <small>Ride sharing</small></h3><p>I wrote Android and Node.js code, deployed the server and managed the Google Play release process through client handover.</p></article>
            <article><h3>FocusMonk <small>Productivity</small></h3><p>I worked on the Node.js, Express and MongoDB backend and managed deployments for this cross-platform app.</p></article>
          </div>
        </div>
        <h2>Public code examples</h2>
        <div class="filters" aria-label="Filter projects" hidden>${filters}</div>
        <p class="sr-only" id="filter-status" role="status" aria-live="polite"></p>
        <div class="project-grid">${cards}</div>
      </div>
    </section>
    <section class="section shell" id="expertise" aria-labelledby="expertise-title">
      <div class="eyebrow">02 / CAPABILITIES</div><h2 id="expertise-title">Engineering toolkit</h2>
      <div class="skills-grid">
        <article><span class="skill-index">01</span><h3>Backend &amp; APIs</h3><p>Node.js, Express, TypeScript, REST APIs, PHP, Laravel and exchange integrations.</p></article>
        <article><span class="skill-index">02</span><h3>Web &amp; mobile</h3><p>JavaScript, React, Next.js, Android, Java and Google Play Console.</p></article>
        <article><span class="skill-index">03</span><h3>Data &amp; testing</h3><p>MongoDB, MySQL, Redis, Postman and frontend integration testing.</p></article>
        <article><span class="skill-index">04</span><h3>Cloud &amp; security</h3><p>Google Cloud, Compute Engine, AWS, VPS, IAP, VPC firewalls, KMS integration and Cloudflare.</p></article>
        <article><span class="skill-index">05</span><h3>DevOps &amp; delivery</h3><p>Linux, Nginx, PM2, HTTPS, Certbot, Docker, Kubernetes, Terraform, Prometheus, Git and GitHub Actions.</p></article>
        <article><span class="skill-index">06</span><h3>Technical leadership</h3><p>Architecture reviews, team coordination, release planning, code review and task management in Trello.</p></article>
      </div>
    </section>
    <section class="section about-section" id="about" aria-labelledby="about-title">
      <div class="shell about-layout"><div><div class="eyebrow">03 / ABOUT</div><h2 id="about-title">From Android developer to CTO</h2><p class="degree">ERSTECH · Lahore, Pakistan</p><p>BS Computer Science · University of Gujrat, Lahore Campus · 2016–2020</p></div>
      <ol class="journey">
        <li><span>Aug 2024 – Present</span><h3>Chief Technology Officer</h3><p>I lead fintech architecture and delivery while staying hands-on with Node.js services and cloud operations.</p></li>
        <li><span>Dec 2023 – Aug 2024</span><h3>Project Manager</h3><p>I coordinated four to five developers, assigned tasks and tracked daily progress in Trello.</p></li>
        <li><span>Feb 2022 – Nov 2023</span><h3>MERN Stack Developer</h3><p>I built Express APIs with MongoDB, tested them against React interfaces and deployed applications on Linux.</p></li>
        <li><span>Nov 2019 – Feb 2022</span><h3>Android Developer</h3><p>I started as an intern, joined full-time in February 2020 and began contributing to Node.js services in 2021.</p></li>
      </ol></div>
    </section>
    <section class="section shell" id="contact" aria-labelledby="contact-title">
      <div class="contact-panel">
        <div>
          <div class="eyebrow">04 / CONTACT</div><h2 id="contact-title">Let's connect.</h2>
          <p><strong>Bilal Tahir</strong> · CTO &amp; Backend Engineer</p>
          <p>Email <a href="mailto:bilalt586@gmail.com">bilalt586@gmail.com</a><br>
          Phone <a href="tel:+923224479645">+92 322 4479645</a></p>
        </div>
        <div class="hero-actions">
          <a class="primary" href="mailto:bilalt586@gmail.com">Email me <span aria-hidden="true">↗</span></a>
          <a class="secondary" href="tel:+923224479645">Call me</a>
          <a class="secondary" href="https://www.linkedin.com/in/bilal-tahir-78034b179/">LinkedIn <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  </main>
  <footer class="shell footer"><span>Bilal Tahir · Engineering Portfolio</span><a href="#top">Back to top ↑</a></footer>
</body>
</html>`;
await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await cp('public', 'dist', { recursive: true });
await writeFile('dist/index.html', html);
await writeFile('dist/.nojekyll', '');
console.log('Portfolio built in dist/');
