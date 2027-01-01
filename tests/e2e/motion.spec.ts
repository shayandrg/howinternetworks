import type { Page } from "@playwright/test";
import { expect, PHONE, test } from "./fixtures";

const packetPlace = (page: Page) => page.locator(".marker").first().evaluate((marker) => getComputedStyle(marker).transform);
const picture = (page: Page) => page.locator("canvas").evaluate((canvas: HTMLCanvasElement) => canvas.toDataURL());

test("plays a lesson from the address bar", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Go", exact: true }).click();
  const first = await packetPlace(page);
  await expect.poll(() => packetPlace(page)).not.toBe(first);
  await page.getByRole("button", { name: "Pause" }).first().click();
  const paused = await packetPlace(page);
  await page.waitForTimeout(300);
  expect(await packetPlace(page)).toBe(paused);
});

test("plays a topic, step after step", async ({ page }) => {
  await page.goto("/explore/cookies/");
  const caption = page.getByRole("status");
  await expect(page.locator(".marker")).toHaveCount(1);
  const [first, firstCaption] = [await packetPlace(page), await caption.textContent()];
  await page.getByRole("button", { name: "Play", exact: true }).click();
  await expect.poll(() => packetPlace(page)).not.toBe(first);
  await expect(caption).not.toHaveText(firstCaption!, { timeout: 15_000 });
});

test("zooms, drags and folds the map", async ({ page }) => {
  await page.goto("/cables/");
  for (const act of [
    () => page.mouse.wheel(0, -400),
    async () => {
      await page.mouse.down();
      await page.mouse.move(600, 420, { steps: 4 });
      await page.mouse.up();
    },
    () => page.getByRole("button", { name: "Globe", exact: true }).click(),
    () => page.getByRole("button", { name: "Europe", exact: true }).click(),
  ]) {
    await page.mouse.move(760, 460);
    const before = await picture(page);
    await act();
    await expect.poll(() => picture(page)).not.toBe(before);
  }
});

test.describe("on a phone", () => {
  test.use({ ...PHONE, contextOptions: { reducedMotion: "reduce" } });

  test("keeps the middle of the map above the list", async ({ page }) => {
    await page.goto("/cables/");
    await expect(page.getByText("95 cables")).toBeVisible();
    const before = await picture(page);
    await page.getByRole("button", { name: "Cables", exact: true }).tap();
    await expect.poll(() => picture(page)).not.toBe(before);
  });
});
