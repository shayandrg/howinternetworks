import { expect, test } from "./fixtures";

test.use({ contextOptions: { reducedMotion: "reduce" } });

test("finds a cable and shows its details", async ({ page }) => {
  await page.goto("/cables/");
  await page.getByPlaceholder("Cable, country or town").fill("brazil");
  await page.getByRole("button", { name: /^EllaLink/ }).click();
  const details = page.getByRole("region", { name: "Cable", exact: true });
  await expect(details.getByRole("heading", { name: "EllaLink" })).toBeVisible();
  await expect(details.getByRole("link", { name: "CableStatus" })).toHaveAttribute("href", "https://cablestatus.com/cables/ellalink");
  await details.getByRole("button", { name: "Close" }).click();
  await expect(details).toHaveCount(0);
});

test("takes a detour when a cable is cut", async ({ page }) => {
  await page.goto("/cables/path/");
  await expect(page.getByText("Changi to Chennai")).toBeVisible();
  await page.getByRole("button", { name: "Cut Tata TIC" }).click();
  await expect(page.getByText("Tuas to Chennai")).toBeVisible();
  await page.getByRole("button", { name: "Repair" }).click();
  await expect(page.getByText("Changi to Chennai")).toBeVisible();
  await page.getByRole("button", { name: /^To/ }).click();
  await page.getByPlaceholder("City or country").fill("tokyo");
  await page.getByRole("button", { name: /^Tokyo/ }).click();
  await expect(page.getByRole("button", { name: "To Tokyo" })).toBeVisible();
});

test("turns back the years", async ({ page }) => {
  await page.goto("/cables/");
  await expect(page.getByText("95 sea cables")).toBeVisible();
  await page.getByRole("slider").fill("2001");
  await expect(page.getByText("95 sea cables")).toHaveCount(0);
  await expect(page.getByRole("button", { name: /^Dunant/ })).toHaveCount(0);
});

test("opens the block of an address, and a network in it", async ({ page }) => {
  await page.goto("/networks/");
  await page.getByPlaceholder("Address, name or AS number").fill("8.8.8.8");
  await expect(page.getByRole("heading", { level: 1, name: "Google DNS" })).toBeVisible();
  await page.getByRole("group", { name: "Network graph" }).getByRole("button").nth(1).click();
  await expect(page.getByText("Towards Google DNS")).toBeVisible();
});

test("looks up an address at RIPE", async ({ page }) => {
  const answer = (data: object) => ({ json: { data }, headers: { "access-control-allow-origin": "*" } });
  await page.route("https://stat.ripe.net/data/network-info/**", (route) => route.fulfill(answer({ prefix: "192.0.2.0/24" })));
  await page.route("https://stat.ripe.net/data/bgp-state/**", (route) =>
    route.fulfill(answer({ timestamp: "2026-12-24T00:00:00", bgp_state: [{ path: [64500, 3356, 64496], source_id: "00-1", target_prefix: "192.0.2.0/24" }] })),
  );
  await page.goto("/networks/");
  await page.getByPlaceholder("Address, name or AS number").fill("192.0.2.1");
  await page.getByPlaceholder("Address, name or AS number").press("Enter");
  await expect(page.getByRole("heading", { level: 1, name: "AS64496" })).toBeVisible();
  await expect(page.getByText("RIPE RIS · 2026-12-24 00:00:00 UTC")).toBeVisible();
});
