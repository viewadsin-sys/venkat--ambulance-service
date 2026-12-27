// Runs after `vite build`, before build.cjs mirrors dist/ into build/.
// Writes one HTML file for each blog page, with that page's title and meta
// description already in the first HTML, so search engines read the right
// text without running JavaScript.
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const SITE_URL = 'https://venkyambulanceservicesnellore.com';

const indexFile = path.join(dist, 'index.html');
if (!fs.existsSync(indexFile)) {
  console.error('prerender: dist/index.html is missing. Did vite build run?');
  process.exit(1);
}

const template = fs.readFileSync(indexFile, 'utf8');
const blogs = JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', 'blogs.json'), 'utf8'));

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// Replace the home title and description with this page's values.
// Also set og:title, og:description, og:url and a canonical link.
function renderPage({ title, description, pathname }) {
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<\/head>/,
    `    <meta property="og:url" content="${SITE_URL}${pathname}" />\n    <link rel="canonical" href="${SITE_URL}${pathname}" />\n  </head>`
  );

  if (!html.includes(`<title>${escapeHtml(title)}</title>`)) {
    console.error(`prerender: title replacement failed for ${pathname}`);
    process.exit(1);
  }
  if (!html.includes(`content="${escapeHtml(description)}"`)) {
    console.error(`prerender: description replacement failed for ${pathname}`);
    process.exit(1);
  }
  return html;
}

function writePage(pathname, meta) {
  const dir = path.join(dist, pathname.replace(/^\/|\/$/g, ''));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), renderPage({ ...meta, pathname }));
  console.log(`prerender: wrote ${pathname} -> ${path.relative(root, path.join(dir, 'index.html'))}`);
}

// Blog list page
writePage('/blog/', {
  title: blogs.list.metaTitle,
  description: blogs.list.metaDescription,
});

// One page per blog post
for (const post of blogs.posts) {
  writePage(`/blog/${post.slug}/`, {
    title: post.metaTitle,
    description: post.metaDescription,
  });
}

console.log(`prerender: wrote ${1 + blogs.posts.length} blog pages with their own head meta`);
