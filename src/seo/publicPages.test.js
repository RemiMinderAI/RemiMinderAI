import publicPages from "./publicPages.json";

const HOME_TITLE = "RemiMinderAI: Doctor Visit Summaries for Families";
const HOME_DESCRIPTION =
  "For the week caregiving starts. Record a parent's doctor visit, get an AI summary, organize medications and next steps, and share care information with family.";

describe("public page metadata", () => {
  const pages = publicPages.pages;

  test("gives every public route a unique title and description", () => {
    const titles = pages.map((page) => page.title);
    const descriptions = pages.map((page) => page.description);

    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
    pages.forEach((page) => {
      expect(page.title.trim()).not.toBe("");
      expect(page.description.trim()).not.toBe("");
    });
  });

  test("keeps the approved homepage title and description", () => {
    const home = pages.find((page) => page.path === "/");
    expect(home.title).toBe(HOME_TITLE);
    expect(home.description).toBe(HOME_DESCRIPTION);
  });

  test("keeps titles and descriptions within the target length ranges", () => {
    pages.forEach((page) => {
      expect(page.title.length).toBeLessThanOrEqual(60);
      if (page.path === "/") {
        expect(page.description).toBe(HOME_DESCRIPTION);
        return;
      }
      expect(page.description.length).toBeGreaterThanOrEqual(120);
      expect(page.description.length).toBeLessThanOrEqual(155);
    });
  });
});
