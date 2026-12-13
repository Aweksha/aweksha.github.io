import ContactLinks from "./ContactLinks";
import { CredentialsStrip } from "./Credentials";
import { ExperienceCard } from "./ExperienceScrapbook";
import { ProjectCard } from "./ProjectGrid";
import { profile } from "../data/profile";
import { experiences } from "../data/experience";
import { findProject, type Project } from "../data/projects";

/** The work shown on the home page, best first. */
const featuredRoles = experiences.filter((e) => e.featured);
const featuredProjects = ["reality-gap", "bondmind"].map(findProject).filter((p): p is Project => p !== undefined);

function Intro() {
  return (
    <>
      <section className="intro" aria-labelledby="intro-heading">
        <p className="status"><span className="status-dot" aria-hidden="true" />{profile.status}<span className="status-detail"> · {profile.statusDetail}</span></p>
        <h1 id="intro-heading">Hi, I’m {profile.firstName}<span>.</span> I build <span className="nowrap">full-stack</span> and <em>fintech</em> software.</h1>
        <p className="page-intro">
          I graduated from UT Arlington in December 2026 with a 4.0 GPA in computer science.
          As a Fixed Income Technology intern at <a href="#experience/janus-henderson">Janus Henderson</a>, I built a C# tool that migrated an acquired firm’s research into structured records, and presented its design to the whole technology org.
          Since then I’ve built <a href="#projects/bondmind">bondMIND</a>, a bond pricing app checked against QuantLib, and <a href="#projects/reality-gap">The REALity Gap</a>, a home-affordability planner.
        </p>
        <p className="page-intro intro-looking">I’m looking for software engineering and project management roles starting January 2027.</p>
        <div className="intro-actions">
          <a className="button-primary" href="#projects">See my projects <span aria-hidden="true">→</span></a>
          <a className="button-secondary" href="#contact">Get in touch</a>
          <ContactLinks className="link-row link-row--buttons" skipEmail />
        </div>
      </section>

      <section className="home-section" aria-labelledby="home-credentials-heading">
        <h2 id="home-credentials-heading" className="home-section-title">Credentials</h2>
        <div>
          <CredentialsStrip />
          <a className="text-link" href="#academic">See all coursework <span aria-hidden="true">→</span></a>
        </div>
      </section>

      {featuredRoles.length > 0 && (
        <section className="home-section" aria-labelledby="home-experience-heading">
          <h2 id="home-experience-heading" className="home-section-title">Experience</h2>
          <div>
            <ul className="experience-grid home-grid">
              {featuredRoles.map((experience) => <ExperienceCard key={experience.id} experience={experience} />)}
            </ul>
            <a className="text-link" href="#experience">All experience <span aria-hidden="true">→</span></a>
          </div>
        </section>
      )}

      <section className="home-section" aria-labelledby="home-projects-heading">
        <h2 id="home-projects-heading" className="home-section-title">Projects</h2>
        <div>
          <ul className="project-grid home-grid">
            {featuredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
          </ul>
          <a className="text-link" href="#projects">All projects <span aria-hidden="true">→</span></a>
        </div>
      </section>
    </>
  );
}

export default Intro;
