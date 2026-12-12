import { coursesIn, credentials, type Course } from "../data/academics";
import { projects as allProjects } from "../data/projects";
import { ProjectCard } from "./ProjectGrid";

function CourseMeta({ course }: { course: Course }) {
  return (
    <p className="course-meta">
      <span className="course-code">{course.code}</span>
      <span>{course.term}</span>
      {course.school && <span>{course.school}</span>}
      {course.inProgress && <span className="course-status">In progress</span>}
    </p>
  );
}

function CourseDetails({ course }: { course: Course }) {
  return (
    <>
      {course.topics && <p className="course-topics">{course.topics}</p>}
      {course.highlight && (
        <p className="course-highlight"><span className="section-label">What I did</span>{course.highlight}</p>
      )}
      {course.related && (
        <a className="project-origin" href={course.related.href}>{course.related.label} <span aria-hidden="true">→</span></a>
      )}
    </>
  );
}

function CourseRows({ items }: { items: Course[] }) {
  return (
    <ul className="course-rows">
      {items.map((course) => (
        <li key={course.code}>
          <details className="course-row">
            <summary>
              <span className="course-code">{course.code}</span>
              <span className="course-title">{course.title}</span>
              <span className="course-term">{course.term}{course.school && ` · ${course.school}`}</span>
              <span className="course-chevron" aria-hidden="true" />
            </summary>
            <div className="course-row-body"><CourseDetails course={course} /></div>
          </details>
        </li>
      ))}
    </ul>
  );
}

/** Credentials, then any class projects, then coursework from most to least relevant. */
function AcademicPage() {
  const upper = coursesIn("upper");
  const current = upper.filter((c) => c.inProgress);
  const completed = upper.filter((c) => !c.inProgress && !c.secondary);
  const more = upper.filter((c) => !c.inProgress && c.secondary);
  const genEds = coursesIn("gened");
  const projects = allProjects.filter((p) => p.category === "academic" || p.course);

  return (
    <div className="academic">
      <section className="credentials" aria-label="Credentials">
        <div className="credential-gpa">
          <p className="credential-number">{credentials.gpa}</p>
          <p className="credential-caption">Cumulative GPA</p>
        </div>
        <div className="credential-degree">
          <p className="section-label">Degree</p>
          <h2>{credentials.degree}</h2>
          <p>{credentials.school}</p>
          <p className="credential-muted">{credentials.graduation}</p>
          <p className="credential-muted">{credentials.transfer}</p>
        </div>
        <div className="credential-honors">
          <p className="section-label">Honors</p>
          <ul>
            {credentials.honors.map((honor) => (
              <li key={honor.name}><strong>{honor.name}</strong><span>{honor.terms}</span></li>
            ))}
          </ul>
        </div>
        {credentials.certifications.length > 0 && (
          <div className="credential-certs">
            <p className="section-label">Certifications</p>
            <ul>
              {credentials.certifications.map((cert) => (
                <li key={cert.name}>
                  <strong>{cert.name}</strong>
                  <span>{cert.issuer} · {cert.date}</span>
                  <a className="project-origin" href={cert.href} target="_blank" rel="noreferrer">View certificate <span aria-hidden="true">↗</span></a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {projects.length > 0 && (
        <section className="course-section" aria-labelledby="academic-projects-heading">
          <h2 id="academic-projects-heading" className="course-section-title">Featured class projects</h2>
          <ul className="project-grid">{projects.map((project) => <ProjectCard key={project.id} project={project} />)}</ul>
        </section>
      )}

      <section className="course-section" aria-labelledby="core-heading">
        <h2 id="core-heading" className="course-section-title">Core coursework</h2>
        <ul className="core-courses">
          {coursesIn("core").map((course) => (
            <li className="core-course" key={course.code}>
              <CourseMeta course={course} />
              <h3>{course.title}</h3>
              {course.topics && <p className="course-topics">{course.topics}</p>}
              {course.highlight && (
                <details className="core-more">
                  <summary>What I did <span className="course-chevron" aria-hidden="true" /></summary>
                  <p>{course.highlight}</p>
                </details>
              )}
              {course.related && (
                <a className="project-origin" href={course.related.href}>{course.related.label} <span aria-hidden="true">→</span></a>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="course-section" aria-labelledby="upper-heading">
        <h2 id="upper-heading" className="course-section-title">Upper-level coursework</h2>
        <p className="course-section-note">Open a course to see what it covered.</p>
        {[{ label: "Currently taking", items: current }, { label: "Completed", items: completed }].map(({ label, items }) => (
          <div className="course-group" key={label}>
            <p className="section-label">{label}</p>
            <CourseRows items={items} />
          </div>
        ))}
        <details className="gened course-more">
          <summary>
            <span>More upper-level coursework</span>
            <span className="gened-count">{more.length} courses</span>
            <span className="course-chevron" aria-hidden="true" />
          </summary>
          <CourseRows items={more} />
        </details>
      </section>

      <section className="course-section" aria-labelledby="foundation-heading">
        <h2 id="foundation-heading" className="course-section-title">Foundations</h2>
        <p className="course-section-note">Lower-level computer science, math, and physics. Open a computing course to see what it covered.</p>
        <ul className="foundation-list">
          {coursesIn("foundation").map((course) => {
            const label = (
              <>
                <span className="course-code">{course.code}</span>
                <span className="course-title">{course.title}</span>
                <span className="course-term">{course.term}{course.school && ` · ${course.school}`}</span>
              </>
            );
            return (
              <li key={course.code}>
                {course.topics ? (
                  <details className="foundation-item">
                    <summary>{label}<span className="course-chevron" aria-hidden="true" /></summary>
                    <div className="foundation-body"><CourseDetails course={course} /></div>
                  </details>
                ) : <div className="foundation-item">{label}</div>}
              </li>
            );
          })}
        </ul>
      </section>

      <details className="gened">
        <summary>
          <span>General education</span>
          <span className="gened-count">{genEds.length} courses</span>
          <span className="course-chevron" aria-hidden="true" />
        </summary>
        <ul className="foundation-list">
          {genEds.map((course) => (
            <li key={course.code}>
              <span className="course-code">{course.code}</span>
              <span className="course-title">{course.title}</span>
              <span className="course-term">{course.inProgress ? "In progress" : course.term}{course.school && ` · ${course.school}`}</span>
            </li>
          ))}
        </ul>
      </details>

    </div>
  );
}

export default AcademicPage;
