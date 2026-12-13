import { courseGroups, coursesIn, credentials, type Course } from "../data/academics";
import { projectHref, projectsForCourse } from "../data/projects";

function CourseMeta({ course }: { course: Course }) {
  return (
    <p className="course-meta">
      <span className="course-code">{course.code}</span>
      <span>{course.term}</span>
      {course.school && <span>{course.school}</span>}
    </p>
  );
}

/** "Built: Restaurant Data Analysis", linking to each project made in this class. */
function CourseBuilt({ course }: { course: Course }) {
  const built = projectsForCourse(course.code);
  if (built.length === 0) return null;
  return (
    <p className="course-built">
      <span>Built:</span>
      {built.map((project, i) => (
        <span key={project.id}>{i > 0 && ", "}<a href={projectHref(project)}>{project.title}</a></span>
      ))}
    </p>
  );
}

function CourseDetails({ course }: { course: Course }) {
  return (
    <>
      {course.topics && <p className="course-topics">{course.topics}</p>}
      <CourseBuilt course={course} />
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
              <span className="course-title">
                {course.title}
                {projectsForCourse(course.code).map((project) => <span className="course-built-hint" key={project.id}>Built: {project.title}</span>)}
              </span>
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

/** A course I built something in or have a story about: shown as a card. */
const hasWork = (course: Course) => Boolean(course.highlight) || projectsForCourse(course.code).length > 0;

function CourseCard({ course }: { course: Course }) {
  return (
    <li className="core-course">
      <CourseMeta course={course} />
      <h3>{course.title}</h3>
      {course.topics && <p className="course-topics">{course.topics}</p>}
      <CourseBuilt course={course} />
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
  );
}

/** Compact list for the collapsed groups. Courses with a catalog description open to show it. */
function FoundationList({ items }: { items: Course[] }) {
  return (
    <ul className="foundation-list">
      {items.map((course) => {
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
  );
}

/** Credentials, then coursework from most to least relevant, with what I built in each class. */
function AcademicPage() {
  const open = courseGroups.filter((group) => !group.collapsed);
  const collapsed = courseGroups.filter((group) => group.collapsed);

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


      {open.map((group) => {
        const items = coursesIn(group.id);
        const cards = items.filter(hasWork);
        const rows = items.filter((course) => !hasWork(course));
        return (
          <section className="course-section" aria-labelledby={`${group.id}-heading`} key={group.id}>
            <h2 id={`${group.id}-heading`} className="course-section-title">{group.title}</h2>
            <p className="course-section-note">{group.description}</p>
            {cards.length > 0 && <ul className="core-courses">{cards.map((course) => <CourseCard course={course} key={course.code} />)}</ul>}
            {rows.length > 0 && <div className="course-group"><CourseRows items={rows} /></div>}
          </section>
        );
      })}

      <div className="course-extras">
        {collapsed.map((group) => {
          const items = coursesIn(group.id);
          return (
            <details className="gened" key={group.id}>
              <summary>
                <span>{group.title}</span>
                <span className="gened-count">{items.length} courses</span>
                <span className="course-chevron" aria-hidden="true" />
              </summary>
              <p className="course-extras-note">{group.description}</p>
              <FoundationList items={items} />
            </details>
          );
        })}
      </div>
    </div>
  );
}

export default AcademicPage;
