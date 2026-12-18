import { experienceHref, experiencesForOverview, type Experience } from "../data/experience";
import CompactTags from "./CompactTags";

/** One box per role, opening the role's own page. Featured roles get a wide card. */
export function ExperienceCard({ experience }: { experience: Experience }) {
  return (
    <li className={`experience-card is-link${experience.featured ? " is-featured" : ""}`}>
      <p className="experience-card-meta">
        <span>{experience.dateLabel}</span>
        <span>{experience.location}</span>
      </p>
      <h2><a className="entry-link" href={experienceHref(experience)}>{experience.role}</a></h2>
      <p className="organization">{experience.organization}</p>
      <p className="experience-card-summary">{experience.blurb ?? experience.summary}</p>
      {experience.proof && <p className="card-proof">{experience.proof}</p>}
      <CompactTags tags={experience.tags} max={experience.featured ? 6 : 3} />
      <span className="entry-more" aria-hidden="true">Read more <span>→</span></span>
    </li>
  );
}

function ExperienceScrapbook() {
  return (
    <ul className="experience-grid">
      {experiencesForOverview.map((experience) => <ExperienceCard key={experience.id} experience={experience} />)}
    </ul>
  );
}

export default ExperienceScrapbook;
