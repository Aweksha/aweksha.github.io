import { useState, type FocusEvent, type FormEvent } from "react";
import ContactLinks from "./ContactLinks";
import { contactLinks, profile } from "../data/profile";

type Field = "name" | "email" | "message";

/** What's wrong with a field, phrased as how to fix it. Empty string means it's fine. */
const problems: Record<Field, (value: string) => string> = {
  name: (value) => (value ? "" : "Add your name so I know who to reply to."),
  email: (value) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "Enter an email like jane@company.com"),
  message: (value) => (value ? "" : "Add a short message so I know what this is about."),
};
const fields = Object.keys(problems) as Field[];

/** The site has no backend, so "sending" opens the visitor's email app with everything filled in. */
function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [checked, setChecked] = useState<Set<Field>>(new Set());
  const [composed, setComposed] = useState(false);
  const hasElsewhere = contactLinks.some((link) => !link.href.startsWith("mailto:"));

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const valueOf = (form: HTMLFormElement, field: Field) => String(new FormData(form).get(field) ?? "").trim();

  // Errors appear once a field has been left or the form submitted, then update as the visitor types.
  const recheck = (form: HTMLFormElement, only: Set<Field>) => {
    const next: Partial<Record<Field, string>> = {};
    for (const field of only) next[field] = problems[field](valueOf(form, field));
    setErrors(next);
    return next;
  };

  const onLeave = (event: FocusEvent<HTMLFormElement>) => {
    const field = (event.target as Element).getAttribute("name") as Field;
    if (!fields.includes(field)) return;
    const now = new Set(checked).add(field);
    setChecked(now);
    recheck(event.currentTarget, now);
  };

  const onInput = (event: FormEvent<HTMLFormElement>) => {
    if (checked.has((event.target as Element).getAttribute("name") as Field)) recheck(event.currentTarget, checked);
  };

  const compose = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const all = new Set(fields);
    setChecked(all);
    const found = recheck(form, all);
    const firstBad = fields.find((field) => found[field]);
    if (firstBad) {
      form.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
      return;
    }
    const name = valueOf(form, "name");
    const replyTo = valueOf(form, "email");
    const topic = String(new FormData(form).get("topic") ?? "");
    const message = valueOf(form, "message");
    const subject = `${topic} — from ${name}`;
    const body = `${message}\n\n— ${name}\nReply to: ${replyTo}`;
    setComposed(true);
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  /** aria wiring for a field that can show an error. */
  const errorProps = (field: Field) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  });
  const errorText = (field: Field) => errors[field] && <span className="field-error" id={`${field}-error`}>{errors[field]}</span>;

  return (
    <div className="contact-layout">
      <div className="contact-direct">
        <p className="section-label">Write to me directly</p>
        <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
        <button type="button" className={`button-secondary copy-button${copied ? " is-copied" : ""}`} onClick={copyEmail} aria-live="polite">
          {copied && (
            <svg className="copy-check" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5 6.5 12 13 4.5" /></svg>
          )}
          {copied ? "Copied to clipboard" : "Copy email address"}
        </button>
        {hasElsewhere && (
          <>
            <p className="section-label contact-elsewhere">Elsewhere</p>
            <ContactLinks skipEmail />
          </>
        )}
      </div>

      <form className="contact-form" onSubmit={compose} onBlur={onLeave} onInput={onInput} noValidate>
        <p className="section-label">Or leave a note</p>
        <div className="field">
          <label htmlFor="contact-name">Your name <span className="field-required">(required)</span></label>
          <input id="contact-name" name="name" autoComplete="name" placeholder="Jane Doe" required {...errorProps("name")} />
          {errorText("name")}
        </div>
        <div className="field">
          <label htmlFor="contact-email">Your email <span className="field-required">(required)</span></label>
          <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="jane@company.com" required {...errorProps("email")} />
          {errorText("email")}
        </div>
        <div className="field">
          <label htmlFor="contact-topic">What’s it about?</label>
          <select id="contact-topic" name="topic" defaultValue="Job opportunity">
            <option>Job opportunity</option>
            <option>Project or collaboration</option>
            <option>Just saying hi</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="contact-message">Message <span className="field-required">(required)</span></label>
          <textarea id="contact-message" name="message" rows={6} placeholder="Hi Aweksha, …" required {...errorProps("message")} />
          {errorText("message")}
        </div>
        <button type="submit" className="button-primary">Write the email <span aria-hidden="true">→</span></button>
        <p className="form-note">This opens your email app with your note ready to send.</p>
        {/* Nothing is sent from here, so this says what should have happened rather than claiming success. */}
        <p className="form-success" role="status">
          {composed && (
            <>
              <svg className="copy-check" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5 6.5 12 13 4.5" /></svg>
              Your email app should open with this note. If it didn’t, copy my address above.
            </>
          )}
        </p>
      </form>
    </div>
  );
}

export default ContactPage;
