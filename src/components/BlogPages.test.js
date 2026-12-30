import React from "react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { render, screen, within, fireEvent, act } from "@testing-library/react";
import BlogIndexPage from "./BlogIndexPage";
import BlogArticlePage from "./BlogArticlePage";
import CaregiverBlogTopicsPage from "./CaregiverBlogTopicsPage";
import { CAREGIVER_TOPICS_HTML } from "./CaregiverBlogTopics";
import MarketingHeader from "./MarketingHeader";
import { getPostBySlug } from "../blog/posts";
import { getPublicPage } from "../seo/usePublicPageMeta";
import { absoluteUrl } from "../utils/pageMeta";
import { buildShareTargets } from "./ShareButton";

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/blog" element={<BlogIndexPage />} />
        <Route
          path="/blog/caregiver-blog-topics"
          element={<CaregiverBlogTopicsPage />}
        />
        <Route path="/blog/:slug" element={<BlogArticlePage />} />
      </Routes>
    </MemoryRouter>
  );
}

describe("Blog", () => {
  test("lists articles as cards with title, preview, date, and read time", () => {
    renderAt("/blog");

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /remember what the doctor said/i,
      })
    ).toBeInTheDocument();

    const card = screen.getByRole("link", {
      name: /how to remember what the doctor said after your appointment/i,
    });
    expect(card).toHaveAttribute("href", "/blog/how-to-remember-what-doctor-said");
    expect(
      within(card).getByText(
        /you walked out of the appointment confident you'd remember everything/i
      )
    ).toBeInTheDocument();
    expect(within(card).getByText(/september 18, 2026/i)).toBeInTheDocument();
    expect(within(card).getByText(/min read/i)).toBeInTheDocument();

    expect(
      screen.getByRole("link", {
        name: /how to share medical information with family members who live far away/i,
      })
    ).toHaveAttribute(
      "href",
      "/blog/how-to-share-medical-information-with-family-members-who-live-far-away"
    );
    expect(
      screen.getByRole("link", {
        name: /best apps for managing elderly parents' medical care in 2026/i,
      })
    ).toHaveAttribute(
      "href",
      "/blog/best-apps-managing-elderly-parents-medical-care-2026"
    );

    const postLinks = screen.getAllByRole("link").filter((link) =>
      /^\/blog\/.+/.test(link.getAttribute("href") || "")
    );
    expect(
      screen.queryByRole("link", {
        name: /caregiver blog topics/i,
      })
    ).not.toBeInTheDocument();
    expect(postLinks.map((link) => link.getAttribute("href"))).not.toContain(
      "/blog/caregiver-blog-topics"
    );
    const trustCard = screen.getByRole("link", {
      name: /the missing piece in family caregiving: building trust before technology/i,
    });
    expect(postLinks[0]).toBe(trustCard);
    expect(trustCard).toHaveAttribute(
      "href",
      "/blog/building-trust-before-technology-family-caregiving"
    );
    expect(within(trustCard).getByText(/december 8, 2026/i)).toBeInTheDocument();
    expect(within(trustCard).getByText(/6 min read/i)).toBeInTheDocument();
  });

  test("renders caregiver blog topics with the source copy, filters, and explore section", () => {
    renderAt("/blog/caregiver-blog-topics");
    const post = getPostBySlug("caregiver-blog-topics");

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /don't write another checklist\. write the hour after the visit/i,
      })
    ).toBeInTheDocument();
    expect(screen.queryByText(/your next 10 posts, ranked by gap/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/already published — don't repeat/i)).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /the territory to own/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /what's saturated — and where the opening is/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/december 9, 2026/i)).toBeInTheDocument();
    expect(screen.getByText(/14 min read/i)).toBeInTheDocument();

    const topics = screen.getByTestId("caregiver-topics");
    const expected = document.createElement("div");
    expected.innerHTML = CAREGIVER_TOPICS_HTML;
    expect(topics.textContent.replace(/\s+/g, " ").trim()).toBe(
      expected.textContent.replace(/\s+/g, " ").trim()
    );
    const hrefs = [...CAREGIVER_TOPICS_HTML.matchAll(/href="([^"]+)"/g)].map(
      (match) => match[1]
    );
    expect(
      [...topics.querySelectorAll("a")].map((link) => link.getAttribute("href"))
    ).toEqual(hrefs);

    const topicCard = (name) =>
      screen.getByRole("heading", { name, hidden: true }).closest("article");

    expect(screen.getByRole("button", { name: "All 10" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    expect(topicCard(/the car ride home/i)).not.toHaveClass("hidden");
    expect(topicCard(/the first month in assisted living/i)).not.toHaveClass(
      "hidden"
    );

    fireEvent.click(screen.getByRole("button", { name: "Urgent — publish first" }));
    expect(
      screen.getByRole("button", { name: "Urgent — publish first" })
    ).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "All 10" })).toHaveAttribute(
      "aria-pressed",
      "false"
    );
    expect(topicCard(/the car ride home/i)).not.toHaveClass("hidden");
    expect(topicCard(/the first two weeks after discharge/i)).not.toHaveClass(
      "hidden"
    );
    expect(topicCard(/the portal is empty/i)).toHaveClass("hidden");
    expect(topicCard(/the first month in assisted living/i)).toHaveClass("hidden");

    fireEvent.click(screen.getByRole("button", { name: "Direct bridge only" }));
    expect(topicCard(/the portal is empty/i)).not.toHaveClass("hidden");
    expect(topicCard(/the sibling update/i)).not.toHaveClass("hidden");
    expect(topicCard(/the first two weeks after discharge/i)).toHaveClass("hidden");
    expect(topicCard(/after a parkinson's/i)).toHaveClass("hidden");

    fireEvent.click(screen.getByRole("button", { name: "Evergreen" }));
    expect(topicCard(/the car ride home/i)).toHaveClass("hidden");
    expect(
      topicCard(/what to ask the doctor when you don't yet know/i)
    ).not.toHaveClass("hidden");
    expect(topicCard(/the first month in assisted living/i)).not.toHaveClass(
      "hidden"
    );

    fireEvent.click(screen.getByRole("button", { name: "All 10" }));
    expect(topicCard(/the car ride home/i)).not.toHaveClass("hidden");
    expect(topicCard(/the doctor changed a medication/i)).not.toHaveClass("hidden");
    expect(topicCard(/the lab result just landed/i)).not.toHaveClass("hidden");

    expect(
      screen.getByRole("heading", {
        name: "Don't wait until everything becomes urgent.",
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /shouldn't have to depend on one person's memory/i
      )
    ).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: /publishing order/i })).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /open questions/i })
    ).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /key sources/i })).toBeInTheDocument();

    expect(screen.getByRole("link", { name: /explore remiminderai/i })).toHaveAttribute(
      "href",
      "https://remiminderai.com"
    );
    expect(
      screen.getByText(/available on the apple app store and google play/i)
    ).toBeInTheDocument();
    expect(screen.getByAltText(/download on the app store/i)).toBeInTheDocument();
    expect(screen.getByAltText(/get it on google play/i)).toBeInTheDocument();
    expect(
      screen.getByText(/caregiving support should begin when caregiving begins/i)
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /← all articles/i })).toHaveAttribute(
      "href",
      "/blog"
    );

    const page = getPublicPage(post.path);
    expect(document.title).toBe(page.title);
    expect(document.head.querySelector('meta[name="description"]')).toHaveAttribute(
      "content",
      page.description
    );
    expect(page.description.length).toBeLessThanOrEqual(155);
    expect(document.head.querySelector('meta[property="og:url"]')).toHaveAttribute(
      "content",
      absoluteUrl(post.path)
    );
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      absoluteUrl(post.path)
    );
  });

  test("renders the article with H1, meta, H2 sections, and download CTA", () => {
    renderAt("/blog/how-to-remember-what-doctor-said");

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /how to remember what the doctor said after your appointment/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/september 18, 2026/i)).toBeInTheDocument();
    expect(screen.getByText(/min read/i)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /why we forget so quickly/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: /how RemiMinderAI helps/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /download remiminderai/i })
    ).toBeInTheDocument();
    expect(
      screen.getByAltText(/download on the app store/i)
    ).toBeInTheDocument();
    expect(screen.getByAltText(/get it on google play/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /share this article/i })
    ).toHaveAttribute("aria-expanded", "false");

    const post = getPostBySlug("how-to-remember-what-doctor-said");
    const page = getPublicPage(post.path);
    expect(document.title).toBe(page.title);
    expect(
      document.head.querySelector('meta[name="description"]')
    ).toHaveAttribute("content", page.description);
    expect(page.description.length).toBeLessThanOrEqual(155);
    expect(
      document.head.querySelector('meta[property="og:type"]')
    ).toHaveAttribute("content", "article");
    expect(
      document.head.querySelector('meta[property="og:url"]')
    ).toHaveAttribute(
      "content",
      "https://remiminderai.com/blog/how-to-remember-what-doctor-said"
    );
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://remiminderai.com/blog/how-to-remember-what-doctor-said"
    );
  });

  test("renders the long-distance caregiving article", () => {
    renderAt(
      "/blog/how-to-share-medical-information-with-family-members-who-live-far-away"
    );
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /how to share medical information with family members who live far away/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /why long-distance caregiving can be so difficult/i,
      })
    ).toBeInTheDocument();
    expect(document.title).toMatch(/share medical info with family far away/i);
    expect(
      document.head.querySelector('meta[property="og:type"]')
    ).toHaveAttribute("content", "article");
  });

  test("renders the elderly parent apps article with sections and table", () => {
    renderAt("/blog/best-apps-managing-elderly-parents-medical-care-2026");
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /best apps for managing elderly parents' medical care in 2026/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: /medication reminder apps/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getByText(/if your biggest problem is/i)).toBeInTheDocument();
    expect(document.title).toMatch(/best apps for elderly parents/i);
  });

  test("renders the trust-before-technology article with carousel and share metadata", () => {
    renderAt("/blog/building-trust-before-technology-family-caregiving");
    const post = getPostBySlug("building-trust-before-technology-family-caregiving");
    const canonical = absoluteUrl(post.path);

    expect(
      screen.getByRole("heading", { level: 1, name: post.title })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/paramita \(tina\) malakar, founder, remiminderai/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/december 8, 2026/i)).toBeInTheDocument();
    expect(screen.getByText("Caregiving")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /a working product doesn't automatically mean adoption/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /prefer the short version/i })
    ).toBeInTheDocument();
    expect(screen.getByText("1 / 9")).toBeInTheDocument();
    expect(
      screen.getByAltText(
        "The missing piece in family caregiving isn't technology. It's trust."
      )
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /next slide/i }));
    expect(screen.getByText("2 / 9")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /download the carousel \(pdf\)/i })).toHaveAttribute(
      "href",
      "/images/blog/building-trust-carousel.pdf"
    );
    expect(screen.getByRole("link", { name: /explore remiminderai/i })).toHaveAttribute(
      "href",
      "https://remiminderai.com"
    );
    expect(
      screen.getByText(/available on the apple app store and google play/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/caregiving support should begin when caregiving begins/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/nearly two decades of personal caregiving/i)).toBeInTheDocument();
    const page = getPublicPage(post.path);
    expect(document.title).toBe(page.title);
    expect(document.head.querySelector('meta[name="description"]')).toHaveAttribute(
      "content",
      page.description
    );
    expect(document.head.querySelector('meta[property="og:url"]')).toHaveAttribute(
      "content",
      canonical
    );
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      canonical
    );
    expect(document.head.querySelector('meta[property="og:image"]')).toHaveAttribute(
      "content",
      absoluteUrl(post.image)
    );
    expect(document.head.querySelector('meta[name="twitter:image"]')).toHaveAttribute(
      "content",
      absoluteUrl(post.image)
    );
  });

  test("share button copies the canonical url and lists social targets", async () => {
    const writeText = jest.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    renderAt("/blog/how-to-remember-what-doctor-said");
    const post = getPostBySlug("how-to-remember-what-doctor-said");
    const url = absoluteUrl(post.path);

    fireEvent.click(screen.getByRole("button", { name: /share this article/i }));
    const menu = screen.getByRole("menu");
    expect(screen.getByRole("button", { name: /share this article/i })).toHaveAttribute(
      "aria-expanded",
      "true"
    );
    buildShareTargets(post.title, url).forEach((target) => {
      const item = within(menu).getByRole("menuitem", { name: target.label });
      expect(item).toHaveAttribute("href", target.href);
      expect(target.href).not.toMatch(/utm_|fbclid|ref=/);
      expect(decodeURIComponent(target.href)).toContain(url);
    });

    await act(async () => {
      fireEvent.click(within(menu).getByRole("menuitem", { name: /copy link/i }));
    });
    expect(writeText).toHaveBeenCalledWith(url);
    expect(within(menu).getByRole("menuitem", { name: /link copied/i })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  test("share button uses the system share sheet when it is available", async () => {
    const share = jest.fn().mockResolvedValue(undefined);
    const descriptor = Object.getOwnPropertyDescriptor(navigator, "share");
    Object.defineProperty(navigator, "share", {
      configurable: true,
      writable: true,
      value: share,
    });
    try {
      renderAt("/blog/best-apps-managing-elderly-parents-medical-care-2026");
      const post = getPostBySlug("best-apps-managing-elderly-parents-medical-care-2026");
      await act(async () => {
        fireEvent.click(screen.getByRole("button", { name: /share this article/i }));
      });
      expect(share).toHaveBeenCalledWith({
        title: post.title,
        text: post.description,
        url: absoluteUrl(post.path),
      });
      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    } finally {
      if (descriptor) Object.defineProperty(navigator, "share", descriptor);
      else delete navigator.share;
    }
  });

  test("unknown slug shows a not-found state", () => {
    renderAt("/blog/does-not-exist");
    expect(
      screen.getByRole("heading", { name: /article not found/i })
    ).toBeInTheDocument();
  });

  test("puts Blog in the site nav between Your Start Guide and About", () => {
    render(
      <MemoryRouter>
        <MarketingHeader scrolled={false} />
      </MemoryRouter>
    );

    const nav = screen.getByRole("navigation", { name: /main/i });
    const links = within(nav)
      .getAllByRole("link")
      .map((el) => el.textContent);

    const startGuide = links.indexOf("Your Start Guide");
    const blog = links.indexOf("Blog");
    const about = links.indexOf("About");
    expect(startGuide).toBeGreaterThanOrEqual(0);
    expect(blog).toBe(startGuide + 1);
    expect(about).toBeGreaterThan(blog);
    expect(links).not.toContain("Use Cases");
  });
});
