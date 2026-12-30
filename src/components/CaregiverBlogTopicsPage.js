import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MarketingHeader from "./MarketingHeader";
import SiteFooter from "./SiteFooter";
import landingStyles from "./LandingPage.module.css";
import pricingStyles from "./PricingPage.module.css";
import styles from "./BlogPages.module.css";
import topicStyles from "./CaregiverBlogTopics.module.css";
import ShareButton from "./ShareButton";
import CaregiverBlogTopics from "./CaregiverBlogTopics";
import { formatPostDate, getPostBySlug } from "../blog/posts";
import { absoluteUrl } from "../utils/pageMeta";
import { getPublicPage, usePublicPageMeta } from "../seo/usePublicPageMeta";
import { pageJsonLd } from "../seo/jsonLd";
import { ANDROID_URL, IOS_URL, trackDownloadClick } from "../constants/site";

const SLUG = "caregiver-blog-topics";

function StoreBadges() {
  return (
    <div className={styles.ctaBadges}>
      <a
        href={IOS_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={trackDownloadClick}
      >
        <img
          src="/images/app-store-badge.svg"
          alt="Download on the App Store"
          height={48}
        />
      </a>
      <a
        href={ANDROID_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={trackDownloadClick}
      >
        <img
          src="/images/google-play-badge.png"
          alt="Get it on Google Play"
          height={48}
        />
      </a>
    </div>
  );
}

export default function CaregiverBlogTopicsPage() {
  const post = getPostBySlug(SLUG);
  const page = post ? getPublicPage(post.path) : null;
  const [scrolled, setScrolled] = useState(false);

  usePublicPageMeta(post ? post.path : `/blog/${SLUG}`, {
    title: page?.title || (post ? `${post.title} | RemiMinderAI` : "Article not found | RemiMinderAI"),
    description: page?.description || (post
      ? post.description
      : "This article is not available on RemiMinderAI."),
    type: "article",
    robots: "noindex,nofollow",
    jsonLd: post ? pageJsonLd("article", post) : pageJsonLd("page"),
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`${landingStyles.container} ${styles.page}`}>
      <MarketingHeader
        scrolled={scrolled}
        headerExtraClass={pricingStyles.pricingHeader}
      />

      <main className={styles.main}>
        <article className={`${styles.article} ${topicStyles.shell}`}>
          {post ? (
            <>
              <p className={styles.backRow}>
                <Link to="/blog" className={styles.backLink}>
                  ← All articles
                </Link>
              </p>
              <div className={styles.bylineRow}>
                <p className={styles.articleMeta}>
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  <span aria-hidden="true"> · </span>
                  <span>{post.readMinutes} min read</span>
                </p>
                <ShareButton
                  title={post.title}
                  text={post.description}
                  url={absoluteUrl(post.path)}
                />
              </div>
              <CaregiverBlogTopics />
              <aside className={styles.cta} aria-label="Explore RemiMinderAI">
                <h2 className={styles.ctaTitle}>
                  <a href="https://remiminderai.com">Explore RemiMinderAI</a>
                </h2>
                <p className={styles.ctaCopy}>
                  Available on the Apple App Store and Google Play.
                </p>
                <StoreBadges />
                <p className={styles.ctaTagline}>
                  Caregiving support should begin when caregiving begins.
                </p>
              </aside>
            </>
          ) : (
            <>
              <h1 className={styles.articleTitle}>Article not found</h1>
              <p className={styles.backRow}>
                <Link to="/blog" className={styles.backLink}>
                  ← All articles
                </Link>
              </p>
            </>
          )}
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
