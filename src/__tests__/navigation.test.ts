import { expect, it } from "vitest";
import { ALL_PAGES, PROTOCOLS, subjectEntries, subjectHome, SUBJECTS } from "../navigation";

it("lists every page once, with a slash at the end", () => {
  expect(new Set(ALL_PAGES).size).toBe(ALL_PAGES.length);
  expect(ALL_PAGES.every((page) => page.endsWith("/"))).toBe(true);
  expect(ALL_PAGES).toHaveLength(71);
});

it("leads from every subject to a page that exists", () => {
  for (const { id } of SUBJECTS) {
    expect(ALL_PAGES).toContain(subjectHome(id));
    for (const { to } of subjectEntries(id)) expect(ALL_PAGES).toContain(to);
  }
});

it("has 39 protocols with different codes", () => {
  expect(new Set(PROTOCOLS.map(({ code }) => code)).size).toBe(39);
});
