import { expect, test } from "@playwright/test";

const fields = ["astrophysics-and-cosmology", "earth-sciences", "particle-physics", "remote-sensing", "satellite-technology", "space-physics"];
for (const field of fields) {
  test(field + " has matching image sources and licences", async ({ page }) => {
    const versions = [];
    for (const locale of ["vi", "en"]) {
      await page.setViewportSize({ width: 360, height: 800 });
      await page.goto("/" + locale + "/fields/" + field + ".html");
      const captions = page.locator(".field-hero-banner__credit, .field-inline-figure__credit");
      await expect(captions).toHaveCount(8);
      const sources = await captions.evaluateAll(nodes => nodes.map(n => ({
        image: n.closest("figure").querySelector("img").getAttribute("src"),
        urls: Array.from(n.querySelectorAll("a"), a => a.href),
        cc: /CC BY|CC0/.test(n.innerText),
        licence: n.querySelector("a[rel=license]")?.href
      })));
      for (const credit of sources) {
        expect(credit.urls[0]).toMatch(/^https:\/\//);
        if (credit.cc) expect(credit.licence).toMatch(/^https:\/\/creativecommons.org\//);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
      versions.push(sources);
    }
    expect(versions[1]).toEqual(versions[0]);
  });
}
for (const locale of ["vi", "en"]) {
  test(locale + " localises the shared menu, credits and software sidebar", async ({page}) => {
    const vi = locale === "vi";
    await page.goto("/" + locale + "/index.html");
    await expect(page.locator(".lang-trigger")).toHaveAccessibleName(new RegExp(locale.toUpperCase()));
    await expect(page.locator(".site-footer")).toContainText(vi ? "Cơ hội thực tập" : "Internships");
    await page.locator(".heo-credit a").click();
    await expect(page.locator("#image-credits")).toHaveText(vi ? "Nguồn hình ảnh" : "Image credits");
    await page.goto("/" + locale + "/resources/software-general.html");
    await expect(page.locator(".resource-sidebar")).toContainText(vi ? "Hướng dẫn phần mềm" : "Software Guides");
  });
}
