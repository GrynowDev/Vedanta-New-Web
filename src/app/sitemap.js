import fs from "node:fs";
import path from "node:path";
import { BLOGS } from "@/data";

const APP_DIR = path.join(process.cwd(), "src/app");
const PAGE_FILES = ["page.js", "page.jsx", "page.tsx"];

// Routes that exist as page.js files but should never be indexed:
// legacy redirects, confirmation screens, etc. Add a route here if a
// future page genuinely shouldn't appear in the sitemap.
const EXCLUDED_ROUTES = new Set([
  "/villas", // legacy URL, permanently redirected to /luxury-villas-in-kufri
  "/thank-you", // noindex confirmation page
]);

function hasPageFile(dir) {
  return PAGE_FILES.some((file) => fs.existsSync(path.join(dir, file)));
}

/** Walks src/app and returns every static route backed by a page file. */
function discoverRoutes(dir, routePath = "") {
  let routes = hasPageFile(dir) ? [routePath] : [];

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    // Skip dynamic segments (handled separately, e.g. blog posts from BLOGS)
    // and route groups (organizational only, not part of the URL).
    if (entry.name.startsWith("[") || entry.name.startsWith("(")) continue;

    routes = routes.concat(
      discoverRoutes(path.join(dir, entry.name), `${routePath}/${entry.name}`),
    );
  }

  return routes;
}

function lastModifiedFor(route) {
  const dir = path.join(APP_DIR, ...route.split("/").filter(Boolean));
  for (const file of PAGE_FILES) {
    const filePath = path.join(dir, file);
    if (fs.existsSync(filePath)) return fs.statSync(filePath).mtime;
  }
  return new Date();
}

export default function sitemap() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  const routes = discoverRoutes(APP_DIR).filter(
    (route) => !EXCLUDED_ROUTES.has(route),
  );

  const staticEntries = routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: lastModifiedFor(route),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const blogEntries = BLOGS.map((post) => ({
    url: `${siteUrl}/blogs/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...blogEntries];
}
