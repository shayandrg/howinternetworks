import { expect, test } from "@playwright/test";

test("offers to try again when a scene does not load", async ({ page }) => {
  await page.route("https://fonts.googleapis.com/**", (route) => route.abort());
  await page.route("**/scenes/tor.json", (route) => route.abort());
  await page.goto("/explore/tor/");
  await expect(page.getByText("The scene did not load.")).toBeVisible();
  await page.unroute("**/scenes/tor.json");
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(page.locator("[data-object]").first()).toBeVisible();
});

test("says so when a page does not exist", async ({ page }) => {
  const response = await page.goto("/learn/dhcp/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "This address leads nowhere" })).toBeVisible();
  await page.getByRole("button", { name: "Back to the dashboard" }).click();
  await expect(page.getByRole("heading", { name: "Protocols" })).toBeVisible();
});
