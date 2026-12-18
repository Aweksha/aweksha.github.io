import { useState } from "react";
import { featuredProjects, moreProjectsIn, projectHref, type Project, type ProjectCategory } from "../data/projects";
import CompactTags from "./CompactTags";

const Placeholder = ({ project }: { project: Project }) => (
  <div className="project-image project-image--placeholder" aria-hidden="true"><span>{project.title}</span></div>
);

/**
 * A lazy-loaded screenshot. A soft shimmer holds its place while it loads, then the image fades in,
 * in the same box, so nothing shifts. If it fails, the gradient placeholder takes over.
 */
function ProjectImage({ project }: { project: Project }) {
  const [state, setState] = useState<"loading" | "loaded" | "failed">("loading");
  if (!project.image || state === "failed") return <Placeholder project={project} />;
  return (
    <div className="project-image project-shot" data-state={state}>
      <img
        src={project.image.src}
        alt=""
        loading="lazy"
        ref={(img) => { if (img?.complete && img.naturalWidth > 0) setState("loaded"); }}
        onLoad={() => setState("loaded")}
        onError={() => setState("failed")}
      />
    </div>
  );
}

/** "Code" and "Live demo", for whichever links the project has. They sit above the card's whole-card link. */
function CardLinks({ project }: { project: Project }) {
  const links = [
    { label: "Code", href: project.links?.code },
    { label: "Live demo", href: project.links?.live },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));
  if (links.length === 0) return null;
  return (
    <span className="card-links">
      {links.map((link) => (
        <a key={link.label} className="card-live" href={link.href} target="_blank" rel="noreferrer">
          {link.label} <span aria-hidden="true">↗</span><span className="visually-hidden"> for {project.title} (opens in a new tab)</span>
        </a>
      ))}
    </span>
  );
}

/**
 * One project card: what it is, one line of proof, a few tools, and "Read more".
 * The whole card opens the project's own page, where the details live.
 */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <li className="project-card is-link">
      <ProjectImage project={project} />
      <div className="project-body">
        {(project.meta || project.status) && (
          <div className="project-meta">
            {project.meta && <p className="section-label">{project.meta}</p>}
            {project.status && <p className="project-status">{project.status}</p>}
          </div>
        )}
        <h2><a className="entry-link" href={projectHref(project)}>{project.title}</a></h2>
        <p className="project-summary">{project.blurb}</p>
        {project.proof && <p className="card-proof">{project.proof}</p>}
        <CompactTags tags={project.tags} />
        <div className="card-footer">
          <span className="entry-more" aria-hidden="true">Read more <span>→</span></span>
          <CardLinks project={project} />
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
