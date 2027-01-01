import { ALL_PAGES } from "../../src/navigation";
import { expect, PHONE, test } from "./fixtures";

/** A packet without coordinates loses its transform, and sits in the corner of the scene. */
const unplacedPackets = () => [...document.querySelectorAll(".marker")].filter((marker) => getComputedStyle(marker).transform === "none").length;
const fitsSideways = () => document.documentElement.scrollWidth <= window.innerWidth;

for (const path of ALL_PAGES) {
  test(`${path} opens`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("main")).toBeVisible();
    await expect(page.locator(`link[rel="canonical"][href="https://howinternetworks.com${path}"]`)).toHaveCount(1);
    if (path.startsWith("/explore/")) await expect(page.locator("[data-object]").first()).toBeVisible();
    expect(await page.evaluate(unplacedPackets)).toBe(0);
    expect(await page.evaluate(fitsSideways)).toBe(true);
  });
}

test.describe("on a phone", () => {
  test.use(PHONE);
  for (const path of ["/", "/dns/", "/tcp/", "/cables/", "/cables/path/", "/networks/", "/explore/tor/", "/explore/smtp/"]) {
    test(`${path} fits`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole("banner")).toBeVisible();
      expect(await page.evaluate(fitsSideways)).toBe(true);
    });
  }
});

test("lists every page in the sitemap", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of ALL_PAGES) expect(sitemap).toContain(`<loc>https://howinternetworks.com${path}</loc>`);
});
