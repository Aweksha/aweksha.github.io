import { experienceHref, experiencesRecentFirst } from "../data/experience";
import CompactTags from "./CompactTags";

/** The overview: one small box per role. Each box opens the role's own page. */
function ExperienceScrapbook() {
  return (
    <ul className="experience-grid">
      {experiencesRecentFirst.map((experience) => (
        <li className="experience-card is-link" key={experience.id}>
          <p className="experience-card-meta">
            <span>{experience.dateLabel}</span>
            <span>{experience.location}</span>
          </p>
          <h2><a className="entry-link" href={experienceHref(experience)}>{experience.role}</a></h2>
          <p className="organization">{experience.organization}</p>
          <p className="experience-card-summary">{experience.summary}</p>
          <CompactTags tags={experience.tags} max={3} />
          <span className="entry-more" aria-hidden="true">Read more <span>→</span></span>
        </li>
      ))}
    </ul>
  );
}

export default ExperienceScrapbook;
