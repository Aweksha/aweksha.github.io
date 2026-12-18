/**
 * src/data/profile.ts
 *
 * Who the site is about and how to get in touch. Links with an empty href
 * are not rendered, so fill these in as they're ready.
 */

export type ProfileLink = { label: string; href: string };

const email = "awekshaghimire15@gmail.com";

export const profile = {
  name: "Aweksha Ghimire",
  email,
  firstName: "Aweksha",
  status: "Open to full-time roles",
  statusDetail: "Starting January 2027",
  /** A photo of you for the About page. Put it in /public, e.g. "/aweksha.jpg". Empty hides it. */
  photo: "",
  links: [
    { label: "Email", href: `mailto:${email}` },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aweksha/" },
    { label: "GitHub", href: "https://github.com/Aweksha" },
    { label: "Résumé", href: "/resume.pdf" }, // the Software Engineering version
  ] satisfies ProfileLink[],
  /** The "What I'm looking for" strip under the home hero. Pairs with an empty value are hidden. */
  lookingFor: [
    { label: "Roles", value: "Software engineering · Project management" },
    { label: "Interests", value: "Fintech, data, full-stack" },
    { label: "Location", value: "Arlington, TX" }, // from the résumé header
    { label: "Start", value: "January 2027" },
  ],
  /** One line under that strip, shortened from About's "How I work". */
  howIWork: "I like owning a problem from the first messy question to something people actually use: planning it, building it, testing it, and explaining it.",
};

export const contactLinks = profile.links.filter((link) => link.href);

export function isExternal(href: string) {
  return /^https?:\/\//.test(href) || href.endsWith(".pdf");
}
