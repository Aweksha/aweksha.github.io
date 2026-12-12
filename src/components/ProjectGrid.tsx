import { featuredProjects, moreProjectsIn, projectHref, type Project, type ProjectCategory } from "../data/projects";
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

const moreGroups: { category: ProjectCategory; title: string }[] = [
  { category: "projects", title: "More personal projects" },
  { category: "academic", title: "From my classes" },
  { category: "fun", title: "For fun" },
];

/** One line per project: title, what it is, and the course or year. The whole row opens the project. */
function ProjectRow({ project }: { project: Project }) {
  return (
    <li className="project-row is-link">
      <div className="project-row-text">
        <h3><a className="entry-link" href={projectHref(project)}>{project.title}</a></h3>
        <p>{project.blurb}</p>
      </div>
      <p className="project-row-meta">{project.meta}</p>
      <span className="project-row-arrow" aria-hidden="true">→</span>
    </li>
  );
}

/** The Projects tab: the strongest work as full cards, everything else as a compact list. */
function ProjectsPage() {
  return (
    <>
      <ul className="project-grid">
        {featuredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
      </ul>
      {moreGroups.map(({ category, title }) => {
        const items = moreProjectsIn(category);
        if (items.length === 0) return null;
        return (
          <section className="project-more" key={category} aria-labelledby={`more-${category}-heading`}>
            <h2 id={`more-${category}-heading`} className="project-more-title">{title}</h2>
            <ul className="project-rows">{items.map((project) => <ProjectRow key={project.id} project={project} />)}</ul>
          </section>
        );
      })}
    </>
  );
}

export default ProjectsPage;
