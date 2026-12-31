import { mkdir, cp, writeFile, rm } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { projects, categories } from './projects.js';

import { highlights, services } from './showcase.js';

const escape = value => String(value).replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[c]);
const base = process.env.SITE_BASE || './';
const asset = name => {
  const digest = createHash('sha256').update(readFileSync(new URL('../public/' + name, import.meta.url))).digest('hex').slice(0, 12);
  return escape(base.replace(/\/?$/, '/') + name + '?v=' + digest);
};
const gallery = highlights.map(({id, name, group, field, alt, story, stack}) => `
  <article class="showpiece" id="${escape(id)}" data-group="${escape(group)}">
    <a class="preview" href="${asset('work/' + id + '.jpg')}" aria-label="Enlarge ${escape(name)} cover">
      <img loading="lazy" decoding="async" width="640" height="${id === 'card-access' ? 547 : 480}" src="${asset('work/' + id + '.jpg')}" alt="${escape(alt)}">
      <span aria-hidden="true">⤢</span>
    </a>
    <div class="case-copy">
      <div class="eyebrow">${escape(field)}</div>
      <h3>${escape(name)}</h3>
      <p>${escape(story)}</p>
      <div class="stack">${escape(stack)}</div>
      ${id === 'microservices' ? '<a class="repo-link" href="https://github.com/Bilal912/cloud-native-microservices-platform">Read the source ↗</a>' : ''}
    </div>
  </article>`).join('');
const offerings = services.map(({name, copy, icon, url}) => `
  <a class="offering" href="${escape(url)}">
    <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${escape(icon)}"/></svg>
    <h3>${escape(name)}</h3><p>${escape(copy)}</p><span>View on Fiverr ↗</span>
  </a>`).join('');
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
      <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#services">Services</a><a href="#expertise">Expertise</a><a href="#about">About</a></nav>
      <div class="nav-tools"><button class="art-live" type="button" hidden>Pause motion</button><a class="nav-contact" href="#contact">Contact <span aria-hidden="true">↗</span></a></div>
    </div>
    <div class="read-progress" aria-hidden="true"></div>
  </header>
  <main id="main">
    <section class="hero shell" id="top" aria-labelledby="hero-title">
      <div class="hero-copy">
        <div class="eyebrow"><span class="status-dot"></span> CTO AT ERSTECH · LAHORE, PK</div>
        <h1 id="hero-title">Bilal Tahir<span class="accent">.</span><br><span class="hero-line">Backend &amp; cloud.</span></h1>
        <p class="hero-description">I lead engineering teams of approximately 20–30 people, oversee delivery across a cumulative portfolio of 30–40 projects and stay hands-on with fintech APIs and Google Cloud.</p>
        <div class="hero-actions"><a class="primary" href="#work">Explore my work <span aria-hidden="true">↗</span></a><a class="secondary" href="#hiring">Hiring? Contact me <span aria-hidden="true">↗</span></a></div>
        <div class="hero-meta"><span>Node.js</span><span>Cloud &amp; DevOps</span><span>Technical leadership</span></div>
      </div>
      <div class="identity">
        <div class="radar" aria-hidden="true">
          <svg viewBox="0 0 500 500" fill="none">
            <circle cx="250" cy="250" r="242" stroke="#aaa3fc" stroke-opacity=".22"/>
            <g class="sweep" stroke="#84ece2">
              <circle cx="250" cy="250" r="232" pathLength="360" stroke-dasharray=".22 1.78" stroke-width="7" opacity=".56"/>
              <circle cx="250" cy="250" r="242" pathLength="360" stroke-width="3" stroke-dasharray="47 126 8 53 30 96"/>
              <circle cx="250" cy="8" r="5" fill="#c8fff7"/>
            </g>
            <g class="sweep reverse" stroke="#b6a1ff">
              <circle cx="250" cy="250" r="211" stroke-width="2" stroke-dasharray="144 32 10 32"/>
              <circle cx="39" cy="250" r="6" fill="#d7c9ff"/>
              <circle cx="461" cy="250" r="6" fill="#d7c9ff"/>
            </g>
          </svg>
        </div>
        <img class="portrait" alt="Bilal Tahir" width="1024" height="1024"
          src="${asset('bilal-640.webp')}"
          srcset="${asset('bilal-320.webp')} 320w, ${asset('bilal-640.webp')} 640w, ${asset('bilal.webp')} 1024w"
          sizes="(max-width: 760px) 190px, (max-width: 1000px) 34vw, 390px" decoding="async" fetchpriority="high">
        <span class="satellite first" aria-hidden="true">&lt;/&gt; Node.js</span>
        <span class="satellite last" aria-hidden="true"><svg width="22" height="18" viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="1.65"><path d="M7 17a5 5 0 110-10 6 6 0 0112 2 4 4 0 010 8Z"/></svg> Google Cloud</span>
      </div>
    </section>
    <section class="section work-section" id="work" aria-labelledby="work-title">
      <div class="shell">
        <div class="section-heading"><div><div class="eyebrow">01 / SELECTED WORK</div><h2 id="work-title">Project gallery</h2></div><p>Explore my role in each project. Select a cover for a closer look.</p></div>
        <div class="filters gallery-controls" role="group" aria-label="Filter gallery" hidden>
          ${['All', ...new Set(highlights.map(item => item.group))].map((group, index) => `<button type="button" data-group="${escape(group)}" aria-pressed="${index === 0}">${escape(group)}</button>`).join('')}
        </div>
        <span id="gallery-status" class="sr-only" role="status"></span>
        <div class="gallery">${gallery}</div>
        <dialog class="viewer" aria-labelledby="viewer-title">
          <div class="viewer-tools"><h3 id="viewer-title">Project</h3><button type="button" class="close-view">Close ×</button></div>
          <img alt="">
          <div class="viewer-tools"><button type="button" class="prev">← Previous</button><span role="status"></span><button type="button" class="next">Next →</button></div>
        </dialog>
        <section class="request" aria-labelledby="request-title">
          <div class="eyebrow">UNDER THE HOOD / NODE.JS</div>
          <h2 id="request-title">From click to confirmation</h2>
          <div class="walkthrough">
            <div class="hero-art">
              <div class="scene" aria-hidden="true" data-source="architecture.svg">${readFileSync(new URL("../public/architecture.svg", import.meta.url), "utf8")}</div>
              <div class="art-caption"><span>FIG 01</span><span>Order request</span><span class="phase" aria-hidden="true">Client → API → Database</span></div>
            </div>
            <div class="steps">
              <article><span>01 / CLIENT</span><h3>One order, even after a retry</h3><p>A shopper clicks “Place order” and the connection drops. In my microservices demo, the client can retry with the same idempotency key so the API can recognize the original request.</p></article>
              <article><span>02 / NODE.JS</span><h3>Protect the API</h3><p>Redis tracks request rates. The service can reject excess traffic before it reaches the inventory database, leaving capacity for other shoppers.</p></article>
              <article><span>03 / MONGODB</span><h3>Reserve the last item</h3><p>What if two people want the last unit? The inventory service checks stock and reserves it in one atomic operation. Only one request can take that unit.</p><a class="repo-link" href="https://github.com/Bilal912/cloud-native-microservices-platform">Explore the demo ↗</a></article>
            </div>
          </div>
        </section>
        <div class="case-heading"><div class="eyebrow">FIELD NOTES</div><h2>Engineering decisions</h2></div>
        <div class="leadership-stats" aria-label="Leadership at a glance">
          <article><strong>20–30</strong><span>Engineering team members</span></article>
          <article><strong>~15</strong><span>Direct reports</span></article>
          <article><strong>~30–40</strong><span>Projects overseen cumulatively</span></article>
        </div>
        <div class="cases">
          <article class="migration"><div class="eyebrow">GOOGLE CLOUD / MIGRATION</div><strong>13 VMs</strong><h3>Two organizations, one migration effort</h3><p>I moved virtual machines from VPS hosting to Compute Engine. I removed public SSH access, set up IAP tunnels and restricted outbound traffic with VPC firewall rules.</p></article>
          <div class="stories">
            <article><h3>Koker <small>Trading platform</small></h3><p>I integrated HTX APIs for prices, wallet balances, deposits and withdrawals. I also built the flow for placing and tracking buy and sell orders.</p></article>
            <article><h3>Private access <small>Google Cloud</small></h3><p>I used permission groups to control who could reach the VMs. Authorized engineers could connect through IAP without leaving SSH open to the internet.</p></article>
            <article><h3>Release coordination <small>LiftSplit</small></h3><p>As project manager, I coordinated four to five developers. I tracked tasks in Trello while also handling the application server and Play Console, so I could follow a change from the API to the mobile release.</p></article>
          </div>
        </div>
        <div class="section-heading" id="code"><h2>Public code examples</h2><a class="repo-link" href="https://github.com/Bilal912">GitHub profile ↗</a></div>
        <div class="filters code-controls" aria-label="Filter projects" hidden>${filters}</div>
        <p class="sr-only" id="filter-status" role="status" aria-live="polite"></p>
        <div class="project-grid">${cards}</div>
      </div>
    </section>
    <section class="section shell" id="services" aria-labelledby="service-title">
      <div class="section-heading"><div><div class="eyebrow">02 / FREELANCE SERVICES</div><h2 id="service-title">Work with me</h2></div><p>Choose a service for a defined task or send me a project brief on Upwork.</p></div>
      <div class="offerings">${offerings}</div>
      <div class="brief"><p><strong>Planning a larger project?</strong> Share your stack, the issue you want to solve and your target date.</p><a class="primary" href="https://www.upwork.com/freelancers/~01919e69039b9ae230">Discuss on Upwork ↗</a></div>
    </section>
    <section class="section shell" id="hiring" aria-labelledby="hiring-title">
      <div class="section-heading"><div><div class="eyebrow">CAREER OPPORTUNITIES</div><h2 id="hiring-title">For recruiters and hiring teams</h2></div><p>I’m interested in remote backend, DevOps and cloud engineering roles, including focused consulting and part-time engagements.</p></div>
      <div class="brief"><p><strong>Have a relevant role?</strong> Share the responsibilities, stack, working hours and compensation range.</p><div class="hero-actions"><a class="primary" href="mailto:bilalt586@gmail.com?subject=Backend%20or%20DevOps%20Opportunity">Email me ↗</a><a class="secondary" href="https://www.linkedin.com/in/bilal-tahir-78034b179/">Connect on LinkedIn ↗</a></div></div>
    </section>
    <section class="section shell" id="expertise" aria-labelledby="expertise-title">
      <div class="eyebrow">03 / CAPABILITIES</div><h2 id="expertise-title">Engineering toolkit</h2>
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
      <div class="shell about-layout"><div><div class="eyebrow">04 / ABOUT</div><h2 id="about-title">From Android developer to CTO</h2><p class="degree">ERSTECH · Lahore, Pakistan</p><p>BS Computer Science · University of Gujrat, Lahore Campus · 2016–2020</p></div>
      <ol class="journey">
        <li><span>Aug 2024 – Present</span><h3>Chief Technology Officer</h3><p>I guide technical strategy, architecture and delivery across approximately 30–40 projects over time. I lead 20–30 people, with around 15 direct reports and other staff managed through technical leads. I also contributed to Node.js runtime secret loading and coordinated KMS integration.</p></li>
        <li><span>Dec 2023 – Aug 2024</span><h3>Project Manager</h3><p>I coordinated four to five developers, assigned tasks and tracked daily progress in Trello.</p></li>
        <li><span>Feb 2022 – Nov 2023</span><h3>MERN Stack Developer</h3><p>I built Express APIs with MongoDB, tested them against React interfaces and deployed applications on Linux.</p></li>
        <li><span>Nov 2019 – Feb 2022</span><h3>Android Developer</h3><p>I joined as an intern in November 2019, became a full-time Android developer in February 2020 and began contributing to Node.js services in 2021.</p></li>
      </ol></div>
    </section>
    <section class="section shell" id="android-work" aria-labelledby="android-title">
      <div class="eyebrow">EARLIER WORK / ANDROID</div>
      <h2 id="android-title">Mobile applications</h2>
      <div class="skills-grid">
        <article><h3>Shopping &amp; marketplaces</h3><p>Home Mall and J6 Stores supported shopping. Zee Classified supported buying and selling through a marketplace.</p></article>
        <article><h3>Reservations &amp; appointments</h3><p>GT Bus handled reservations. Doctor App and Book My Teacher focused on appointment and teacher booking.</p></article>
        <article><h3>Job Clover</h3><p>My final-year Android project connected job seekers with employers.</p></article>
      </div>
    </section>
    <section class="section shell" id="contact" aria-labelledby="contact-title">
      <div class="contact-panel">
        <div>
          <div class="eyebrow">05 / CONTACT</div><h2 id="contact-title">Let's connect.</h2>
          <p class="networks"><a href="https://www.upwork.com/freelancers/~01919e69039b9ae230">Upwork ↗</a> · <a href="https://www.fiverr.com/bilal_tahir786">Fiverr ↗</a> · <a href="https://github.com/Bilal912">GitHub ↗</a></p>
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
