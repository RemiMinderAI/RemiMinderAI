import publicPages from "./publicPages.json";
import { pageJsonLd } from "./jsonLd";
import { usePageMeta } from "../utils/pageMeta";

export function getPublicPage(path) {
  return publicPages.pages.find((page) => page.path === path) || null;
}

export function usePublicPageMeta(path, extras = {}) {
  const page = getPublicPage(path);
  usePageMeta({
    title: extras.title || page?.title || "RemiMinderAI",
    description: extras.description || page?.description || "",
    path,
    type: extras.type || (page?.schema === "article" ? "article" : "website"),
    image: extras.image || page?.image,
    robots: extras.robots || (page?.index === false ? "noindex,nofollow" : "index,follow"),
    jsonLd: extras.jsonLd || pageJsonLd(page?.schema, extras.post),
  });
}
