// Runs after `vite build`, before build.cjs mirrors dist/ into build/.
// Writes one HTML file for every route in public/sitemap.xml, with that page's
// title and meta description already in the first HTML, so search engines read
// the right text without running JavaScript.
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

// Fixed pages. Keep these values the same as the document.title and meta
// description set in the matching page component under src/pages/.
const staticPages = [
  {
    path: '/about-us/',
    title: 'About Venky Ambulance Services | Nellore, Andhra Pradesh',
    description:
      'Learn about Venky Ambulance Services in Nellore. Contact us for ambulance and freezer box service enquiries across Nellore and Andhra Pradesh.',
  },
  {
    path: '/ambulance-services/',
    title: 'Ambulance Services in Nellore | Venky Ambulance Services',
    description:
      'Explore ambulance and freezer box services from Venky Ambulance Services in Nellore. Contact us for booking assistance across Andhra Pradesh. Call 6304935877.',
  },
  {
    path: '/ambulance-service-locations/',
    title: 'Ambulance Service Locations from Nellore | Venky Ambulance',
    description:
      'Explore ambulance booking enquiry locations from Nellore to Tirupati, Vijayawada, Guntur, Visakhapatnam, Kurnool, Kadapa, Ongole, Chittoor, Rajahmundry and Hyderabad. Call 6304935877.',
  },
  {
    path: '/ambulance-service-andhra-pradesh/',
    title: 'Ambulance Service in Andhra Pradesh | Venky Ambulance',
    description:
      'Looking for ambulance services in Andhra Pradesh? Contact Venky Ambulance Services in Nellore for 24/7 ambulance and freezer box booking enquiries. Call 6304935877.',
  },
  {
    path: '/contact-us/',
    title: 'Contact Venky Ambulance Services Nellore | Call 6304935877',
    description:
      'Contact Venky Ambulance Services for 24/7 ambulance and freezer box booking enquiries in Nellore and Andhra Pradesh. Call 6304935877.',
  },
  {
    path: '/omni-ambulance-service-nellore/',
    title: 'Omni Ambulance Service in Nellore | Venky Ambulance',
    description:
      'Looking for Omni Ambulance Service in Nellore? Contact Venky Ambulance Services for 24/7 ambulance booking assistance across Andhra Pradesh. Call 6304935877.',
  },
  {
    path: '/eeco-ambulance-service-nellore/',
    title: 'Eeco Ambulance Service in Nellore | Venky Ambulance',
    description:
      'Looking for Eeco Ambulance Service in Nellore? Contact Venky Ambulance Services for booking assistance across Nellore and Andhra Pradesh. Call 6304935877.',
  },
  {
    path: '/force-tempo-ambulance-service-nellore/',
    title: 'Force Tempo Ambulance Service in Nellore | Venky Ambulance',
    description:
      'Need a Force Tempo Ambulance in Nellore? Contact Venky Ambulance Services for 24/7 booking assistance across Nellore and Andhra Pradesh. Call 6304935877.',
  },
  {
    path: '/freezer-box-ambulance-service-nellore/',
    title: 'Freezer Box Ambulance Service in Nellore | Venky Ambulance',
    description:
      'Looking for Freezer Box Ambulance Service in Nellore? Contact Venky Ambulance Services for booking assistance across Nellore and Andhra Pradesh. Call 6304935877.',
  },
  {
    path: '/freezer-box-services-nellore/',
    title: 'Freezer Box Services in Nellore | Venky Ambulance',
    description:
      'Looking for Freezer Box Services in Nellore? Contact Venky Ambulance Services for booking assistance and service enquiries across Nellore and Andhra Pradesh. Call 6304935877.',
  },
  {
    path: '/gallery/',
    title: 'Ambulance Photos Gallery | Venky Ambulance Services Nellore',
    description:
      'Photo gallery of Omni, Eeco and Force Tempo ambulances of Venky Ambulance Services in Nellore. See the vehicles and interior stretcher arrangements. Call 6304935877.',
  },
];

// City pages: seoTitle and metaDescription live in src/data/cities.ts.
const citiesSource = fs.readFileSync(path.join(root, 'src', 'data', 'cities.ts'), 'utf8');
const cityPattern =
  /slug:\s*'([^']+)',[\s\S]*?seoTitle:\s*'([^']+)',\s*metaDescription:\s*'([^']+)'/g;
const cityPages = [...citiesSource.matchAll(cityPattern)].map((m) => ({
  path: `/ambulance-service-in-${m[1]}/`,
  title: m[2],
  description: m[3],
}));

// Intercity route pages: seoTitle and metaDescription live in src/data/intercityRoutes.ts.
const routesSource = fs.readFileSync(
  path.join(root, 'src', 'data', 'intercityRoutes.ts'),
  'utf8'
);
const routePattern =
  /urlSlug:\s*'([^']+)',\s*seoTitle:\s*'([^']+)',\s*metaDescription:\s*'([^']+)'/g;
const routePages = [...routesSource.matchAll(routePattern)].map((m) => ({
  path: `/${m[1]}/`,
  title: m[2],
  description: m[3],
}));

// "Near me" landing pages: slug, image, seoTitle and metaDescription live in src/data/nearMePages.ts.
const nearMeSource = fs.readFileSync(
  path.join(root, 'src', 'data', 'nearMePages.ts'),
  'utf8'
);
const nearMePattern =
  /slug:\s*'([^']+)',\s*image:\s*'([^']+)',\s*seoTitle:\s*'([^']+)',\s*metaDescription:\s*'([^']+)'/g;
const nearMePages = [...nearMeSource.matchAll(nearMePattern)].map((m) => ({
  path: `/${m[1]}/`,
  image: m[2],
  title: m[3],
  description: m[4],
}));

if (cityPages.length !== 10) {
  console.error(`prerender: expected 10 city pages, found ${cityPages.length} in cities.ts`);
  process.exit(1);
}
if (routePages.length !== 20) {
  console.error(`prerender: expected 20 route pages, found ${routePages.length} in intercityRoutes.ts`);
  process.exit(1);
}
if (nearMePages.length !== 11) {
  console.error(
    `prerender: expected 11 near me pages, found ${nearMePages.length} in nearMePages.ts`
  );
  process.exit(1);
}

const blogPages = [
  {
    path: '/blog/',
    title: blogs.list.metaTitle,
    description: blogs.list.metaDescription,
  },
  ...blogs.posts.map((post) => ({
    path: `/blog/${post.slug}/`,
    title: post.metaTitle,
    description: post.metaDescription,
    image: post.image,
  })),
];

const pageMetas = [...staticPages, ...cityPages, ...routePages, ...nearMePages, ...blogPages];

// Fail the build if two pages would share a path, a title or a description.
const seenPaths = new Set(['/']);
const seenTitles = new Set();
const seenDescriptions = new Set();
for (const meta of pageMetas) {
  if (seenPaths.has(meta.path)) {
    console.error(`prerender: duplicate path ${meta.path}`);
    process.exit(1);
  }
  if (seenTitles.has(meta.title)) {
    console.error(`prerender: duplicate title "${meta.title}" at ${meta.path}`);
    process.exit(1);
  }
  if (seenDescriptions.has(meta.description)) {
    console.error(`prerender: duplicate description at ${meta.path}`);
    process.exit(1);
  }
  seenPaths.add(meta.path);
  seenTitles.add(meta.title);
  seenDescriptions.add(meta.description);
}

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// Replace the home title and description with this page's values.
// Also set og:title, og:description, og:url and a canonical link.
function renderPage({ title, description, pathname, image }) {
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
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${SITE_URL}${pathname}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${SITE_URL}${pathname}" />`
  );

  if (image) {
    html = html.replace(
      /<\/head>/,
      `    <meta property="og:image" content="${SITE_URL}${image}" />\n  </head>`
    );
  }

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
}

for (const meta of pageMetas) {
  writePage(meta.path, meta);
}

// Every URL in the sitemap must now have its own HTML file (home is index.html).
const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
const sitemapPaths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
  new URL(m[1]).pathname
);
const missing = sitemapPaths.filter((pathname) => {
  const file =
    pathname === '/'
      ? indexFile
      : path.join(dist, pathname.replace(/^\/|\/$/g, ''), 'index.html');
  return !fs.existsSync(file);
});
if (missing.length > 0) {
  console.error(`prerender: no HTML file for sitemap URLs: ${missing.join(', ')}`);
  process.exit(1);
}

console.log(
  `prerender: wrote ${pageMetas.length} pages ` +
    `(${staticPages.length} fixed, ${cityPages.length} cities, ${routePages.length} routes, ` +
    `${nearMePages.length} near me, ${blogPages.length} blog); ` +
    `all ${sitemapPaths.length} sitemap URLs have an HTML file`
);
