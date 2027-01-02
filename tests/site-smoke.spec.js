import { expect, test } from "@playwright/test";

const pages = [
  { path: "/vi/index.html", title: /\| (HEO|Tài liệu tự học|Hub for Exploration Opportunities)$/, checks: [[".home-circle-item", 6]] },
  { path: "/en/index.html", title: /\| (HEO|Tài liệu tự học|Hub for Exploration Opportunities)$/, checks: [[".home-circle-item", 6]] },
  { path: "/vi/about.html", title: /\| (HEO|Tài liệu tự học|Hub for Exploration Opportunities)$/ },
  { path: "/vi/disclaimer.html", title: /\| (HEO|Tài liệu tự học|Hub for Exploration Opportunities)$/ },
  { path: "/vi/heosphere.html", title: /\| (HEO|Tài liệu tự học|Hub for Exploration Opportunities)$/, checks: [[".about-copy__section", 4], [".about-copy a[href*='atlas/index.html']", 7]] },
  { path: "/en/heosphere.html", title: /\| (HEO|Tài liệu tự học|Hub for Exploration Opportunities)$/, checks: [[".about-copy__section", 4], [".about-copy a[href*='atlas/index.html']", 7]] },
  {
    path: "/vi/fields/astrophysics-and-cosmology.html",
    title: /\| (HEO|Tài liệu tự học|Hub for Exploration Opportunities)$/,
    checks: [[".resource-sidebar", 1], ["#research-sidebar .resource-link", 4], [".field-websites", 1], [".field-website", 5], ["#astro-categories-title", 1], [".astro-subfield-title", 5]]
  },
  {
    path: "/vi/fields/satellite-technology.html",
    title: /\| (HEO|Tài liệu tự học|Hub for Exploration Opportunities)$/,
    checks: [[".resource-sidebar", 1], ["#research-sidebar .resource-link", 4], [".field-websites", 1], [".field-website", 4], [".field-copy", 2], [".satellite-subfield-title", 5]]
  },
  {
    path: "/vi/fields/remote-sensing.html",
    title: /\| (HEO|Tài liệu tự học|Hub for Exploration Opportunities)$/,
    checks: [[".resource-sidebar", 1], ["#research-sidebar .resource-link", 4], [".field-websites", 1], [".field-website", 4], [".field-copy", 2], [".remote-subfield-title", 5]]
  },
  {
    path: "/vi/fields/earth-sciences.html",
    title: /\| (HEO|Tài liệu tự học|Hub for Exploration Opportunities)$/,
    checks: [[".resource-sidebar", 1], ["#research-sidebar .resource-link", 4], [".field-websites", 1], [".field-website", 4], [".field-copy", 2], [".earth-subfield-title", 5]]
  },
  {
    path: "/vi/fields/space-physics.html",
    title: /\| (HEO|Tài liệu tự học|Hub for Exploration Opportunities)$/,
    checks: [[".resource-sidebar", 1], ["#research-sidebar .resource-link", 4], [".field-copy", 2], [".space-subfield-title", 5]]
  },
  {
    path: "/vi/fields/particle-physics.html",
    title: /Vật lý hạt/,
    checks: [[".resource-sidebar", 1], ["#research-sidebar .resource-link", 4], [".field-websites", 1], [".field-website", 4], [".field-copy", 2], [".particle-subfield-title", 5]]
  },
  {
    path: "/vi/resources.html",
    title: /\| (HEO|Tài liệu tự học|Hub for Exploration Opportunities)$/,
    checks: [[".resource-sidebar", 1], [".resource-link", 19], [".resource-intro", 1]]
  },
  {
    path: "/vi/resources/profile-building.html",
    title: /\| (HEO|Tài liệu tự học|Hub for Exploration Opportunities)$/,
    checks: [[".resource-sidebar", 1], [".resource-link", 19], [".resource-detail", 1]]
  },
  {
    path: "/vi/resources/scientific-writing-communication.html",
    title: /Viết và truyền thông khoa học/,
    checks: [[".resource-sidebar", 1], [".resource-link", 19], [".resource-detail", 1], [".resource-detail li", 5]]
  },
  {
    path: "/vi/resources/software-general.html",
    title: /Hướng dẫn phần mềm — Phần mềm chung \| Tài liệu tự học$/,
    checks: [[".resource-sidebar", 1], ["#resource-sidebar .resource-link", 7], [".resource-detail", 1], [".resource-detail li", 10]]
  },
  { path: "/vi/opportunities/bachelor-programs.html", title: /\| (HEO|Tài liệu tự học|Hub for Exploration Opportunities)$/, checks: [[".resource-sidebar", 1], ["#opportunity-sidebar.article-toc-sidebar", 1], ["#opportunity-sidebar .resource-link", 9], ["#opportunity-sidebar .resource-link--sub", 4], [".resource-detail", 1]] },
  { path: "/vi/opportunities/careers.html", title: /\| (HEO|Tài liệu tự học|Hub for Exploration Opportunities)$/, checks: [[".resource-sidebar", 1], ["#opportunity-sidebar.article-toc-sidebar", 1], ["#opportunity-sidebar .resource-link", 8], [".resource-detail", 1], [".scholarship-table", 1]] },
  { path: "/en/opportunities/careers.html", title: /\| (HEO|Tài liệu tự học|Hub for Exploration Opportunities)$/, checks: [[".resource-sidebar", 1], ["#opportunity-sidebar.article-toc-sidebar", 1], ["#opportunity-sidebar .resource-link", 8], [".resource-detail", 1], [".scholarship-table", 1]] },
  { path: "/vi/opportunities/graduate-programs.html", title: /\| (HEO|Tài liệu tự học|Hub for Exploration Opportunities)$/, checks: [[".resource-sidebar", 1], ["#opportunity-sidebar.article-toc-sidebar", 1], ["#opportunity-sidebar .resource-link", 8], ["#opportunity-sidebar .resource-link--sub", 4], [".resource-detail", 1]] },
  { path: "/vi/opportunities/internships.html", title: /\| (HEO|Tài liệu tự học|Hub for Exploration Opportunities)$/, checks: [[".resource-sidebar", 1], ["#opportunity-sidebar.article-toc-sidebar", 1], ["#opportunity-sidebar .resource-link", 2], [".resource-detail", 1]] },
  { path: "/vi/opportunities/scholarships.html", title: /\| (HEO|Tài liệu tự học|Hub for Exploration Opportunities)$/, checks: [[".resource-sidebar", 1], ["#opportunity-sidebar.article-toc-sidebar", 1], ["#opportunity-sidebar .resource-link", 3], [".resource-detail", 1], [".scholarship-table", 1], [".scholarship-table thead th", 4], [".scholarship-table tbody tr", 17]] },
  { path: "/vi/opportunities/competitions.html", title: /\| (HEO|Tài liệu tự học|Hub for Exploration Opportunities)$/, checks: [[".resource-sidebar", 1], ["#opportunity-sidebar.article-toc-sidebar", 1], ["#opportunity-sidebar .resource-link", 5], [".resource-detail", 1]] },
  { path: "/vi/opportunities/summer-schools-workshops-conferences.html", title: /\| (HEO|Tài liệu tự học|Hub for Exploration Opportunities)$/, checks: [[".resource-sidebar", 1], ["#opportunity-sidebar.article-toc-sidebar", 1], ["#opportunity-sidebar .resource-link", 4], [".resource-detail", 1]] }
];

test.describe("site smoke checks", () => {
  for (const pageCase of pages) {
    test(`${pageCase.path} renders expected shell and content`, async ({ page }) => {
      const response = await page.goto(pageCase.path, { waitUntil: "domcontentloaded" });
      expect(response?.ok(), `${pageCase.path} should return HTTP 2xx/3xx`).toBeTruthy();

      await expect(page).toHaveTitle(pageCase.title);
      await expect(page.locator(".site-header")).toHaveCount(1);
      await expect(page.locator(".site-footer")).toHaveCount(1);

      for (const [selector, minimum] of pageCase.checks || []) {
        await expect.poll(async () => page.locator(selector).count(), {
          message: `${pageCase.path} should render at least ${minimum} element(s) for ${selector}`
        }).toBeGreaterThanOrEqual(minimum);
      }
    });
  }

  test("hamburger navigation opens and exposes major links", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/vi/index.html", { waitUntil: "domcontentloaded" });

    await expect(page.locator(".menu-toggle")).toHaveCount(1);
    await page.locator(".menu-toggle").click();

    await expect(page.locator(".site-header[data-menu-open='true']")).toHaveCount(1);
    const panel = page.locator(".site-menu-panel");
    await expect(panel).toBeVisible();
    await expect(panel.locator('a[href$="/vi/news.html"]')).toBeVisible();

    await panel.locator(".nav-item.has-submenu").filter({ has: page.locator('a[href$="/vi/resources/software-general.html"]') }).locator("button").click();
    await expect(panel.locator('a[href$="/vi/resources.html"]')).toBeVisible();
    await expect(panel.locator('a[href$="/vi/resources/software-general.html"]')).toBeVisible();

    await panel.locator(".nav-item.has-submenu").filter({ has: page.locator('a[href$="/vi/fields/space-physics.html"]') }).locator("button").click();
    await expect(panel.locator('a[href$="/vi/fields/astrophysics-and-cosmology.html"]')).toBeVisible();
    await expect(panel.locator('a[href$="/vi/fields/space-physics.html"]')).toBeVisible();
  });

  test("shared header and footer render the supplied Space-Verse logo", async ({ page }) => {
    for (const path of ["/vi/index.html", "/vi/fields/astrophysics/exoplanets.html"]) {
      await page.goto(path, { waitUntil: "domcontentloaded" });

      for (const selector of [".brand__mark img", ".site-footer__mark img"]) {
        const logo = page.locator(selector);
        await expect(logo).toHaveCount(1);
        await expect(logo).toHaveAttribute("src", /assets\/space-verse-logo(-256\.webp|\.png)$/);
        await expect.poll(() => logo.evaluate((image) => image.complete && image.naturalWidth > 0)).toBeTruthy();
      }
    }
  });

  test("pages use the supplied Space-Verse logo as the browser favicon", async ({ page, request }) => {
    for (const path of ["/vi/index.html", "/vi/fields/astrophysics/exoplanets.html"]) {
      await page.goto(path, { waitUntil: "domcontentloaded" });

      const favicon = page.locator('link[rel~="icon"]');
      await expect(favicon).toHaveCount(1);
      await expect(favicon).toHaveAttribute("type", "image/png");
      await expect(favicon).toHaveAttribute("href", /assets\/favicon\.png\?v=20260821$/);

      const faviconUrl = await favicon.evaluate((link) => link.href);
      const response = await request.get(faviconUrl);
      expect(response.status(), `${faviconUrl} should be available`).toBe(200);
    }
  });

  test("language switcher renders minimal globe trigger without box or flags", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/vi/index.html", { waitUntil: "domcontentloaded" });
    await page.locator(".menu-toggle").click();
    await expect(page.locator(".lang-switcher")).toBeVisible();

    const trigger = page.locator(".lang-trigger");
    await expect(trigger.locator(".lang-trigger__globe")).toHaveCount(1);
    await expect(trigger.locator(".lang-trigger__globe")).toBeVisible();
    await expect(trigger.locator(".lang-trigger__chevron")).toHaveCount(1);
    await expect(trigger.locator(".lang-trigger__chevron")).toBeVisible();

    const styles = await trigger.evaluate((el) => {
      const cs = getComputedStyle(el);
      return {
        bg: cs.backgroundColor,
        borderTop: cs.borderTopWidth,
        borderRight: cs.borderRightWidth,
        borderBottom: cs.borderBottomWidth,
        borderLeft: cs.borderLeftWidth,
      };
    });
    expect(styles.bg).toBe("rgba(0, 0, 0, 0)");
    expect(styles.borderTop).toBe("0px");
    expect(styles.borderRight).toBe("0px");
    expect(styles.borderBottom).toBe("0px");
    expect(styles.borderLeft).toBe("0px");

    await trigger.click();
    await expect(page.locator(".lang-menu")).toBeVisible();
    await expect(page.locator(".lang-flag")).toHaveCount(0);

    const localeLinks = page.locator(".lang-menu a[data-locale]");
    await expect(localeLinks).toHaveCount(2);
    await expect(page.locator('.lang-menu a[data-locale="vi"]')).toHaveCount(1);
    await expect(page.locator('.lang-menu a[data-locale="en"]')).toHaveCount(1);
    await expect(page.locator('.lang-menu a[data-locale="fr"]')).toHaveCount(0);
  });

  test("English home page matches the translated home experience", async ({ page }) => {
    const locales = [
      {
        path: "/en/index.html",
        lang: "en",
        heading: "Explore research in space science and astronomy.",
        field: "Astrophysics and Cosmology",
      }
    ];

    for (const locale of locales) {
      await page.goto(locale.path, { waitUntil: "domcontentloaded" });
      await expect(page.locator("html")).toHaveAttribute("lang", locale.lang);
      await expect(page.locator("body")).toHaveAttribute("data-locale", locale.lang);
      await expect(page.locator(".home-research__label")).toHaveText(locale.heading);
      await expect(page.locator(".home-circle-item__title").first()).toHaveText(locale.field);
      await expect(page.locator(".home-circle-item")).toHaveCount(6);
      await expect(page.locator(".home-dual")).toHaveCount(0);
      await expect(page.locator(".home-circle-item img")).toHaveCount(6);
    }
  });

  test("website guide page and navigation entry are removed", async ({ page, request }) => {
    const guideResponse = await request.get("/vi/guide.html");
    expect(guideResponse.status()).toBe(404);

    await page.goto("/vi/index.html", { waitUntil: "domcontentloaded" });
    await expect(page.locator('a[href*="guide.html"]')).toHaveCount(0);
    await expect(page.getByText("Hướng dẫn sử dụng website", { exact: true })).toHaveCount(0);
    await expect(page.locator(".home-dual")).toHaveCount(0);
  });

  test("research entry points open the astrophysics field directly", async ({ page }) => {
    await page.goto("/vi/index.html", { waitUntil: "domcontentloaded" });
    const researchTrigger = page.locator('.nav-item.has-submenu button', { hasText: "Nghiên cứu" });
    await researchTrigger.click();
    await researchTrigger.click();
    await expect(page).toHaveURL(/\/vi\/fields\/astrophysics-and-cosmology\.html$/);

    await page.goto("/vi/research.html", { waitUntil: "domcontentloaded" });
    await expect(page).toHaveURL(/\/vi\/fields\/astrophysics-and-cosmology\.html$/);
  });

  test("main content connects directly to the white footer without a tinted gap", async ({ page }) => {
    const paths = [
      "/vi/resources.html",
      "/vi/fields/astrophysics-and-cosmology.html",
      "/vi/opportunities/graduate-programs.html"
    ];

    for (const path of paths) {
      await page.goto(path, { waitUntil: "domcontentloaded" });

      const colors = await page.evaluate(() => ({
        main: getComputedStyle(document.querySelector(".site-main")).backgroundColor,
        footer: getComputedStyle(document.querySelector(".site-footer")).backgroundColor,
        footerBorder: getComputedStyle(document.querySelector(".site-footer")).borderTopColor
      }));

      expect(colors.main).toBe("rgb(255, 255, 255)");
      expect(colors.footer).toBe("rgb(255, 255, 255)");
      expect(colors.footerBorder).toBe("rgb(217, 221, 227)");
    }
  });

  test("breadcrumbs are removed across sidebar and detail page layouts", async ({ page }) => {
    const paths = [
      "/vi/resources/profile-building.html",
      "/vi/opportunities/graduate-programs.html",
      "/vi/fields/astrophysics-and-cosmology.html",
      "/vi/fields/astrophysics/exoplanets.html"
    ];

    for (const path of paths) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      await expect(page.locator('nav:is([aria-label="Breadcrumb"], [aria-label="Đường dẫn điều hướng"])')).toBeHidden();
    }
  });

  test("decorative eyebrow labels are removed across page types", async ({ page }) => {
    const paths = [
      "/vi/fields/astrophysics-and-cosmology.html",
      "/vi/opportunities/graduate-programs.html",
      "/vi/fields/astrophysics-and-cosmology.html",
      "/en/about.html"
    ];

    for (const path of paths) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      await expect(page.locator(".eyebrow")).toBeHidden();
    }
  });

  test("top-level field page titles stay on one line without overflowing mobile", async ({ page }) => {
    const paths = [
      "/vi/fields/astrophysics-and-cosmology.html",
      "/vi/fields/satellite-technology.html",
      "/vi/fields/remote-sensing.html",
      "/vi/fields/earth-sciences.html",
      "/vi/fields/space-physics.html"
    ];

    await page.setViewportSize({ width: 1280, height: 800 });

    for (const path of paths) {
      await page.goto(path, { waitUntil: "domcontentloaded" });

      const desktopTitle = await page.locator("h1.section-title").evaluate((title) => {
        const style = getComputedStyle(title);
        return {
          height: title.getBoundingClientRect().height,
          lineHeight: Number.parseFloat(style.lineHeight),
          whiteSpace: style.whiteSpace
        };
      });

      expect(desktopTitle.whiteSpace).toBe("nowrap");
      expect(desktopTitle.height).toBeLessThanOrEqual(desktopTitle.lineHeight * 1.1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBeTruthy();
    }

    await page.setViewportSize({ width: 390, height: 844 });

    for (const path of paths) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      await expect.poll(() => page.locator("h1.section-title").evaluate((title) => getComputedStyle(title).whiteSpace)).toBe("normal");
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBeTruthy();
    }
  });

  test("research sidebar renders sticky article table of contents and jumps to sections", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/vi/fields/astrophysics-and-cosmology.html", { waitUntil: "domcontentloaded" });

    const tocLinks = page.locator("#research-sidebar .resource-link");
    await expect(page.locator("#research-sidebar .resource-sidebar__heading h2")).toHaveText("Mục lục");
    await expect(tocLinks).toHaveCount(5);

    const headingCount = await page.locator("main.field-page--quanta .field-page__inner h2").count();
    expect(headingCount).toBe(5);

    const methodsLink = page.locator("#research-sidebar .resource-link", { hasText: "Các phương pháp nghiên cứu" });
    await methodsLink.click();

    await expect(page).toHaveURL(/#astro-methods-title$/);
    await expect(methodsLink).toHaveClass(/is-active/);

    await expect.poll(async () => {
      return page.locator("#research-sidebar .resource-sidebar").evaluate((el) => Math.round(el.getBoundingClientRect().top));
    }).toBeGreaterThanOrEqual(20);
    await expect.poll(async () => {
      return page.locator("#research-sidebar .resource-sidebar").evaluate((el) => Math.round(el.getBoundingClientRect().top));
    }).toBeLessThanOrEqual(40);
  });

  test("opportunities redirect renders nested article TOC and jumps to sub-branches", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/vi/opportunities.html", { waitUntil: "domcontentloaded" });

    await expect(page).toHaveURL(/\/vi\/opportunities\/graduate-programs\.html$/);
    await expect(page.locator("#opportunity-sidebar.article-toc-sidebar")).toHaveCount(1);
    await expect(page.locator("#opportunity-sidebar .resource-link")).toHaveCount(8);
    await expect(page.locator("#opportunity-sidebar .resource-link--sub")).toHaveCount(4);

    await page.locator("#opportunity-sidebar .resource-link--sub", { hasText: "Bắc Mỹ" }).click();

    const active = page.locator("#opportunity-sidebar .resource-link.is-active");
    await expect(active).toContainText("Bắc Mỹ");
    await expect(active).toHaveAttribute("aria-current", "location");
  });

  test("scholarship catalogue keeps four columns and scrolls locally on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/vi/opportunities/scholarships.html", { waitUntil: "domcontentloaded" });

    await expect(page.locator(".scholarship-table thead th")).toHaveCount(4);
    await expect(page.locator(".scholarship-table tbody tr")).toHaveCount(17);
    await expect(page.locator(".scholarship-table tbody a[target='_blank']")).toHaveCount(17);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload({ waitUntil: "domcontentloaded" });

    const overflow = await page.evaluate(() => {
      const wrapper = document.querySelector(".scholarship-table-wrap");
      return {
        local: wrapper.scrollWidth > wrapper.clientWidth,
        page: document.documentElement.scrollWidth > document.documentElement.clientWidth
      };
    });

    expect(overflow.local).toBeTruthy();
    expect(overflow.page).toBeFalsy();
  });

  test("internal links on key pages do not point to missing pages", async ({ page, request }) => {
    const keyPages = [
      "/vi/index.html",
      "/en/index.html",
      "/vi/about.html",
      "/vi/resources.html",
      "/vi/fields/astrophysics-and-cosmology.html",
      "/vi/fields/satellite-technology.html",
      "/vi/fields/remote-sensing.html",
      "/vi/fields/earth-sciences.html",
      "/vi/fields/space-physics.html"
    ];
    const internalPaths = new Set();

    for (const path of keyPages) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      const hrefs = await page.locator("a[href]").evaluateAll((links) => links.map((link) => link.href));
      for (const href of hrefs) {
        const url = new URL(href);
        if (url.origin !== new URL(page.url()).origin) continue;
        if (!["/vi/", "/en/", "/assets/"].some((prefix) => url.pathname.startsWith(prefix))) continue;
        internalPaths.add(`${url.pathname}${url.search}`);
      }
    }

    for (const path of internalPaths) {
      const response = await request.get(path);
      expect(response.status(), `${path} should not be missing`).toBeLessThan(400);
    }
  });

  test("images on key pages are loaded", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const path of ["/vi/index.html", "/vi/fields/astrophysics-and-cosmology.html"]) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      await page.locator(".menu-toggle").click();
      await page.locator("img").evaluateAll((images) => {
        images.forEach((image) => {
          if (image.loading === "lazy") image.loading = "eager";
        });
      });

      await expect.poll(() =>
        page.locator("img").evaluateAll((images) =>
          images
            .filter((image) => !image.complete || image.naturalWidth === 0)
            .map((image) => image.getAttribute("src"))
        )
      ).toEqual([]);
    }
  });
});
