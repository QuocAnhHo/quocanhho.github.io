import { readFile, writeFile, mkdir, cp, readdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'dist');
const styleVersion = createHash('sha256').update(await readFile(path.join(root, 'assets/styles.css'))).digest('hex').slice(0, 10);
const readJson = async name => JSON.parse(await readFile(path.join(root, 'content', name), 'utf8'));
const [profile, projects, research, teaching] = await Promise.all(['profile.json', 'projects.json', 'research.json', 'teaching.json'].map(readJson));
const esc = text => String(text).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const icons = {
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 6 10 7 10-7"/>',
  file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h4M9 12h6M9 16h6"/>',
  github: '<path d="M9 19c-4 1-4-2-6-2m12 5v-4a3.5 3.5 0 0 0-1-3c3-.3 6-1.5 6-6a4.7 4.7 0 0 0-1.3-3.3A4.3 4.3 0 0 0 18.6 2S17.4 1.7 15 3.3a12 12 0 0 0-6 0C6.6 1.7 5.4 2 5.4 2a4.3 4.3 0 0 0-.1 3.7A4.7 4.7 0 0 0 4 9c0 4.5 3 5.7 6 6a3.5 3.5 0 0 0-1 3v4"/>',
  orcid: '<circle cx="12" cy="12" r="9"/><path d="M8 10v6m0-9v.1M12 8h2a4 4 0 0 1 0 8h-2z"/>',
  pin: '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  camera: '<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7M7 7v.1M11 17v-7m0 3c0-4 6-4 6 0v4"/>',
  youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>',
  cat: '<path d="M4 10V3l5 4a11 11 0 0 1 6 0l5-4v7a7 7 0 0 1-1 9c-3 3-11 3-14 0a7 7 0 0 1-1-9Z"/><path d="M8 12v1m8-1v1m-5 3h2l-1 1Zm-7-1 4 1m-4 2h4m12-3-4 1m4 2h-4"/>',
  gym: '<path d="m6 6 12 12M4 8l4-4M2 6l4-4m10 18 4-4m-2 6 4-4M3 9l6-6m6 18 6-6"/>',
  video: '<rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
  chess: '<circle cx="12" cy="6" r="3"/><path d="M8 11h8m-6 0v4l-3 4h10l-3-4v-4M6 22h12"/>',
  harmonica: '<rect x="2" y="7" width="20" height="10" rx="2"/><path d="M5 10v4m3-4v4m4-4v4m4-4v4m3-4v4"/>',
  blocks: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M6 8V4h4v4m4 0V4h4v4M3 14h18M12 14v7"/>',
  magic: '<path d="m4 20 12-12 4 4L8 24M16 8l-3-3m7 1 2-2M9 3v4M7 5h4m8 13v4m-2-2h4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a18 18 0 0 1 0 18 18 18 0 0 1 0-18Z"/>',
  ball: '<circle cx="12" cy="12" r="9"/><path d="m12 8 4 3-1.5 4h-5L8 11zM12 3v5m4 3 4-2m-5.5 6 3 4m-8-4-3 4M8 11 4 9"/>',
  swim: '<path d="M3 19c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 6 2M3 22c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 6 2M5 13l5-5 5 3 4 3M10 8 8 4H4"/><circle cx="18" cy="6" r="2"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  book: '<path d="M12 5C8 2 3 4 3 4v15s5-2 9 1c4-3 9-1 9-1V4s-5-2-9 1Zm0 0v15"/>'
};
const icon = name => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${icons[name] || icons.file}</svg>`;
const chips = values => `<div class="tags">${values.map(value => `<span>${esc(value)}</span>`).join('')}</div>`;
const external = (url, label, className = '') => `<a class="${className}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}<span class="sr-only"> (opens in a new tab)</span></a>`;
const socialLinks = [
  { url: profile.email ? `mailto:${profile.email}` : '', label: 'Email', icon: 'mail' },
  { url: profile.github, label: 'GitHub', icon: 'github' },
  { url: profile.linkedin, label: 'LinkedIn', icon: 'linkedin' },
  { url: profile.youtube, label: 'YouTube', icon: 'youtube' },
  { url: profile.orcid, label: 'ORCID', icon: 'orcid' }
].filter(link => link.url);
const socialLink = (link, withIcon = false) => {
  const label = `${withIcon || link.icon === 'mail' ? icon(link.icon) + ' ' : ''}${esc(link.label)}`;
  return link.url.startsWith('mailto:')
    ? `<a class="email-link" href="${esc(link.url)}" aria-label="Email ${esc(profile.email)}">${label}</a>`
    : external(link.url, label);
};
const nav = [['index.html', 'Home'], ['blog.html', 'Blog'], ['research.html', 'Research'], ['teaching.html', 'Teaching'], ['projects.html', 'Projects']];

function layout(title, description, body, active, prefix = '') {
  const url = active === 'Home' ? '' : active === 'Post' ? `blog/${title.slug}.html` : active === '404' ? '404.html' : `${active.toLowerCase()}.html`;
  const displayTitle = typeof title === 'object' ? title.title : title;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light"><meta name="theme-color" content="#ffffff">
  <title>${esc(displayTitle)} · ${esc(profile.name)}</title>
  <meta name="description" content="${esc(description)}">
  <meta property="og:title" content="${esc(displayTitle)} · ${esc(profile.name)}">
  <meta property="og:description" content="${esc(description)}"><meta property="og:type" content="${active === 'Post' ? 'article' : 'website'}">
  <meta property="og:url" content="${profile.siteUrl}/${url}"><meta property="og:image" content="${profile.siteUrl}/assets/portrait.jpg">
  <link rel="canonical" href="${profile.siteUrl}/${url}">
  <link rel="icon" type="image/svg+xml" href="${prefix}assets/favicon.svg">
  <link rel="stylesheet" href="${prefix}assets/styles.css?v=${styleVersion}">
  <link rel="alternate" type="application/rss+xml" title="Quoc Anh Ho · Blog" href="${prefix}feed.xml">
  <script src="${prefix}assets/site.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header"><div class="header-inner">
    <a class="brand" href="${prefix}index.html"><span class="brand-mark" aria-hidden="true">a.</span><span>Quoc Anh Ho<span class="brand-subtitle">Economist & data analyst</span></span></a>
    <button class="menu-toggle" type="button" aria-label="Open navigation" aria-controls="main-nav" aria-expanded="false">${icon('menu')}</button>
    <nav id="main-nav" aria-label="Main navigation">${nav.map(([href, label]) => `<a href="${prefix}${href}"${active === label || (active === 'Post' && label === 'Blog') ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
  </div></header>
  <main id="main" class="site-main">${body}</main>
  <footer class="site-footer"><div class="footer-inner"><div><a class="footer-name" href="${prefix}index.html">Quoc Anh Ho <span>(Andy)</span></a><p>Economics, data, and a few things in between.</p><div class="family-websites"><span>Family websites</span>${(profile.familyWebsites || []).map(site => external(site.url, `${site.icon ? icon(site.icon) + ' ' : ''}${esc(site.name)}`)).join('')}</div></div><div class="footer-links">${socialLinks.map(link => socialLink(link)).join('')}<a href="${prefix}feed.xml">RSS</a><span class="copyright">© ${new Date().getUTCFullYear()} Quoc Anh Ho</span></div></div></footer>
</body></html>`;
}

function projectArt(project) {
  if (project.slug === 'vnstats') return `<div class="project-art stats-art" aria-hidden="true"><div class="art-heading"><span class="art-small">VIETNAM SOCIO-ECONOMIC DATA</span><span class="stats-wordmark">vn<span>stats</span><i>.</i></span></div><div class="art-panels"><div class="mini-map"><svg viewBox="0 0 80 120" fill="none"><path d="m20 7 17 4 13-4 5 13-9 16-2 15 12 18 4 20-9 21-15 5-5-10 16-16-4-17-13-20 2-19-10-9z" fill="currentColor"/><path d="m30 31 14 3m-10 17 11-3m-4 21 12-2m-8 23 10 4" stroke="white" stroke-width="2"/></svg></div><div class="mini-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="mini-line"><svg viewBox="0 0 160 80"><path d="M0 65H160M0 40H160M0 15H160" stroke="#dce5ef" fill="none"/><path d="M0 62 25 55 50 58 75 35 100 40 130 15 160 9" stroke="#347fba" stroke-width="3" fill="none"/></svg><span>Explore. Compare. Discover.</span></div></div></div>`;
  return `<div class="project-art trade-art" aria-hidden="true"><span class="art-small">DATA, TRADE & THE BIGGER PICTURE</span><div class="trade-wordmark">Vietnam <span>&</span><br>United States</div><div class="trade-bottom"><span>Trade in focus</span><svg viewBox="0 0 160 65" fill="none"><path d="M0 58C30 58 18 28 50 28s30 13 50-5S140 4 160 4" stroke="#4e76b0" stroke-width="2.5"/><path d="M0 62c35 0 30-14 57-14s35 4 56-10 34-9 47-13" stroke="#a9bdd7" stroke-width="2.5"/></svg></div></div>`;
}

function projectCard(project) {
  return `<article class="project-card"><a class="project-image-link" href="${esc(project.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(project.action)} (opens in a new tab)">${projectArt(project)}</a><div class="project-card-content"><span class="eyebrow">${esc(project.category)}</span><h3><a href="${esc(project.url)}" target="_blank" rel="noopener noreferrer">${esc(project.name)}<span class="sr-only"> (opens in a new tab)</span></a></h3><p>${esc(project.description)}</p>${chips(project.tags)}<div class="card-links">${external(project.url, esc(project.action), 'text-link')}${external(project.repository, `${icon('github')} Source code`, 'source-link')}</div></div></article>`;
}

const home = `<section class="hero"><aside class="profile-sidebar"><img class="portrait" src="assets/portrait.jpg" alt="Quoc Anh Ho visiting the Colosseum in Rome" width="308" height="382" fetchpriority="high"><p class="location">${icon('pin')}${esc(profile.location)}</p><div class="profile-social">${socialLinks.map(link => socialLink(link, true)).join('')}</div></aside><div class="hero-copy"><p class="eyebrow">Economics · Data · Public policy</p><h1>Hi, I’m Quoc Anh Ho <span class="preferred-name">(Andy)</span><span class="accent">.</span></h1><p class="hero-name">Economist & data analyst <span>·</span> PhD in Economics</p>${profile.introduction.map(p => `<p>${esc(p)}</p>`).join('')}<div class="hero-actions"><a class="button primary" href="research.html">Explore my research</a><a class="button secondary" href="teaching.html">Teaching experience</a></div><div class="research-interests"><span class="small-label">Areas I work in</span>${chips(profile.interests)}</div></div></section>
<section class="section-block" aria-labelledby="featured-title"><div class="section-heading"><div><span class="eyebrow">From ideas to something useful</span><h2 id="featured-title">Things I’m building</h2></div><a class="text-link" href="projects.html">All projects</a></div><div class="project-grid">${projects.map(projectCard).join('')}</div></section>
<section class="section-block learning-experience" aria-labelledby="background-title"><div class="section-heading"><div><span class="eyebrow">A little background</span><h2 id="background-title">Qualifications & experience</h2></div><a class="text-link" href="teaching.html">Explore my teaching</a></div><p class="background-intro">A path through economics, public policy and data, across Vietnam and Australia.</p><div class="background-columns"><div><h3 class="background-subheading">Education</h3><div class="education-list">${profile.education.map(item => `<div class="education-row"><span class="timeline-mark" aria-hidden="true"></span><div><h4>${esc(item.degree)}</h4><p>${esc(item.institution)}</p><span class="study-period">${esc(item.year)}</span></div></div>`).join('')}</div><div class="professional-development"><h3 class="background-subheading">Professional development</h3>${profile.professionalDevelopment.map(item => `<article class="qualification"><span class="year">${esc(item.year)}</span><h4>${esc(item.title)}</h4><p class="qualification-institution">${esc(item.institution)}</p><p>${esc(item.qualification)}. ${esc(item.detail)}</p></article>`).join('')}</div></div><div><h3 class="background-subheading">Experience</h3><div class="experience-list">${profile.experience.map(item => `<article class="experience-row"><span class="timeline-mark" aria-hidden="true"></span><div><span class="experience-period">${esc(item.year)}</span><h4>${esc(item.role)}</h4><p class="experience-organisation">${esc(item.organisation)}</p><p>${esc(item.description)}</p></div></article>`).join('')}</div></div></div></section>
<section class="section-block home-bottom"><div><span class="eyebrow">Recognition along the way</span><h2>Selected awards</h2><ul class="award-list">${profile.awards.map(item => `<li><span>${esc(item.name)}</span><span class="year">${esc(item.year)}</span></li>`).join('')}</ul></div><div class="personal-note"><span class="eyebrow">Beyond the numbers</span><h2>A little more personally</h2><p>${esc(profile.personal)}</p><div class="hobbies">${profile.hobbies.map((hobby, index) => `<span>${icon(profile.hobbyIcons?.[index] || 'book')}${esc(hobby)}</span>`).join('')}</div></div></section>
<section class="writing-callout"><div>${icon('book')}<div><span class="eyebrow">The notebook</span><h2>Notes, ideas, and things I’m learning.</h2></div></div><a class="button secondary" href="blog.html">Visit the blog</a></section>`;

const researchTypes = ['Journal article', 'Report', 'Contributed work', 'Thesis'];
const typeLabels = { 'All': 'All', 'Journal article': 'Journal articles', 'Report': 'Reports', 'Contributed work': 'Contributed works', 'Thesis': 'Thesis' };
const orderedResearch = [...research].sort((a, b) => researchTypes.indexOf(a.type) - researchTypes.indexOf(b.type) || (b.sortYear ?? Number(String(b.year).slice(-4))) - (a.sortYear ?? Number(String(a.year).slice(-4))));
const researchItems = orderedResearch.map(item => {
  const linkLabel = item.linkLabel || (item.type === 'Journal article' ? 'Publisher & DOI' : item.type === 'Thesis' ? 'Read thesis (PDF)' : item.type === 'Report' ? 'Read report (PDF)' : 'Project details');
  return `<article class="publication" data-search-item data-type="${esc(item.type)}" data-search="${esc(`${item.title} ${item.authors || ''} ${item.venue} ${item.year} ${item.summary || ''}`.toLowerCase())}"><div class="publication-year${String(item.year).includes('–') ? ' year-range' : ''}">${esc(item.year)}</div><div class="publication-main"><span class="publication-type">${esc(item.type)}</span><h2>${item.url ? external(item.url, esc(item.title)) : esc(item.title)}</h2>${item.authors && item.type !== 'Journal article' ? `<p class="authors">${esc(item.authors)}</p>` : ''}<p class="venue">${esc(item.venue)}</p>${item.summary ? `<p class="publication-summary">${esc(item.summary)}</p>` : ''}<div class="publication-links">${item.url ? external(item.url, esc(linkLabel), 'text-link') : ''}${item.pdf ? external(item.pdf, 'Open-access PDF', 'text-link') : ''}${item.doi ? `<button class="copy-citation" type="button" data-citation="${esc(`${item.authors} (${item.year}). ${item.title}. ${item.venue}. https://doi.org/${item.doi}`)}">Copy citation</button>` : ''}</div></div></article>`;
}).join('');
const researchPage = `<section class="page-heading"><span class="eyebrow">Evidence, ideas & collaboration</span><h1>Research<span class="accent">.</span></h1><p>Selected publications and research contributions on economic development, trade, productivity and the environment.</p>${external(profile.orcid, `${icon('orcid')} My ORCID profile`, 'inline-profile-link')}</section><section class="catalogue" data-catalogue><div class="catalogue-toolbar"><div class="filter-buttons" role="group" aria-label="Filter research by type">${['All', ...researchTypes].map((type, i) => `<button type="button" data-filter="${esc(type)}" aria-pressed="${i === 0}">${typeLabels[type]}</button>`).join('')}</div><label class="search-field">${icon('search')}<span class="sr-only">Search research</span><input type="search" placeholder="Search research…" data-search-input></label></div><p class="results-count" aria-live="polite" data-results-count>${research.length} works</p><div class="publication-list">${researchItems}</div><div class="empty-state" data-empty hidden><h2>No matching works</h2><p>Try a different search or choose another type.</p><button type="button" class="button secondary" data-reset>Clear filters</button></div></section><p class="research-note">Selected journal articles, reports, and contributions to research and public policy. Source links are provided where available.</p><p class="sr-only" role="status" id="copy-status"></p>`;

const projectsPage = `<section class="page-heading"><span class="eyebrow">Built out of curiosity</span><h1>Projects<span class="accent">.</span></h1><p>Personal projects that turn public data into something useful to explore. A mix of websites, visualisations and economic analysis.</p></section><section class="project-grid projects-full" aria-label="Personal projects">${projects.map(projectCard).join('')}</section><section class="project-details"><span class="eyebrow">Behind the projects</span><h2>Public data. Clearer stories.</h2>${projects.map(project => `<div class="project-detail-row"><h3>${esc(project.name)}</h3><p>${esc(project.details)}</p></div>`).join('')}<p class="independence-note">These are independent personal projects. Data sources and methodology are documented within each project.</p></section>`;



const teachingGroups = [
  { title: 'Lecturing', role: 'Lecturer' },
  { title: 'Teaching assistance', role: 'Teaching Assistant' },
  { title: 'Sessional tutoring', role: 'Australia Awards Sessional Tutor' }
];
const teachingPage = `<section class="page-heading"><span class="eyebrow">Economics, methods & learning</span><h1>Teaching<span class="accent">.</span></h1><p>${esc(teaching.intro)}</p><p class="teaching-institution">${esc(teaching.institution)}</p></section><div class="teaching-overview">${chips(['Econometrics & R', 'Mathematical methods', 'Applied economics', 'Research projects'])}</div>${teachingGroups.map(group => `<section class="teaching-section"><div class="teaching-section-label"><h2>${esc(group.title)}</h2></div><div class="teaching-entries">${teaching.courses.filter(course => course.role === group.role).map(course => `<article class="teaching-entry"><div class="entry-heading"><h3>${esc(course.title.replace(' - ', ' · '))}</h3>${course.period ? `<span class="year">${esc(course.period.replaceAll('-', '–'))}</span>` : ''}</div></article>`).join('')}</div></section>`).join('')}`;

// Markdown is trusted, repository-authored content. Raw HTML is escaped by default.
const inline = (value) => esc(value)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\*([^*]+)\*/g, '<em>$1</em>')
  .replace(/\[([^\]]+)\]\(([^\s)]+)\)/g, (match, label, href) => /^(https?:\/\/|mailto:|\.\.\/|\.\/|#|[\w-]+\.html)/.test(href) ? `<a href="${href}">${label}</a>` : label);
function markdown(source) {
  const blocks = [];
  let paragraph = [], list = [], code = null, previousLine = '';
  const flush = () => {
    if (paragraph.length) blocks.push(`<p>${inline(paragraph.join(' '))}</p>`);
    if (list.length) blocks.push(`<ul>${list.map(item => `<li>${inline(item)}</li>`).join('')}</ul>`);
    paragraph = []; list = [];
  };
  for (const line of source.trim().split(/\r?\n/)) {
    const afterImage = previousLine.startsWith('![');
    previousLine = line;
    if (line.startsWith('```')) { flush(); if (code !== null) { blocks.push(`<pre><code>${esc(code.join('\n'))}</code></pre>`); code = null; } else code = []; continue; }
    if (code !== null) { code.push(line); continue; }
    if (!line.trim()) { flush(); continue; }
    const heading = line.match(/^(#{1,4})\s+(.+)/);
    if (heading) { flush(); const level = Math.max(2, heading[1].length); blocks.push(`<h${level}>${inline(heading[2])}</h${level}>`); continue; }
    const image = line.match(/^!\[([^\]]*)\]\((\.\.\/assets\/[\w./-]+)(?:\s+"([^"]*)")?\)$/);
    if (image) {
      flush();
      const figure = `<figure><img src="${image[2]}" alt="${esc(image[1])}" loading="lazy">${image[3] ? `<figcaption>${esc(image[3])}</figcaption>` : ''}</figure>`;
      // Images on consecutive lines are shown side by side.
      if (afterImage) blocks.push(`<div class="figure-row">${blocks.pop().replace(/^<div class="figure-row">|<\/div>$/g, '')}${figure}</div>`);
      else blocks.push(figure);
      continue;
    }
    const video = line.match(/^!video\[([^\]]+)\]\(https:\/\/(?:www\.)?youtube\.com\/shorts\/([\w-]+)\)$/);
    if (video) { flush(); blocks.push(`<figure class="short-video"><iframe src="https://www.youtube-nocookie.com/embed/${video[2]}" title="${esc(video[1])}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe><figcaption><a href="https://www.youtube.com/shorts/${video[2]}">Watch on YouTube</a></figcaption></figure>`); continue; }
    const wideVideo = line.match(/^!video\[([^\]]+)\]\(https:\/\/youtu\.be\/([\w-]+)\)$/);
    if (wideVideo) { flush(); blocks.push(`<figure class="wide-video"><iframe src="https://www.youtube-nocookie.com/embed/${wideVideo[2]}" title="${esc(wideVideo[1])}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe><figcaption><a href="https://youtu.be/${wideVideo[2]}">Watch on YouTube</a></figcaption></figure>`); continue; }
    if (line.startsWith('- ')) { if (paragraph.length) flush(); list.push(line.slice(2)); continue; }
    if (list.length) flush();
    if (line.startsWith('> ')) { flush(); blocks.push(`<blockquote>${inline(line.slice(2))}</blockquote>`); continue; }
    paragraph.push(line.trim());
  }
  flush();
  if (code !== null) throw new Error('Unclosed code fence in blog post');
  return blocks.join('\n');
}

const posts = [];
for (const filename of (await readdir(path.join(root, 'content/posts'))).filter(file => file.endsWith('.md'))) {
  const raw = (await readFile(path.join(root, 'content/posts', filename), 'utf8')).replace(/\r\n/g, '\n');
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`Missing front matter: ${filename}`);
  const metadata = Object.fromEntries(match[1].split('\n').map(line => { const index = line.indexOf(':'); return [line.slice(0, index).trim(), line.slice(index + 1).trim()]; }));
  for (const field of ['title', 'slug', 'date', 'category', 'summary']) if (!metadata[field]) throw new Error(`Missing ${field}: ${filename}`);
  if (!/^[a-z0-9-]+$/.test(metadata.slug)) throw new Error(`Invalid post slug: ${filename}`);
  const date = new Date(`${metadata.date}T12:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(metadata.date) || Number.isNaN(date.getTime())) throw new Error(`Invalid date: ${filename}`);
  const words = match[2].trim().split(/\s+/).length;
  const thumbnail = metadata.thumbnail || 'assets/portrait.jpg';
  if (metadata.thumbnail && !metadata.thumbnailAlt) throw new Error(`Missing thumbnailAlt: ${filename}`);
  const thumbnailAlt = metadata.thumbnailAlt || 'Quoc Anh Ho visiting the Colosseum in Rome';
  if (!/^(?:assets\/[\w./-]+|https:\/\/[^\s]+)$/.test(thumbnail)) throw new Error(`Invalid thumbnail path: ${filename}`);
  posts.push({ ...metadata, thumbnail, thumbnailAlt, body: markdown(match[2]), dateLabel: date.toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }), readTime: Math.max(1, Math.ceil(words / 200)) });
}
posts.sort((a, b) => b.date.localeCompare(a.date));
if (new Set(posts.map(post => post.slug)).size !== posts.length) throw new Error('Duplicate post slug');
const blogPage = `<section class="page-heading"><span class="eyebrow">The notebook</span><h1>Blog<span class="accent">.</span></h1><p>A space for economics, data, personal projects, photography, travel, and whatever else catches my curiosity.</p></section><section class="blog-layout" data-catalogue><div class="blog-posts"><div class="blog-list-heading"><h2>Latest writing</h2><label class="search-field">${icon('search')}<span class="sr-only">Search posts</span><input type="search" placeholder="Search posts…" data-search-input></label></div><p class="results-count" aria-live="polite" data-results-count>${posts.length} ${posts.length === 1 ? 'post' : 'posts'}</p>${posts.map(post => `<article class="post-preview" data-search-item data-search="${esc(`${post.title} ${post.summary} ${post.category}`.toLowerCase())}"><a class="post-thumbnail" href="blog/${post.slug}.html" aria-label="Read ${esc(post.title)}"><img src="${esc(post.thumbnail)}" alt="${esc(post.thumbnailAlt)}" width="320" height="180" loading="lazy" decoding="async"></a><div class="post-preview-content"><div class="post-meta"><span class="post-category">${esc(post.category)}</span><time datetime="${post.date}">${esc(post.dateLabel)}</time><span>${post.readTime} min read</span></div><h2><a href="blog/${post.slug}.html">${esc(post.title)}</a></h2><p>${esc(post.summary)}</p><a class="text-link" href="blog/${post.slug}.html">Read post<span class="sr-only">: ${esc(post.title)}</span></a></div></article>`).join('')}<div class="empty-state" data-empty hidden><h2>No matching posts</h2><p>Try searching for something else.</p><button class="button secondary" type="button" data-reset>Clear search</button></div></div><aside class="blog-aside"><div class="notebook-icon">${icon('book')}</div><h2>A little bit of everything.</h2><p>Research notes, things I’m making, places I’ve been, and ideas I want to keep exploring.</p><div class="aside-topics"><span>Economics & policy</span><span>Data & code</span><span>Projects & experiments</span><span>Life & travel</span></div><a class="text-link" href="feed.xml">Subscribe with RSS</a></aside></section>`;

// This build output is the only directory published by GitHub Actions.
await mkdir(out, { recursive: true });
// Remove only the generated output, never the source content or private CV directory.
if (path.dirname(out) !== root || path.basename(out) !== 'dist') throw new Error('Unexpected build output directory');
for (const entry of await readdir(out)) {
  const target = path.resolve(out, entry);
  if (!target.startsWith(out + path.sep)) throw new Error('Build cleanup escaped the output directory');
  await rm(target, { recursive: true, force: true });
}
await cp(path.join(root, 'assets'), path.join(out, 'assets'), { recursive: true, filter: source => !/cv.*\.pdf$/i.test(source) });
await mkdir(path.join(out, 'blog'), { recursive: true });
await Promise.all([
  writeFile(path.join(out, 'index.html'), layout('Home', profile.description, home, 'Home')),
  writeFile(path.join(out, 'research.html'), layout('Research', 'Publications and contributed research by Quoc Anh Ho.', researchPage, 'Research')),
  writeFile(path.join(out, 'projects.html'), layout('Projects', 'VNStats, Vietnam–US trade, and personal data projects by Quoc Anh Ho.', projectsPage, 'Projects')),
  writeFile(path.join(out, 'teaching.html'), layout('Teaching', 'Quoc Anh Ho’s teaching in economics, econometrics and R at ANU.', teachingPage, 'Teaching')),
  writeFile(path.join(out, 'blog.html'), layout('Blog', 'Notes on economics, data, projects and life by Quoc Anh Ho.', blogPage, 'Blog')),
  writeFile(path.join(out, '404.html'), layout('Page not found', 'This page could not be found.', '<section class="page-heading"><span class="eyebrow">404</span><h1>A little off the map.</h1><p>This page may have moved, or the link might be incomplete.</p><a class="button primary" href="/">Back to home</a></section>', '404', '/')),
  writeFile(path.join(out, '.nojekyll'), ''),
  writeFile(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${profile.siteUrl}/sitemap.xml\n`)
]);
for (const post of posts) {
  const postPage = `<article class="article-page"><a class="back-link" href="../blog.html">All writing</a><header class="article-heading"><div class="post-meta"><span class="post-category">${esc(post.category)}</span><time datetime="${post.date}">${esc(post.dateLabel)}</time><span>${post.readTime} min read</span></div><h1>${esc(post.title)}</h1><p class="article-summary">${esc(post.summary)}</p><p class="article-author">By Quoc Anh Ho (Andy)</p></header><div class="prose">${post.body}</div><footer class="article-footer"><a class="text-link" href="../blog.html">Back to the blog</a><a class="text-link" href="../projects.html">Explore my projects</a></footer></article>`;
  await writeFile(path.join(out, 'blog', `${post.slug}.html`), layout(post, post.summary, postPage, 'Post', '../'));
}
const xml = text => esc(text);
const urls = ['', 'blog.html', 'research.html', 'projects.html', 'teaching.html', ...posts.map(post => `blog/${post.slug}.html`)];
await writeFile(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(url => `<url><loc>${profile.siteUrl}/${url}</loc></url>`).join('')}</urlset>`);
await writeFile(path.join(out, 'feed.xml'), `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Quoc Anh Ho · Blog</title><link>${profile.siteUrl}/blog.html</link><description>Notes on economics, data, projects and life.</description><language>en-au</language><atom:link href="${profile.siteUrl}/feed.xml" rel="self" type="application/rss+xml"/>${posts.map(post => `<item><title>${xml(post.title)}</title><link>${profile.siteUrl}/blog/${post.slug}.html</link><guid>${profile.siteUrl}/blog/${post.slug}.html</guid><pubDate>${new Date(`${post.date}T12:00:00Z`).toUTCString()}</pubDate><description>${xml(post.summary)}</description></item>`).join('')}</channel></rss>`);
console.log(`Built ${5 + posts.length} pages, 404 page, RSS feed and sitemap in ${out}`);
