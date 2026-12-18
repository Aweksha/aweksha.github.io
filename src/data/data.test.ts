/**
 * Checks the site's content for the mistakes that are easy to make when editing by hand:
 * duplicate ids, links to pages that don't exist, and tool notes for tags a card doesn't show.
 */
import { describe, expect, it } from "vitest";
import { courseGroups, courses } from "./academics";
import { experiences } from "./experience";
import { homeProjects, projectHref, projects } from "./projects";
import { pages } from "./pages";
import { tickerItems } from "./ticker";
import { isValidRoute, parseHash } from "../routes";

const duplicates = (values: string[]) => values.filter((v, i) => values.indexOf(v) !== i);

/** Note keys that don't match any tag. */
const strayNotes = (tags: string[], notes: Record<string, string> = {}) =>
  Object.keys(notes).filter((key) => !tags.includes(key));

describe("routing", () => {
  it("parses tabs and experience detail pages", () => {
    expect(parseHash("")).toEqual({ route: "home" });
    expect(parseHash("#about")).toEqual({ route: "about", detail: undefined });
    expect(parseHash("#fun/pong")).toEqual({ route: "projects", detail: "pong" });
    expect(parseHash("#academic/printtokens-testing")).toEqual({ route: "projects", detail: "printtokens-testing" });
    expect(parseHash("#experience/janus-henderson")).toEqual({ route: "experience", detail: "janus-henderson" });
    expect(parseHash("#not-a-page")).toEqual({ route: "home" });
  });

  it("rejects links to pages that don't exist", () => {
    expect(isValidRoute("#academic")).toBe(true);
    expect(isValidRoute("#experience/janus-henderson")).toBe(true);
    expect(isValidRoute("#experience/no-such-role")).toBe(false);
    expect(isValidRoute("#nowhere")).toBe(false);
  });

  it("opens every project from the Projects tab", () => {
    expect(isValidRoute("#projects/bondmind")).toBe(true);
    expect(isValidRoute("#about/bondmind")).toBe(false);
    expect(isValidRoute("#projects/no-such-project")).toBe(false);
  });
});

describe("ticker", () => {
  it("has eight items or fewer, each with a unique tag", () => {
    expect(tickerItems.length).toBeLessThanOrEqual(8);
    expect(duplicates(tickerItems.map((t) => t.tag))).toEqual([]);
  });

  it.each(tickerItems.map((t) => [t.tag, t] as const))("%s links to a real page", (_, t) => {
    expect(isValidRoute(t.href)).toBe(true);
  });
});

describe("pages", () => {
  it("have unique ids", () => {
    expect(duplicates(pages.map((p) => p.id))).toEqual([]);
  });
});

describe("experience", () => {
  it("has a card sentence short enough to show in full", () => {
    for (const experience of experiences) {
      const text = experience.blurb ?? experience.summary;
      expect(text.length, experience.id).toBeLessThanOrEqual(experience.featured ? 180 : 120);
    }
  });

  it("has unique ids and slugs", () => {
    expect(duplicates(experiences.map((e) => e.id))).toEqual([]);
    expect(duplicates(experiences.map((e) => e.slug))).toEqual([]);
  });

  it.each(experiences.map((e) => [e.id, e] as const))("%s has valid dates and notes", (_, e) => {
    expect(e.start).toMatch(/^\d{4}-\d{2}$/);
    if (e.end !== "present") expect(e.end >= e.start).toBe(true);
    expect(e.bullets.length).toBeGreaterThan(0);
    expect(strayNotes(e.tags, e.toolNotes)).toEqual([]);
  });
});

describe("projects", () => {
  it("feature three or four projects", () => {
    const featured = projects.filter((p) => p.featured);
    expect(featured.length).toBeGreaterThanOrEqual(3);
    expect(featured.length).toBeLessThanOrEqual(4);
  });

  it("show exactly the featured projects as home page flagships", () => {
    const ids = (list: { id: string }[]) => list.map((p) => p.id).sort();
    expect(ids(homeProjects)).toEqual(ids(projects.filter((p) => p.featured)));
  });

  // A proof line is one short mono line on a featured card. Unconfirmed numbers stay out (they're FILL IN comments in the data).
  it.each([...projects, ...experiences].filter((item) => item.proof).map((item) => [item.id, item] as const))(
    "%s has a short proof line on a featured card",
    (_, item) => {
      expect(item.featured).toBe(true);
      expect(item.proof!.length).toBeLessThanOrEqual(60);
      expect(item.proof).not.toMatch(/\.$/);
    },
  );

  it("keep the featured experience card under 30 words", () => {
    for (const experience of experiences.filter((e) => e.featured)) {
      expect((experience.blurb ?? experience.summary).split(/\s+/).length, experience.id).toBeLessThan(30);
    }
  });

  it("only name courses that exist on Academic Work", () => {
    const codes = courses.map((c) => c.code);
    for (const project of projects.filter((p) => p.course)) {
      expect(codes, project.id).toContain(project.course);
    }
  });

  it("have a card sentence short enough to show in full", () => {
    for (const project of projects) {
      expect(project.blurb.length, project.id).toBeLessThanOrEqual(110);
      expect(project.blurb, project.id).toMatch(/[.!?]$/);
    }
  });

  const screenshots = Object.keys(import.meta.glob("/public/projects/*"));

  it("only use screenshots that exist in /public/projects", () => {
    for (const project of projects.filter((p) => p.image)) {
      expect(screenshots, project.id).toContain(`/public${project.image!.src}`);
    }
  });

  it("have unique ids", () => {
    expect(duplicates(projects.map((p) => p.id))).toEqual([]);
  });

  it.each(projects.map((p) => [p.id, p] as const))("%s links and notes check out", (_, p) => {
    expect(strayNotes(p.tags, p.toolNotes)).toEqual([]);
    if (p.experience) expect(experiences.some((e) => e.id === p.experience)).toBe(true);
    if (p.course) expect(courses.some((c) => c.code === p.course)).toBe(true);
    for (const href of Object.values(p.links ?? {})) expect(href).toMatch(/^https:\/\//);
    expect(isValidRoute(projectHref(p))).toBe(true);
  });
});

describe("academics", () => {
  it("have unique course codes", () => {
    expect(duplicates(courses.map((c) => c.code))).toEqual([]);
  });

  it("put every visible group to use, and only collapse the last two", () => {
    for (const group of courseGroups) expect(courses.some((c) => c.tier === group.id), group.id).toBe(true);
    expect(courseGroups.filter((g) => g.collapsed).map((g) => g.id)).toEqual(["foundation", "gened"]);
  });

  it("show Fall 2026 courses as completed that term", () => {
    for (const code of ["CSE 4360", "CSE 4381", "HIST 1302", "HIST 1331", "POLS 2312"]) {
      expect(courses.find((c) => c.code === code)?.term, code).toBe("Fall 2026");
    }
  });

  it.each(courses.filter((c) => c.related).map((c) => [c.code, c] as const))("%s links to a real page", (_, c) => {
    expect(isValidRoute(c.related!.href)).toBe(true);
  });
});
