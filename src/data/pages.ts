/**
 * src/data/pages.ts
 *
 * The tabs in the main navigation, in order. The home page lists these too,
 * and each page's header (number, eyebrow, title, intro) comes from here.
 */

export const pages = [
  {
    id: "experience",
    label: "Experience",
    eyebrow: "Where I’ve been",
    intro: "An internship, research, and teaching roles, and what each one taught me about building software and leading teams.",
  },
  {
    id: "projects",
    label: "Projects",
    eyebrow: "Things I build",
    intro: "Full-stack, data, and fintech builds up top, then class projects and a few things I made for fun.",
  },
  {
    id: "academic",
    label: "Academic Work",
    eyebrow: "From the classroom",
    intro: "A 4.0 GPA and the coursework behind it, from software engineering and databases to machine learning, with what I built in each class.",
  },
  {
    id: "about",
    label: "About Me",
    eyebrow: "The person behind the work",
    intro: "Who I am, how I work, and what I’m looking for next.",
  },
  {
    id: "contact",
    label: "Contact",
    eyebrow: "Say hello",
    intro: "Have a role, a project, or just a question? My inbox is always open.",
  },
] as const;

export type Page = (typeof pages)[number];
export type PageId = Page["id"];

/** "01", "02", … in nav order. */
export function pageNumber(id: PageId) {
  return String(pages.findIndex((page) => page.id === id) + 1).padStart(2, "0");
}
