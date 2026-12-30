import { useEffect } from "react";

const SITE_ORIGIN = "https://remiminderai.com";
const DEFAULT_IMAGE = `${SITE_ORIGIN}/RemiMinder_logo_512.png`;

function upsertMeta(attr, key, content) {
  const selector = `meta[${attr}="${key}"]`;
  let el = document.head.querySelector(selector);
  const created = !el;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  const previous = el.getAttribute("content");
  el.setAttribute("content", content);
  return { el, created, previous };
}

function upsertCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  const created = !el;
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  const previous = el.getAttribute("href");
  el.setAttribute("href", href);
  return { el, created, previous };
}

function replaceJsonLd(blocks) {
  document.head
    .querySelectorAll('script[data-seo-jsonld="true"]')
    .forEach((node) => node.remove());

  (blocks || []).forEach((block, index) => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-seo-jsonld", "true");
    script.setAttribute("data-seo-jsonld-index", String(index));
    script.text = JSON.stringify(block);
    document.head.appendChild(script);
  });
}

export function absoluteUrl(path) {
  if (!path || path === "/") return `${SITE_ORIGIN}/`;
  return `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Sets document title, description, Open Graph, Twitter, robots, canonical,
 * and JSON-LD for a route. Restores the previous values on unmount.
 */
export function usePageMeta({
  title,
  description,
  path,
  type = "website",
  image,
  robots = "index,follow",
  jsonLd = [],
}) {
  const url = absoluteUrl(path);
  const imageUrl = image ? absoluteUrl(image) : DEFAULT_IMAGE;
  const jsonLdKey = JSON.stringify(jsonLd || []);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    const records = [
      upsertMeta("name", "description", description),
      upsertMeta("name", "robots", robots),
      upsertMeta("property", "og:title", title),
      upsertMeta("property", "og:description", description),
      upsertMeta("property", "og:type", type),
      upsertMeta("property", "og:url", url),
      upsertMeta("property", "og:image", imageUrl),
      upsertMeta("name", "twitter:card", "summary_large_image"),
      upsertMeta("name", "twitter:title", title),
      upsertMeta("name", "twitter:description", description),
      upsertMeta("name", "twitter:image", imageUrl),
    ];
    const canonical = upsertCanonical(url);
    replaceJsonLd(JSON.parse(jsonLdKey));

    return () => {
      document.title = previousTitle;
      const restore = (record, attr) => {
        if (!record) return;
        if (record.created) {
          record.el.remove();
          return;
        }
        if (record.previous == null) {
          record.el.removeAttribute(attr);
        } else {
          record.el.setAttribute(attr, record.previous);
        }
      };
      records.forEach((record) => restore(record, "content"));
      restore(canonical, "href");
    };
  }, [title, description, url, type, imageUrl, robots, jsonLdKey]);
}

export { SITE_ORIGIN };
