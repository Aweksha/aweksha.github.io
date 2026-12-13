import { credentials } from "../data/academics";

function CertificationList() {
  return (
    <ul>
      {credentials.certifications.map((cert) => (
        <li key={cert.name}>
          <strong>{cert.name}</strong>
          <span>{cert.issuer} · {cert.date}</span>
          <a className="project-origin" href={cert.href} target="_blank" rel="noreferrer">View certificate <span aria-hidden="true">↗</span></a>
        </li>
      ))}
    </ul>
  );
}

/** The full credentials card at the top of Academic Work. */
export function CredentialsCard() {
  return (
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
          <CertificationList />
        </div>
      )}
    </section>
  );
}

/** A slim version for the home page: GPA, degree, honors, and certificates at a glance. */
export function CredentialsStrip() {
  return (
    <div className="credentials-strip">
      <div className="strip-gpa">
        <p className="credential-number">{credentials.gpa}</p>
        <p className="credential-caption">Cumulative GPA</p>
      </div>
      <div className="strip-degree">
        <h3>{credentials.degree}</h3>
        <p>{credentials.school}</p>
        <p className="credential-muted">{credentials.graduation}</p>
      </div>
      <div className="strip-honors">
        <p className="section-label">Honors</p>
        <ul>
          {credentials.honors.map((honor) => (
            <li key={honor.name}><strong>{honor.name}</strong> <span>{honor.terms}</span></li>
          ))}
        </ul>
      </div>
      {credentials.certifications.length > 0 && (
        <div className="credential-certs strip-certs">
          <p className="section-label">Certifications</p>
          <CertificationList />
        </div>
      )}
    </div>
  );
}
