const fs = require("fs");
const path = require("path");
const http = require("http");
const puppeteer = require("puppeteer");

const ROOT = path.join(__dirname, "..");
const BUILD = path.join(ROOT, "build");
const PUBLIC_PAGES = JSON.parse(
  fs.readFileSync(path.join(ROOT, "src/seo/publicPages.json"), "utf8")
);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".pdf": "application/pdf",
  ".map": "application/json; charset=utf-8",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

function contentType(filePath) {
  return MIME[path.extname(filePath).toLowerCase()] || "application/octet-stream";
}

function safeJoin(root, requestPath) {
  const decoded = decodeURIComponent(requestPath.split("?")[0]);
  const resolved = path.normalize(path.join(root, decoded));
  if (!resolved.startsWith(root)) return null;
  return resolved;
}

function startServer() {
  const server = http.createServer((req, res) => {
    const urlPath = req.url.split("?")[0];
    const candidates = [];
    const direct = safeJoin(BUILD, urlPath);
    if (direct) {
      candidates.push(direct);
      candidates.push(path.join(direct, "index.html"));
    }
    // Do not map extensionless routes onto leftover .html files. Those files
    // can hide the React app shell during prerender and on static hosts.

    for (const candidate of candidates) {
      if (candidate && fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        res.writeHead(200, { "Content-Type": contentType(candidate) });
        fs.createReadStream(candidate).pipe(res);
        return;
      }
    }

    const fallback = path.join(BUILD, "index.html");
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    fs.createReadStream(fallback).pipe(res);
  });

  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      resolve({ server, port: server.address().port });
    });
  });
}

function outputPathFor(routePath) {
  if (routePath === "/") return path.join(BUILD, "index.html");
  return path.join(BUILD, routePath.replace(/^\//, ""), "index.html");
}

function writeSitemap() {
  const urls = PUBLIC_PAGES.pages
    .filter((page) => page.index)
    .map((page) => {
      const loc =
        page.path === "/"
          ? `${PUBLIC_PAGES.origin}/`
          : `${PUBLIC_PAGES.origin}${page.path}`;
      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  fs.writeFileSync(path.join(BUILD, "sitemap.xml"), xml);
  fs.writeFileSync(path.join(ROOT, "public/sitemap.xml"), xml);
}

function chromeExecutable() {
  const candidates = [
    process.env.PUPPETEER_EXECUTABLE_PATH,
    process.env.CHROME_PATH,
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/local/bin/google-chrome",
  ].filter(Boolean);
  return candidates.find((candidate) => fs.existsSync(candidate));
}

async function waitForPage(page, routePath) {
  try {
    await page.waitForSelector("#root", { timeout: 30000 });
  } catch (error) {
    const title = await page.title();
    throw new Error(
      `Prerender could not find #root on ${page.url()} (title: ${title}). ${error.message}`
    );
  }
  await page.waitForFunction(
    () => document.querySelector("#root") && document.querySelector("#root").innerText.trim().length > 40,
    { timeout: 30000 }
  );

  if (routePath === "/privacy") {
    await page.waitForFunction(
      () => !document.body.innerText.includes("Loading privacy policy"),
      { timeout: 30000 }
    );
  }
  if (routePath === "/terms") {
    await page.waitForFunction(
      () =>
        !document.body.innerText.includes("Loading terms") &&
        document.body.innerText.includes("Terms of Service"),
      { timeout: 30000 }
    );
  }
}

async function prerender() {
  if (!fs.existsSync(path.join(BUILD, "index.html"))) {
    throw new Error("build/index.html is missing. Run react-scripts build first.");
  }

  const shellHtml = fs.readFileSync(path.join(BUILD, "index.html"), "utf8");
  const noindexShell = shellHtml
    .replace(
      /<meta name="robots" content="[^"]*"\s*\/?>/i,
      '<meta name="robots" content="noindex,nofollow" />'
    )
    .replace(
      "<head>",
      shellHtml.includes('name="robots"')
        ? "<head>"
        : '<head><meta name="robots" content="noindex,nofollow" />'
    );
  if (!noindexShell.includes('content="noindex,nofollow"')) {
    throw new Error("Failed to mark app-shell.html as noindex");
  }
  fs.writeFileSync(path.join(BUILD, "app-shell.html"), noindexShell);

  const { server, port } = await startServer();
  const executablePath = chromeExecutable();
  const browser = await puppeteer.launch({
    headless: true,
    executablePath,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });

    const routes = [
      ...PUBLIC_PAGES.pages.filter((route) => route.path !== "/"),
      ...PUBLIC_PAGES.pages.filter((route) => route.path === "/"),
    ];

    for (const route of routes) {
      const url = `http://127.0.0.1:${port}${route.path}`;
      await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
      await waitForPage(page, route.path);

      const title = await page.title();
      if (title !== route.title) {
        throw new Error(
          `Prerender title mismatch for ${route.path}: expected "${route.title}", got "${title}"`
        );
      }

      const html = await page.content();
      if (!html.includes("<h1") && !html.includes("<h1 ")) {
        throw new Error(`Prerendered ${route.path} is missing an h1`);
      }

      const outFile = outputPathFor(route.path);
      fs.mkdirSync(path.dirname(outFile), { recursive: true });
      fs.writeFileSync(outFile, html);
      console.log(`Prerendered ${route.path} -> ${path.relative(ROOT, outFile)}`);
    }
  } finally {
    await browser.close();
    server.close();
  }

  writeSitemap();
}

prerender().catch((error) => {
  console.error(error);
  process.exit(1);
});
