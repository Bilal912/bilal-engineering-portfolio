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
        <div class="eyebrow"><span class="status-dot"></span> ENGINEERING PORTFOLIO</div>
        <h1 id="hero-title">Bilal Tahir<span class="accent">.</span><br><span class="hero-line">Systems that scale.</span></h1>
        <p class="hero-description">CTO &amp; hands-on backend engineer building reliable APIs, cloud infrastructure and repeatable deployments.</p>
        <div class="hero-actions"><a class="primary" href="#work">Explore my work <span aria-hidden="true">↗</span></a><a class="secondary" href="https://github.com/Bilal912">GitHub profile <span aria-hidden="true">↗</span></a></div>
        <div class="hero-meta"><span>Node.js</span><span>Cloud &amp; DevOps</span><span>Technical leadership</span></div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <img src="${asset('architecture.svg')}" alt="" width="560" height="440">
        <div class="art-caption"><span>FIG 01</span><span>Service architecture</span><span class="art-live">●</span></div>
      </div>
    </section>
    <section class="section work-section" id="work" aria-labelledby="work-title">
      <div class="shell">
        <div class="section-heading"><div><div class="eyebrow">01 / SELECTED WORK</div><h2 id="work-title">Featured projects</h2></div><p>Explore the code, architecture and delivery practices behind each example.</p></div>
        <div class="filters" aria-label="Filter projects" hidden>${filters}</div>
        <p class="sr-only" id="filter-status" role="status" aria-live="polite"></p>
        <div class="project-grid">${cards}</div>
      </div>
    </section>
    <section class="section shell" id="expertise" aria-labelledby="expertise-title">
      <div class="eyebrow">02 / CAPABILITIES</div><h2 id="expertise-title">Engineering toolkit</h2>
      <div class="skills-grid">
        <article><span class="skill-index">01</span><h3>Backend engineering</h3><p>Node.js, TypeScript, Express, REST APIs, MongoDB and Redis.</p></article>
        <article><span class="skill-index">02</span><h3>Cloud &amp; DevOps</h3><p>Linux, Docker, Kubernetes, Terraform, GCP, Nginx and CI/CD.</p></article>
        <article><span class="skill-index">03</span><h3>Technical leadership</h3><p>Architecture reviews, delivery planning, code review and team guidance.</p></article>
      </div>
    </section>
    <section class="section about-section" id="about" aria-labelledby="about-title">
      <div class="shell about-layout"><div><div class="eyebrow">03 / ABOUT</div><h2 id="about-title">A practical engineering approach.</h2></div>
      <div><p>I'm Bilal Tahir, a CTO based in Pakistan with a background in full-stack development, backend systems and infrastructure operations.</p><p>I focus on clear service boundaries, maintainable code and deployment workflows teams can operate confidently.</p></div></div>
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
