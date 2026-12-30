import { ANDROID_URL, CONTACT_EMAIL, IOS_URL } from "../constants/site";
import { absoluteUrl, SITE_ORIGIN } from "../utils/pageMeta";

const LOGO_URL = `${SITE_ORIGIN}/RemiMinder_logo_512.png`;

export const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "RemiMinderAI",
  legalName: "REMIMINDERAI LLC",
  url: `${SITE_ORIGIN}/`,
  logo: LOGO_URL,
  email: CONTACT_EMAIL,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hollister",
    addressRegion: "CA",
    addressCountry: "US",
  },
  sameAs: [
    "https://www.linkedin.com/company/remiminderai/",
    "https://www.instagram.com/team_remiminderai/",
    "https://www.facebook.com/profile.php?id=61596725067940",
    "https://www.tiktok.com/@remiminderai",
    "https://x.com/ai_minder56313",
  ],
};

export const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "RemiMinderAI",
  url: `${SITE_ORIGIN}/`,
  publisher: {
    "@type": "Organization",
    name: "RemiMinderAI",
    url: `${SITE_ORIGIN}/`,
  },
};

export const SOFTWARE_APPLICATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "RemiMinderAI",
  applicationCategory: "HealthApplication",
  operatingSystem: "iOS, Android",
  description:
    "RemiMinderAI is a caregiver-first family care organization tool that records doctor visits with consent, generates AI visit summaries, scans prescriptions and documents, sets RemiVox reminders, and shares care information with family. Built for caregivers and older adults.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    description: "14-day free trial for new subscribers.",
  },
  url: `${SITE_ORIGIN}/`,
  downloadUrl: [IOS_URL, ANDROID_URL],
  installUrl: [IOS_URL, ANDROID_URL],
  image: LOGO_URL,
  publisher: {
    "@type": "Organization",
    name: "RemiMinderAI",
    url: `${SITE_ORIGIN}/`,
  },
};

export function articleJsonLd(post) {
  if (!post) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: absoluteUrl(post.path),
    url: absoluteUrl(post.path),
    publisher: {
      "@type": "Organization",
      name: "RemiMinderAI",
      logo: {
        "@type": "ImageObject",
        url: LOGO_URL,
      },
    },
  };
  if (post.author) {
    data.author = {
      "@type": "Person",
      name: post.author,
    };
  }
  if (post.image) {
    data.image = absoluteUrl(post.image);
  }
  return data;
}

export function pageJsonLd(schema, post) {
  const blocks = [ORGANIZATION_JSON_LD, WEBSITE_JSON_LD];
  if (schema === "home") {
    blocks.push(SOFTWARE_APPLICATION_JSON_LD);
  }
  if (schema === "article") {
    const article = articleJsonLd(post);
    if (article) blocks.push(article);
  }
  return blocks;
}
