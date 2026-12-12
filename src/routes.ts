import { findExperience } from "./data/experience";
import { pages, type PageId } from "./data/pages";
import { findProject } from "./data/projects";

export type Route = "home" | PageId;

/** "#experience/janus-henderson" → page "experience", detail "janus-henderson". */
export function parseHash(hash: string): { route: Route; detail?: string } {
  const [id, detail] = hash.replace(/^#/, "").split("/");
  // Old links from before Fun Corner and the academic project cards moved to Projects.
  if (id === "fun") return { route: "projects", detail };
  if (id === "academic" && detail && findProject(detail)) return { route: "projects", detail };
  const page = pages.find((p) => p.id === id);
  return page ? { route: page.id, detail } : { route: "home" };
}

/** True when a project's page opens from this tab. Every project lives on Projects. */
export function projectShownOn(route: Route, projectId: string): boolean {
  return route === "projects" && findProject(projectId) !== undefined;
}

/** True when an in-site link like "#experience/janus-henderson" or "#projects/bondmind" leads to something real. */
export function isValidRoute(href: string): boolean {
  const { route, detail } = parseHash(href);
  if (route === "home") return href === "#" || href === "";
  if (!detail) return true;
  if (route === "experience") return findExperience(detail) !== undefined;
  return projectShownOn(route, detail);
}
