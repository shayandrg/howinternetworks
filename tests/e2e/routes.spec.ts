import { expect, test } from "@playwright/test";

for (const width of [1440, 390]) {
  test(`explorers keep clean URLs at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.route("https://fonts.googleapis.com/**", route => route.abort());
    for (const route of ["/", "/networks/", "/cables/", "/cables/path/"]) {
      await page.goto(route + "?source=test");
      await expect(page.locator("button").first()).toBeVisible();
      expect(new URL(page.url()).pathname).toBe(route);
      expect(new URL(page.url()).search).toBe("?source=test");
      await expect(page.locator('a[href*=".dc"], a[href*="/design/"]')).toHaveCount(0);
      if (route.startsWith("/cables/")) await expect(page.locator("canvas").first()).toBeVisible();
      if (route === "/networks/") await expect(page.locator("#ris")).toBeVisible();
    }
  });
}

test("lesson URLs work on direct visits", async ({ page }) => {
  for (const route of ["/dns/", "/tcp/", "/submarine-cables/"]) {
    await page.goto(route);
    await expect(page.locator('a[href="/"]').first()).toBeVisible();
    await expect(page.locator('a[href*=".dc"]')).toHaveCount(0);
  }
});
