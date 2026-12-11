import { experienceHref, experiences } from "../data/experience";
import { pageNumber, pages, type PageId } from "../data/pages";
import { projectHref, projectsIn, type Project } from "../data/projects";
import ToolTags from "./ToolTags";

const linkLabels = { live: "Live site", code: "Code", video: "Watch demo" } as const;

/** The page at #<tab>/<project-id>: everything about one project. `tab` is the tab it was opened from. */
function ProjectDetail({ project, tab }: { project: Project; tab: PageId }) {
  const tabPage = pages.find((p) => p.id === tab)!;
  const origin = project.experience ? experiences.find((e) => e.id === project.experience) : undefined;
  const siblings = projectsIn(project.category);
  const index = siblings.indexOf(project);
  const previous = siblings[index - 1];
  const next = siblings[index + 1];
  const links = (Object.keys(linkLabels) as (keyof typeof linkLabels)[]).filter((kind) => project.links?.[kind]);

  return (
    <article aria-labelledby="project-detail-heading">
      <a className="back-link" href={`#${tab}`}><span aria-hidden="true">←</span> {tabPage.label}</a>
      <p className="eyebrow">{pageNumber(tab)} / {project.meta ?? tabPage.eyebrow}</p>
      <h1 id="project-detail-heading" className="detail-title">{project.title}<span>.</span></h1>
      {project.status && <p className="project-status detail-status">{project.status}</p>}

      {links.length > 0 && (
        <div className="project-links detail-links">
          {links.map((kind) => (
            <a key={kind} className={kind === "live" ? "button-primary" : "button-secondary"} href={project.links![kind]} target="_blank" rel="noreferrer">
              {linkLabels[kind]} <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          ))}
        </div>
      )}

      <div className="detail-layout">
        <dl className="detail-facts">
          {project.meta && <div><dt>When</dt><dd>{project.meta}</dd></div>}
          {project.course && <div><dt>Course</dt><dd><a className="text-inline" href="#academic">{project.course}</a></dd></div>}
          {origin && <div><dt>From</dt><dd><a className="text-inline" href={experienceHref(origin)}>{origin.role}, {origin.organization}</a></dd></div>}
          <div>
            <dt>Built with {project.toolNotes && <span className="tool-hint">Tap one to see how I used it</span>}</dt>
            <dd><ToolTags tags={project.tags} notes={project.toolNotes} /></dd>
          </div>
        </dl>

        <div className="detail-body">
          <p className="detail-lead">{project.summary}</p>
          {project.highlights && (
            <section aria-labelledby="highlights-heading">
              <h2 id="highlights-heading" className="section-label">What I did</h2>
              <ul className="entry-bullets">{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
          )}
          {project.image && <img className="detail-image" src={project.image.src} alt={project.image.alt} loading="lazy" />}
        </div>
      </div>

      <nav className="detail-pager" aria-label={`More from ${pages.find((p) => p.id === project.category)?.label}`}>
        {previous ? (
          <a href={projectHref(previous)}>
            <span className="section-label"><span aria-hidden="true">←</span> Previous</span>
            <span className="pager-title">{previous.title}</span>
          </a>
        ) : <span />}
        {next && (
          <a className="pager-older" href={projectHref(next)}>
            <span className="section-label">Next <span aria-hidden="true">→</span></span>
            <span className="pager-title">{next.title}</span>
          </a>
        )}
      </nav>
    </article>
  );
}

export default ProjectDetail;
