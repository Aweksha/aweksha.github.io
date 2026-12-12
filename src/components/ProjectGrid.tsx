import type { ReactNode } from "react";
import { projectHref, projectsIn, type Project, type ProjectCategory } from "../data/projects";
import CompactTags from "./CompactTags";

/**
 * One small project card: what it is, a few tools, and "Read more".
 * The whole card opens the project's own page, where the details live.
 * A live site link stays on the card so people can try it straight away.
 */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <li className="project-card is-link">
      {project.image
        ? <img className="project-image" src={project.image.src} alt="" loading="lazy" />
        : <div className="project-image project-image--placeholder" aria-hidden="true"><span>{project.title}</span></div>}
      <div className="project-body">
        {(project.meta || project.status) && (
          <div className="project-meta">
            {project.meta && <p className="section-label">{project.meta}</p>}
            {project.status && <p className="project-status">{project.status}</p>}
          </div>
        )}
        <h2><a className="entry-link" href={projectHref(project)}>{project.title}</a></h2>
        <p className="project-summary">{project.blurb}</p>
        <CompactTags tags={project.tags} />
        <div className="card-footer">
          <span className="entry-more" aria-hidden="true">Read more <span>→</span></span>
          {project.links?.live && (
            <a className="card-live" href={project.links.live} target="_blank" rel="noreferrer">
              Try it <span aria-hidden="true">↗</span><span className="visually-hidden"> (opens {project.title} in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </li>
  );
}

/** Project cards for one tab, or `empty` when that tab has none yet. */
function ProjectGrid({ category, empty }: { category: ProjectCategory; empty: ReactNode }) {
  const items = projectsIn(category);
  if (items.length === 0) return <>{empty}</>;

  return (
    <ul className="project-grid">
      {items.map((project) => <ProjectCard key={project.id} project={project} />)}
    </ul>
  );
}

export default ProjectGrid;
