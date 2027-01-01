import { expect, test as base } from "@playwright/test";

/** Every test fails when the page logs an error or misses a file, and none of them waits for web fonts. */
export const test = base.extend({
  page: async ({ page }, use) => {
    const problems: string[] = [];
    page.on("pageerror", (error) => problems.push(error.message));
    page.on("response", (response) => {
      if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
    });
    page.on("console", (message) => {
      if (["error", "warning"].includes(message.type()) && !message.text().includes("ERR_FAILED")) problems.push(message.text());
    });
    await page.route("https://fonts.googleapis.com/**", (route) => route.abort());
    await use(page);
    expect(problems).toEqual([]);
  },
});

export { expect };

export const PHONE = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };
