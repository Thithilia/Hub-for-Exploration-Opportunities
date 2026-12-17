import { expect, test } from "@playwright/test";

test("mascots load on their intended pages", async ({ page }) => {
  for (const [path, selector, asset] of [
    ["/vi/news.html", ".news-sources__mascot", "lookingheo.png"],
    ["/vi/resources.html", ".resource-intro__mascot", "teachheo.png"]
  ]) {
    await page.goto(path);
    const image = page.locator(selector);
    await expect(image).toBeVisible();
    expect(await image.getAttribute("src")).toContain(asset);
    await expect.poll(() => image.evaluate(el => el.complete && el.naturalWidth > 0)).toBeTruthy();
  }
});

test("research pages list journals before recommended resources", async ({ page }) => {
  for (const [field, count] of [
    ["satellite-technology", 6], ["remote-sensing", 6],
    ["earth-sciences", 8], ["space-physics", 6], ["particle-physics", 7]
  ]) {
    await page.goto(`/vi/fields/${field}.html`);
    const group = page.locator(".field-reference-group");
    await expect(group.locator("h2")).toHaveText(["Các tạp chí khoa học", "Recommended resources"]);
    await expect(group.locator("ul").first().locator("a")).toHaveCount(count);
    expect(await group.locator("ul").nth(1).locator("a").count()).toBeGreaterThanOrEqual(2);
  }
});

test("compact sidebar opens on mobile and tablet", async ({ page }) => {
  for (const width of [390, 768]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/vi/resources/skills.html");
    const disclosure = page.locator("#resource-sidebar details");
    await expect(disclosure).not.toHaveAttribute("open", "");
    await disclosure.locator("summary").click();
    await expect(disclosure).toHaveAttribute("open", "");
    await expect(disclosure.locator(".resource-link").first()).toBeVisible();
  }
});

test("home hero uses pill program CTAs and staggered circular research medallions", async ({ page }) => {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/vi/index.html");

  await expect(page.locator(".home-lead-hero")).toHaveCount(1);
  await expect(page.locator(".home-lead-hero__media")).toHaveCount(0);
  await expect(page.locator('.home-lead-hero__cue[href="./about.html"]')).toHaveCount(1);
  await expect(page.locator('.home-lead-hero__cue[href="./about.html"]')).toHaveText("Về chúng tôi");
  const leadBox = await page.locator(".home-lead-hero").boundingBox();
  const programsBox = await page.locator("#home-programs").boundingBox();
  expect(leadBox.y).toBeLessThan(programsBox.y);

  await expect(page.locator(".home-program-pill")).toHaveCount(2);
  await expect(page.locator('.home-program-pill[href*="opportunities/graduate-programs.html"]')).toHaveCount(1);
  await expect(page.locator('.home-program-pill[href*="opportunities/bachelor-programs.html"]')).toHaveCount(1);
  await expect(page.locator(".home-programs-hero__media")).toHaveCount(1);
  await expect(page.locator(".home-programs-hero__media img")).toHaveCount(0);

  await expect(page.locator(".planetary-orbit")).toHaveCount(0);
  await expect(page.locator(".home-planetary")).toHaveCount(0);

  const items = page.locator(".home-circle-item");
  await expect(items).toHaveCount(6);
  const boxes = await items.evaluateAll(elements =>
    elements.map(el => {
      const rect = el.getBoundingClientRect();
      return { top: rect.top, left: rect.left, width: rect.width };
    }));
  expect(boxes[1].left).toBeGreaterThan(boxes[0].left);
  expect(boxes[1].top - boxes[0].top).toBeGreaterThanOrEqual(60);
  expect(boxes[2].top).toBeGreaterThan(boxes[0].top);
  expect(Math.abs(boxes[2].left - boxes[0].left)).toBeLessThanOrEqual(2);

  await items.first().hover();
  const titleOpacity = await items.first().locator(".home-circle-item__title").evaluate(el => getComputedStyle(el).opacity);
  expect(titleOpacity).toBe("1");
  expect(errors).toEqual([]);
});
