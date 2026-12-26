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

test("links keep the Nuxt document alive across explorers and history", async ({ page }) => {
  const documents: string[] = [];
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("request", request => {
    if (request.resourceType() === "document") documents.push(request.url());
  });
  await page.goto("/");
  await page.locator('a[href="/cables/"]:visible').first().click();
  await expect(page.locator("canvas")).toBeVisible();
  await page.getByText("2Africa",{exact:true}).first().click();
  await expect(page.locator('a[href="https://cablestatus.com/cables/2africa"]')).toBeVisible();
  await page.getByRole("button", { name: "Close", exact:true }).first().click();
  await page.getByText("Trace a path", {exact:true}).click();
  await expect(page).toHaveURL(/\/cables\/path\/?$/);
  await expect(page.getByText("Chennai", {exact:true}).first()).toBeVisible();
  await page.locator('a[href="/networks/"]').first().click();
  await expect(page.locator("#ris")).toBeVisible();
  await page.goBack();
  await expect(page.locator("canvas")).toBeVisible();
  await page.locator('a[href="/"]').first().click();
  await expect(page).toHaveURL("/");
  expect(documents).toHaveLength(1);
  expect(errors).toEqual([]);
});
