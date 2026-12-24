import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDir, '..');
const publicRoot = root;
const posts = JSON.parse(fs.readFileSync(path.join(publicRoot, 'assets/blog-posts.json'), 'utf8'));
const published = '2026-12-24';
const site = 'https://moradaprainha.com.br';

if (posts.length !== 30) throw new Error(`Expected 30 articles, found ${posts.length}`);
fs.mkdirSync(path.join(publicRoot,'blog'), { recursive: true });

const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const href = value => esc(value);
const absoluteImage = post => `${site}/assets/fotos/${post.image}`;
const pageUrl = post => `${site}/blog/${post.slug}.html`;

const nav = (prefix = '../') => `
  <header class="blog-header">
    <a class="blog-brand" href="${prefix}index.html" aria-label="Morada Prainha, página inicial"><img src="${prefix}assets/morada-logo.svg" alt="Morada Prainha"></a>
    <nav aria-label="Navegação principal">
      <a href="${prefix}index.html#acomodacoes">Acomodações</a>
      <a href="${prefix}index.html#experiencias">Experiências</a>
      <a href="${prefix}blog/">Diário da Morada</a>
      <a class="blog-nav-cta" href="${prefix}index.html#reservas">Consultar disponibilidade</a>
    </nav>
  </header>`;

const foot = (prefix = '../') => `
  <footer class="blog-footer">
    <a href="${prefix}index.html" aria-label="Voltar à Morada Prainha"><img src="${prefix}assets/morada-logo.svg" alt="Morada Prainha"></a>
    <p>Entre a natureza da Silveira e a imensidão do mar.</p>
    <a class="blog-footer-link" href="${prefix}index.html#reservas">Consultar disponibilidade</a>
    <small>© Morada Prainha · Praia do Silveira · Garopaba · Santa Catarina</small>
  </footer>`;

const card = (post, prefix = '') => `
  <article class="journal-card">
    <a class="journal-card__image" href="${prefix}blog/${post.slug}.html" tabindex="-1" aria-hidden="true"><img src="${prefix}assets/fotos/${post.image}" alt="" loading="lazy"></a>
    <div class="journal-card__body">
      <p class="eyebrow">${esc(post.category)}</p>
      <h3><a href="${prefix}blog/${post.slug}.html">${esc(post.title)}</a></h3>
      <p>${esc(post.excerpt)}</p>
      <a class="journal-card__read" href="${prefix}blog/${post.slug}.html">Ler matéria <span aria-hidden="true">↗</span></a>
    </div>
  </article>`;

for (const post of posts) {
  const canonical = pageUrl(post);
  const articleSchema = {
    '@context':'https://schema.org',
    '@type':'Article',
    headline:post.title,
    description:post.excerpt,
    image:[absoluteImage(post)],
    datePublished:published,
    dateModified:published,
    mainEntityOfPage:canonical,
    author:{'@type':'Organization',name:'Morada Prainha'},
    publisher:{'@type':'Organization',name:'Morada Prainha',url:site}
  };
  const faqSchema = {'@context':'https://schema.org','@type':'FAQPage',mainEntity:post.faq.map(item=>({'@type':'Question',name:item.question,acceptedAnswer:{'@type':'Answer',text:item.answer}}))};
  const sections = post.sections.map(section => `<section class="article-section"><h2>${esc(section.title)}</h2>${section.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}</section>`).join('');
  const quote = post.quote ? `<figure class="guest-quote"><blockquote>“${esc(post.quote.text)}”</blockquote><figcaption>${esc(post.quote.author)} · <a href="${href(post.quote.url)}" target="_blank" rel="noopener noreferrer">${esc(post.quote.source)}</a></figcaption></figure>` : '';
  const faq = post.faq.map(item=>`<details class="faq-item"><summary>${esc(item.question)}</summary><p>${esc(item.answer)}</p></details>`).join('');
  const sources = post.sources.map(item=>`<li><a href="${href(item.url)}" target="_blank" rel="noopener noreferrer">${esc(item.name)}</a></li>`).join('');
  const article = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(post.title)} | Diário da Morada</title>
  <meta name="description" content="${esc(post.excerpt)}">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${esc(post.title)}">
  <meta property="og:description" content="${esc(post.excerpt)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${absoluteImage(post)}">
  <meta name="theme-color" content="#18274b">
  <link rel="icon" href="../assets/morada-mark.svg" type="image/svg+xml">
  <link rel="stylesheet" href="../assets/styles.css?v=24">
  <link rel="stylesheet" href="../assets/blog.css?v=2">
  <script type="application/ld+json">${JSON.stringify(articleSchema).replace(/</g,'\\u003c')}</script>
  <script type="application/ld+json">${JSON.stringify(faqSchema).replace(/</g,'\\u003c')}</script>
</head>
<body class="journal-page">
  ${nav('../')}
  <main class="article-shell">
    <div class="article-breadcrumb"><a href="../index.html">Morada Prainha</a><span aria-hidden="true">/</span><a href="index.html">Diário da Morada</a><span aria-hidden="true">/</span><span>${esc(post.category)}</span></div>
    <header class="article-header">
      <p class="eyebrow">${esc(post.category)} <span>·</span> DIÁRIO DA MORADA</p>
      <h1>${esc(post.title)}</h1>
      <p class="article-dek">${esc(post.excerpt)}</p>
      <a class="journal-back" href="index.html">Voltar</a>
      <div class="article-byline"><span>Conteúdo da Morada Prainha</span><span>Atualizado em 24 de dezembro de 2026</span></div>
    </header>
    <figure class="article-cover">
      <img src="../assets/fotos/${post.image}" alt="${esc(post.alt)}" fetchpriority="high">
      <figcaption>${esc(post.caption)}</figcaption>
    </figure>
    <article class="article-content">
      <p class="article-lead">${esc(post.intro)}</p>
      ${sections}
      ${quote}
      <aside class="article-cta">
        <p class="eyebrow">MORADA PRAINHA · PRAIA DA SILVEIRA</p>
        <p>${esc(post.cta)}</p>
        <a class="button button--dark" href="../index.html#reservas">Consultar disponibilidade</a>
      </aside>
      <section class="article-faq" aria-labelledby="faq-title"><p class="eyebrow">DÚVIDAS FREQUENTES</p><h2 id="faq-title">Perguntas frequentes</h2>${faq}</section>
      <section class="article-sources" aria-labelledby="sources-title"><h2 id="sources-title">Fontes e informações úteis</h2><ul>${sources}</ul></section>
      <div class="article-end-cta"><p>Entre a natureza da Silveira e a imensidão do mar.</p><a class="button button--dark" href="../index.html#reservas">Planejar minha estadia</a></div>
    </article>
  </main>
  ${foot('../')}
</body>
</html>`;
  fs.writeFileSync(path.join(publicRoot,'blog',`${post.slug}.html`), article);
}

const categories = [...new Set(posts.map(post=>post.category))];
const index = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Diário da Morada | Garopaba, natureza e experiências</title>
  <meta name="description" content="Roteiros, praias, trilhas, cultura local e experiências para planejar uma estadia especial na Praia da Silveira, em Garopaba.">
  <link rel="canonical" href="${site}/blog/">
  <meta property="og:title" content="Diário da Morada | Garopaba">
  <meta property="og:description" content="Ideias e informações para conhecer Garopaba com mais tempo.">
  <meta property="og:image" content="${site}/assets/fotos/silveira-02-praia-e-morros.webp">
  <meta name="theme-color" content="#18274b">
  <link rel="icon" href="../assets/morada-mark.svg" type="image/svg+xml">
  <link rel="stylesheet" href="../assets/styles.css?v=24">
  <link rel="stylesheet" href="../assets/blog.css?v=2">
</head>
<body class="journal-page journal-index">
  ${nav('../')}
  <main>
    <section class="journal-hero">
      <img src="../assets/fotos/silveira-02-praia-e-morros.webp" alt="Praia da Silveira vista do alto, entre o mar e os morros verdes" fetchpriority="high">
      <div class="journal-hero__shade"></div>
      <div class="journal-hero__content"><p class="eyebrow eyebrow--light">DIÁRIO DA MORADA · GAROPABA, SC</p><h1>Um lugar para<br><em>ir mais fundo.</em></h1><p class="journal-hero__description">Praias, natureza, cultura local e experiências para planejar uma estadia com mais tempo na Praia da Silveira.</p><a class="journal-back journal-back--light" href="../index.html#acomodacoes">Voltar</a></div>
    </section>
    <section class="journal-list section-pad" aria-labelledby="journal-list-title">
      <div class="journal-list__heading"><div><p class="eyebrow">INSPIRAÇÃO E GUIAS LOCAIS</p><h2 id="journal-list-title">Garopaba, em detalhes.</h2></div><p>Matérias para descobrir a região e escolher como viver cada dia.</p></div>
      <div class="journal-tools"><label class="journal-search"><span class="sr-only">Buscar matérias</span><input id="journal-search" type="search" placeholder="Buscar matérias" autocomplete="off"></label><div class="journal-filters" aria-label="Filtrar matérias por tema"><button type="button" class="is-active" data-category="Todos">Todos</button>${categories.map(category=>`<button type="button" data-category="${esc(category)}">${esc(category)}</button>`).join('')}</div></div>
      <p class="journal-results" id="journal-results" aria-live="polite">30 matérias</p>
      <div class="journal-grid" id="journal-grid">${posts.map(post=>card(post,'../')).join('')}</div>
      <p class="journal-empty" id="journal-empty" hidden>Nenhuma matéria encontrada. Tente outro termo.</p>
    </section>
    <section class="journal-bottom-cta"><p class="eyebrow eyebrow--light">SUA ESTADIA COMEÇA AQUI</p><h2>O mar abre espaço.<br><em>O seu tempo também.</em></h2><a class="button button--light" href="../index.html#reservas">Consultar disponibilidade</a></section>
  </main>
  ${foot('../')}
  <script src="../assets/blog.js?v=1" data-posts-url="../assets/blog-posts.json" defer></script>
</body>
</html>`;
fs.writeFileSync(path.join(publicRoot,'blog/index.html'), index);

const sitemapPath = path.join(publicRoot,'sitemap.xml');
const staticUrls = [
  '/',
  ...['cabana-1','cabana-3','cabana-4','cabana-5','cabana-6','studio-1','studio-2','studio-3','studio-4'].map(name=>`/acomodacoes/${name}.html`),
  '/blog/'
];
const urlEntries = [...staticUrls.map(url=>`${site}${url}`),...posts.map(post=>pageUrl(post))].map(url=>`  <url><loc>${url}</loc><lastmod>${published}</lastmod></url>`).join('\n');
fs.writeFileSync(sitemapPath,`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`);
console.log(`Generated ${posts.length} articles, blog index, and sitemap entries.`);
