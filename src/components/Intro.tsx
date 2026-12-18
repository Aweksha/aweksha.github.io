import { Fragment, useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import ContactLinks from "./ContactLinks";
import { parseHash } from "../routes";
import { CredentialsStrip } from "./Credentials";
import { ExperienceCard } from "./ExperienceScrapbook";
import { ProjectCard } from "./ProjectGrid";
import { profile } from "../data/profile";
import { experiences } from "../data/experience";
import { findProject, homeProjects, projectHref, projectsInPageOrder, type Project } from "../data/projects";

/** The work shown on the home page, best first. */
const featuredRoles = experiences.filter((e) => e.featured);
const otherProjects = projectsInPageOrder.filter((p) => !p.featured);

/**
 * Desktop only: two screenshots in small browser frames, the back one tilted.
 * Decoration, so it's hidden from screen readers and skipped by Tab; a click still opens the project.
 */
const heroShots = ["bondmind", "reality-gap"].map(findProject).filter((p): p is Project => Boolean(p?.image));

function HeroShots() {
  return (
    <div className="hero-shots" aria-hidden="true">
      {heroShots.map((project) => (
        <a key={project.id} className="hero-shot" href={projectHref(project)} tabIndex={-1}>
          <span className="hero-shot-bar"><i /><i /><i /></span>
          <img src={project.image!.src} alt="" />
        </a>
      ))}
    </div>
  );
}

/** What I'm after, at a glance, plus one line on how I work. Pairs without a value stay hidden. */
function LookingFor() {
  const pairs = profile.lookingFor.filter((pair) => pair.value);
  return (
    <div className="looking-for">
      <dl>
        {pairs.map((pair) => (
          <div key={pair.label}><dt>{pair.label}</dt><dd>{pair.value}</dd></div>
        ))}
      </dl>
      <p>{profile.howIWork}</p>
    </div>
  );
}

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The headline reveal only plays when the site is first opened on the home page, never on later visits to it. */
let headlineRevealed = parseHash(window.location.hash).route !== "home";

/** One word per mask, so each line can rise from behind its own clip. */
const headlineWords: ReactNode[] = [
  "Hi,", "I’m", <Fragment key="name">{profile.firstName}<span className="period">.</span></Fragment>,
  "I", "build", <span key="stack" className="nowrap">full-stack</span>, "and", <em key="fintech">fintech</em>, "software.",
];

function Headline() {
  const ref = useRef<HTMLHeadingElement>(null);

  // Before the first paint: number each word by the line it landed on, then let CSS stagger the lines.
  useLayoutEffect(() => {
    const heading = ref.current;
    if (headlineRevealed || !heading) return;
    headlineRevealed = true;
    if (prefersReducedMotion()) return;
    const words = [...heading.querySelectorAll<HTMLElement>(".word")];
    const lineTops = [...new Set(words.map((word) => word.offsetTop))].sort((a, b) => a - b);
    for (const word of words) word.style.setProperty("--line", String(lineTops.indexOf(word.offsetTop)));
    heading.classList.add("is-revealing");
  }, []);

  return (
    <h1 id="intro-heading" ref={ref}>
      {headlineWords.map((word, i) => (
        <Fragment key={i}>{i > 0 && " "}<span className="word"><span>{word}</span></span></Fragment>
      ))}
    </h1>
  );
}

/** "See my projects" leans toward a nearby cursor, and its label a little further. Fine pointers only, never with reduced motion. */
function useMagnetic<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reach = 48;
    const pull = 0.2;
    const most = 6;
    const clamp = (value: number) => Math.max(-most, Math.min(most, value));
    let frame = 0;
    const follow = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = el.getBoundingClientRect();
        const near = event.clientX > box.left - reach && event.clientX < box.right + reach && event.clientY > box.top - reach && event.clientY < box.bottom + reach;
        el.style.setProperty("--mx", `${near ? clamp((event.clientX - box.left - box.width / 2) * pull) : 0}px`);
        el.style.setProperty("--my", `${near ? clamp((event.clientY - box.top - box.height / 2) * pull) : 0}px`);
      });
    };
    window.addEventListener("pointermove", follow, { passive: true });
    return () => {
      window.removeEventListener("pointermove", follow);
      cancelAnimationFrame(frame);
    };
  }, []);
  return ref;
}

function Intro() {
  const magnetRef = useMagnetic<HTMLAnchorElement>();
  return (
    <>
      <section className="intro" aria-labelledby="intro-heading">
        <div className="hero">
          <div className="hero-text">
            <p className="status"><span className="status-dot" aria-hidden="true" />{profile.status}<span className="status-detail"> · {profile.statusDetail}</span></p>
            <Headline />
            <p className="page-intro">
              I graduated from UT Arlington with a 4.0 GPA.
              As a <a href="#experience/janus-henderson">Janus Henderson</a> intern, I built a C# tool that moved an acquired firm’s research into structured records.
              I’ve also built <a href="#projects/bondmind">bondMIND</a>, a bond pricing app checked against QuantLib, and <a href="#projects/reality-gap">The REALity Gap</a>, a home-affordability planner.
            </p>
            <div className="intro-actions">
              <a className="button-primary magnetic" href="#projects" ref={magnetRef}><span className="magnetic-label">See my projects <span aria-hidden="true">→</span></span></a>
              <a className="button-secondary" href="#contact">Get in touch</a>
              <ContactLinks className="link-row link-row--buttons" skipEmail />
            </div>
          </div>
          <HeroShots />
        </div>
        <LookingFor />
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
          <ul className="project-grid home-grid home-flagships">
            {homeProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
          </ul>
          <p className="also-built">
            <span>Also built:</span>{" "}
            {otherProjects.map((project, i) => (
              <Fragment key={project.id}>{i > 0 && <span aria-hidden="true"> · </span>}<a href={projectHref(project)}>{project.title}</a></Fragment>
            ))}
            <a className="also-built-all" href="#projects">All projects <span aria-hidden="true">→</span></a>
          </p>
        </div>
      </section>
    </>
  );
}

export default Intro;
