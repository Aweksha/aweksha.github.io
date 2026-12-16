import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import TopTicker from "./components/TopTicker";
import SiteHeader from "./components/SiteHeader";
import Intro from "./components/Intro";
import ExperienceScrapbook from "./components/ExperienceScrapbook";
import ExperienceDetail from "./components/ExperienceDetail";
import ContactLinks from "./components/ContactLinks";
import ContactPage from "./components/ContactPage";
import ProjectsPage from "./components/ProjectGrid";
import AcademicPage from "./components/AcademicPage";
import ProjectDetail from "./components/ProjectDetail";
import { profile } from "./data/profile";
import { findExperience } from "./data/experience";
import { findProject } from "./data/projects";
import { pageNumber, pages, type PageId } from "./data/pages";
import { parseHash, projectShownOn } from "./routes";

const currentRoute = () => parseHash(window.location.hash);

/** Where each page was scrolled to, so Back returns you to the same spot on a list. */
const scrollKey = (hash: string) => `scroll:${hash || "#"}`;
function saveScroll(hash: string, top: number) {
  try { sessionStorage.setItem(scrollKey(hash), String(Math.round(top))); } catch { /* storage off: Back just starts at the top */ }
}
function savedScroll(hash: string) {
  try { return Number(sessionStorage.getItem(scrollKey(hash))) || 0; } catch { return 0; }
}
/** History entries we've already shown are tagged, so arriving on a tagged one means the visitor went Back (or Forward). */
const markVisited = () => window.history.replaceState({ ...window.history.state, visited: true }, "");

const pageBodies: Record<PageId, ReactNode> = {
  experience: <ExperienceScrapbook />,
  projects: <ProjectsPage />,
  academic: <AcademicPage />,
  about: (
    <>
      <div className="about-layout">
        <div className="about-aside">
          {profile.photo && <img className="about-photo" src={profile.photo} alt={`${profile.name}`} />}
          <h2>Why I build.</h2>
        </div>
        <div className="about-copy">
          <p>From 2017 to 2022, I organized digital skills classes for women in remote communities in Nepal. We covered Excel, data entry, e-forms, and some Python, and I partnered with companies across Nepali industries so the women I trained could get hired or take on outsourced work.</p>
          <p>That taught me that skills only matter when they lead somewhere real, and that the people who do the hard work deserve the credit for it. I still feel that way about girls who code: when they succeed, it’s their work, not luck.</p>
          <p>Since then I’ve mentored engineering and software teams as a TA at CU Denver and UT Arlington, done AI research, interned in Fixed Income Technology at Janus Henderson, and graduated from UTA in December 2026 with a 4.0 GPA.</p>
          <a className="text-link" href="#experience/nepal">Read about the Nepal work <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div className="about-layout">
        <h2>How I work.</h2>
        <div className="about-copy">
          <p>I like owning a problem from the first messy question to something people actually use: planning it, building it, testing it, and explaining it to the people who depend on it. That’s why I’m looking at both software engineering and project management roles.</p>
          <a className="text-link" href="#projects">See what I’ve built <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div className="about-layout">
        <h2>Get in touch.</h2>
        <div className="about-copy">
          <p>I’m looking for full-time roles starting January 2027. I’d love to hear from you.</p>
          <a className="text-link" href="#contact">Say hello <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </>
  ),
  contact: <ContactPage />,
};

function App() {
  const [route, setRoute] = useState(currentRoute);
  const { route: active, detail } = route;
  const mainRef = useRef<HTMLElement>(null);
  const restoreTo = useRef<number | null>(null);
  const page = pages.find((p) => p.id === active);
  const experience = active === "experience" && detail ? findExperience(detail) : undefined;
  const project = active !== "home" && active !== "experience" && detail && projectShownOn(active, detail) ? findProject(detail) : undefined;

  useEffect(() => {
    let shownHash = window.location.hash;
    markVisited();
    const navigate = () => {
      if (window.location.hash === "#main-content") return;
      saveScroll(shownHash, window.scrollY);
      shownHash = window.location.hash;
      const returning = window.history.state?.visited === true;
      markVisited();
      restoreTo.current = returning ? savedScroll(shownHash) : 0;
      setRoute(currentRoute());
    };
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);

  // Once the new page has rendered: top of the page for a new visit, the old spot after Back. Then move focus to it.
  useLayoutEffect(() => {
    if (restoreTo.current === null) return;
    window.scrollTo({ top: restoreTo.current, behavior: "instant" });
    restoreTo.current = null;
    mainRef.current?.focus({ preventScroll: true });
  }, [route]);

  useEffect(() => {
    const label = experience ? `${experience.role}, ${experience.organization}` : project ? project.title : page?.label;
    document.title = label ? `${label} · ${profile.name}` : `${profile.name} · Computer Science`;
  }, [page, experience, project]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <TopTicker />
      <SiteHeader active={active} />
      <main id="main-content" ref={mainRef} tabIndex={-1} className="page" key={experience?.id ?? project?.id ?? active}>
        {experience ? (
          <ExperienceDetail experience={experience} />
        ) : project && active !== "home" ? (
          <ProjectDetail project={project} tab={active} />
        ) : page ? (
          <section aria-labelledby={`${page.id}-heading`}>
            <p className="eyebrow">{pageNumber(page.id)} / {page.eyebrow}</p>
            <h1 id={`${page.id}-heading`}>{page.label}<span>.</span></h1>
            <p className="page-intro">{page.intro}</p>
            {pageBodies[page.id]}
          </section>
        ) : (
          <Intro />
        )}
      </main>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} {profile.name} · Work, learning & a little curiosity.</span>
        <div className="footer-links">
          <ContactLinks />
          {active === "contact"
            ? <a href="#about">About me <span aria-hidden="true">→</span></a>
            : <a href="#contact">Say hello <span aria-hidden="true">→</span></a>}
        </div>
      </footer>
    </>
  );
}

export default App;
