import { Fragment, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { profile } from "../data/profile";
import { pages } from "../data/pages";
import { useTheme, type Theme } from "../theme";

/**
 * A small hanging lamp. Lit in light mode, off with a faint violet outline at night.
 * Each press gives the cord one short tug; the glow itself fades in CSS.
 */
function ThemeToggle({ theme, onToggle, className }: { theme: Theme; onToggle: () => void; className: string }) {
  const [tugs, setTugs] = useState(0);
  return (
    <button
      type="button"
      className={`theme-toggle ${className}`}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to night mode"}
      onClick={() => { setTugs((n) => n + 1); onToggle(); }}
    >
      <svg className="lamp" viewBox="0 0 40 40" aria-hidden="true">
        {/* A new key restarts the tug animation on every press. */}
        <g key={tugs} className={tugs > 0 ? "lamp-hang is-tugging" : "lamp-hang"}>
          <line className="lamp-cord" x1="20" y1="0" x2="20" y2="13" />
          <circle className="lamp-glow lamp-glow--outer" cx="20" cy="24" r="11" />
          <circle className="lamp-glow" cx="20" cy="24" r="7" />
          <path className="lamp-shade" d="M15.5 13h9l3.5 8h-16z" />
          <circle className="lamp-bulb" cx="20" cy="24" r="3" />
        </g>
      </svg>
    </button>
  );
}

/**
 * Name, nav, and the light/night toggle.
 * Desktop: a soft pill glides to the hovered or current link, leading edge first.
 * Below 1000px: a Menu button opens the nav, scaling out from the button.
 * After 80px of scrolling the header turns into a floating rounded bar.
 */
function SiteHeader({ active }: { active: string }) {
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [floating, setFloating] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const pillAt = useRef<{ left: number; right: number } | null>(null);

  useEffect(() => {
    const close = () => setMenuOpen(false);
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, []);

  useEffect(() => {
    const onScroll = () => setFloating(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /** Slide the pill to a link (or fade it out). The edge in the direction of travel moves first. */
  const movePill = (link: HTMLElement | null | undefined) => {
    const pill = pillRef.current;
    const nav = navRef.current;
    if (!pill || !nav) return;
    if (!link) {
      pill.style.opacity = "0";
      pillAt.current = null;
      return;
    }
    const left = link.offsetLeft - 12;
    const right = nav.clientWidth - (link.offsetLeft + link.offsetWidth) - 12;
    const from = pillAt.current;
    const lead = "260ms var(--ease-out)";
    const trail = "340ms var(--ease-out) 40ms";
    pill.style.transition = !from
      ? "opacity 200ms var(--ease-out)"
      : left > from.left
        ? `right ${lead}, left ${trail}, opacity 200ms var(--ease-out)`
        : `left ${lead}, right ${trail}, opacity 200ms var(--ease-out)`;
    pill.style.left = `${left}px`;
    pill.style.right = `${right}px`;
    pill.style.opacity = "1";
    pillAt.current = { left, right };
  };

  const currentLink = () => navRef.current?.querySelector<HTMLElement>('a[data-pill][aria-current="page"]');

  useEffect(() => {
    const reset = () => { pillAt.current = null; movePill(currentLink()); };
    reset();
    document.fonts?.ready.then(reset);
    window.addEventListener("resize", reset);
    return () => window.removeEventListener("resize", reset);
  }, [active]);

  const pillTarget = (event: { target: EventTarget }) => (event.target as HTMLElement).closest<HTMLElement>("a[data-pill]");
  const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };

  return (
    <header className="site-header" data-menu-open={menuOpen} data-floating={floating}>
      <a className="wordmark" href="#" aria-current={active === "home" ? "page" : undefined}>{profile.name}<span aria-hidden="true">.</span></a>
      <ThemeToggle theme={theme} onToggle={toggle} className="theme-toggle--mobile" />
      <button
        type="button"
        className="menu-toggle"
        aria-expanded={menuOpen}
        aria-controls="site-nav"
        onClick={() => setMenuOpen((open) => !open)}
        onKeyDown={closeOnEscape}
      >
        <span className="menu-icon" aria-hidden="true" />
        {menuOpen ? "Close" : "Menu"}
      </button>
      <nav
        id="site-nav"
        ref={navRef}
        aria-label="Main navigation"
        onClick={(event) => { if ((event.target as HTMLElement).closest("a")) setMenuOpen(false); }}
        onKeyDown={closeOnEscape}
        onMouseOver={(event) => { const link = pillTarget(event); if (link) movePill(link); }}
        onMouseLeave={() => movePill(currentLink())}
        onFocus={(event) => { const link = pillTarget(event); if (link) movePill(link); }}
        onBlur={(event) => { if (!navRef.current?.contains(event.relatedTarget as Node)) movePill(currentLink()); }}
      >
        <span className="nav-pill" ref={pillRef} aria-hidden="true" />
        {pages.map((p) => (
          <Fragment key={p.id}>
            {p.id === "contact" && <ThemeToggle theme={theme} onToggle={toggle} className="theme-toggle--desktop" />}
            <a href={`#${p.id}`} data-pill={p.id === "contact" ? undefined : ""} aria-current={active === p.id ? "page" : undefined}>
              {p.label}
            </a>
          </Fragment>
        ))}
      </nav>
    </header>
  );
}

export default SiteHeader;
