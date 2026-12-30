import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import MarketingHeader from "./MarketingHeader";
import SiteFooter from "./SiteFooter";
import landingStyles from "./LandingPage.module.css";
import pricingStyles from "./PricingPage.module.css";
import styles from "./BlogPages.module.css";
import { getPostBySlug, formatPostDate } from "../blog/posts";
import { markdownToReact } from "../blog/markdown";
import { absoluteUrl } from "../utils/pageMeta";
import { getPublicPage, usePublicPageMeta } from "../seo/usePublicPageMeta";
import { pageJsonLd } from "../seo/jsonLd";
import { ANDROID_URL, IOS_URL, trackDownloadClick } from "../constants/site";
import ShareButton from "./ShareButton";
import SlideCarousel from "./SlideCarousel";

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

function ArticleDownloadCta({ post }) {
  const custom = post?.closingCta;
  return (
    <aside
      className={styles.cta}
      aria-label={custom ? custom.title : "Download RemiMinderAI"}
    >
      <h2 className={styles.ctaTitle}>
        {custom ? (
          <a href={custom.href}>{custom.title}</a>
        ) : (
          "Download RemiMinderAI"
        )}
      </h2>
      <p className={styles.ctaCopy}>
        {custom
          ? custom.copy
          : "Record the visit, get an AI summary, and share the care plan with family. Free 14-day trial."}
      </p>
      <StoreBadges />
      {custom?.tagline ? (
        <p className={styles.ctaTagline}>{custom.tagline}</p>
      ) : null}
    </aside>
  );
}

export default function BlogArticlePage() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);
  const page = post ? getPublicPage(post.path) : null;
  const [scrolled, setScrolled] = useState(false);

  usePublicPageMeta(post ? post.path : `/blog/${slug || ""}`, {
    title: page?.title || (post ? `${post.title} | RemiMinderAI` : "Article not found | RemiMinderAI"),
    description: page?.description || (post
      ? post.description
      : "This article is not available on RemiMinderAI."),
    type: post ? "article" : "website",
    image: post?.image,
    robots: post ? "index,follow" : "noindex,follow",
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
        {post ? (
          <article className={styles.article}>
            <p className={styles.backRow}>
              <Link to="/blog" className={styles.backLink}>
                ← All articles
              </Link>
            </p>
            <h1 className={styles.articleTitle}>{post.title}</h1>
            {post.tags?.length ? (
              <ul className={styles.tagList}>
                {post.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            ) : null}
            <div className={styles.bylineRow}>
              <p className={styles.articleMeta}>
                {post.author ? (
                  <>
                    <span className={styles.bylineAuthor}>{post.author}</span>
                    <span aria-hidden="true"> · </span>
                  </>
                ) : null}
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
            <div className={styles.articleBody}>
              {markdownToReact(post.markdown, { leadClassName: styles.lead })}
            </div>
            {post.slides?.length ? (
              <section
                className={styles.shortVersion}
                aria-labelledby="short-version-heading"
              >
                <h2 id="short-version-heading">Prefer the short version?</h2>
                <p>Swipe through the 9-slide summary of this article.</p>
                <SlideCarousel slides={post.slides} />
                {post.carouselPdf ? (
                  <p className={styles.carouselDownload}>
                    <a href={post.carouselPdf}>Download the carousel (PDF)</a>
                  </p>
                ) : null}
              </section>
            ) : null}
            <ArticleDownloadCta post={post} />
            {post.authorBio ? (
              <aside className={styles.authorBio}>
                <p>{post.authorBio}</p>
              </aside>
            ) : null}
          </article>
        ) : (
          <div className={styles.article}>
            <h1 className={styles.articleTitle}>Article not found</h1>
            <p className={styles.articleMeta}>
              That post is not in the RemiMinderAI blog.
            </p>
            <p className={styles.backRow}>
              <Link to="/blog" className={styles.backLink}>
                ← All articles
              </Link>
            </p>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
