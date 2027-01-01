import { expect, test } from "./fixtures";

test("moves between pages without loading a new document", async ({ page }) => {
  const documents: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() === "document") documents.push(request.url());
  });
  await page.goto("/");
  const subjects = page.getByRole("navigation", { name: "Subjects" });
  await page.getByRole("link", { name: "DHCP", exact: true }).click();
  await expect(page).toHaveURL(/\/explore\/dhcp\/$/);
  await subjects.getByRole("link", { name: "Security" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Keys" })).toBeVisible();
  await page.getByRole("link", { name: "Tor", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Tor" })).toBeVisible();
  await subjects.getByRole("link", { name: "Security" }).click();
  await expect(page).toHaveURL(/\/explore\/tor\/$/);
  await subjects.getByRole("link", { name: "Cables" }).click();
  await page.getByRole("button", { name: "Trace a path" }).click();
  await expect(page).toHaveURL(/\/cables\/path\/$/);
  await page.goBack();
  await expect(page.getByPlaceholder("Cable, country or town")).toBeVisible();
  expect(documents).toHaveLength(1);
});
