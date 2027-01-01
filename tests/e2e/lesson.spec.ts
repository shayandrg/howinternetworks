import { expect, PHONE, test } from "./fixtures";

test.use({ contextOptions: { reducedMotion: "reduce" } });

test("opens any message down to its bytes", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open message 3, SYN" }).click();
  await page.getByRole("button", { name: "Open packet" }).click();
  await expect(page.getByText("“Can we talk?”")).toBeVisible();
  const fields = page.getByRole("group", { name: "Fields" });
  await fields.getByRole("button", { name: /^Sequence/ }).click();
  await expect(page.getByRole("heading", { name: "My byte number" })).toBeVisible();
  await page.getByRole("button", { name: /203\.0\.113\.10/ }).first().click();
  await page.getByRole("button", { name: "Under the sea" }).click();
  await expect(fields.getByRole("button", { name: /^TTL/ })).toContainText("62");
  await page.getByRole("group", { name: "Changed on the way" }).getByRole("button", { name: "Address", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Sent from" })).toBeVisible();
});

test("shows a spy only what a spy can read", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Open message 9, GET /" }).click();
  await page.getByRole("button", { name: "Packet", exact: true }).click();
  await expect(page.getByText("Host: www.example.com")).toBeVisible();
  await page.getByRole("switch", { name: "Spy view" }).click();
  await expect(page.getByText("Nobody on the way can read this")).toBeVisible();
  await expect(page.getByText("Host: www.example.com")).toHaveCount(0);
});

test("leaves out the handshake without HTTPS", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Where 112 ms go")).toBeVisible();
  await page.getByRole("switch", { name: "No HTTPS" }).click();
  await expect(page.getByText("Where 76 ms go")).toBeVisible();
});

test("walks through the steps with the keyboard", async ({ page }) => {
  await page.goto("/tcp/");
  await page.getByRole("button", { name: "Go to step 1, Open" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toHaveText("Open a connection");
  await page.getByRole("button", { name: "Next step" }).click();
  await expect(page.getByRole("status")).toHaveText("Number every byte");
});

test("peels the sea cable", async ({ page }) => {
  await page.goto("/submarine-cables/");
  await page.getByRole("button", { name: /^Copper/ }).first().click();
  await expect(page.getByRole("status")).toHaveText("Copper carries the power");
});

test.describe("on a phone", () => {
  test.use(PHONE);
  test("has every view within reach", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Message", exact: true }).tap();
    await page.getByRole("button", { name: "Next message" }).tap();
    await expect(page.getByRole("status")).toBeVisible();
    await page.getByRole("button", { name: "Protocols" }).tap();
    await page.getByRole("link", { name: "DNS", exact: true }).tap();
    await expect(page).toHaveURL(/\/dns\/$/);
  });
});
