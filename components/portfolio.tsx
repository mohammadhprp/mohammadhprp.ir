"use client";

import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { FaGithub, FaLinkedin, FaMapMarkerAlt } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { HiOutlineCodeBracket, HiOutlineEnvelope, HiOutlineXMark, HiOutlineFlag, HiOutlineCommandLine, HiOutlineArrowDownTray, HiOutlineLockClosed, HiOutlinePuzzlePiece } from "react-icons/hi2";
import { ThemeToggle } from "@/components/theme-toggle";

const sections = ["intro", "work", "projects", "notes"] as const;
type Section = (typeof sections)[number];

const projects = [
  { name: "BAM", description: "A fast, native download manager.", url: "https://github.com/mohammadhprp/bam", image: "/images/atelier/projects/bam.png", icon: HiOutlineArrowDownTray },
  { name: "Vault", description: "A native Bitwarden client.", url: "https://github.com/mohammadhprp/vault", image: "/images/atelier/projects/vault.png", icon: HiOutlineLockClosed },
  { name: "IDE", description: "A lightweight code viewer and editor.", url: "https://github.com/mohammadhprp/ide", icon: HiOutlineCodeBracket },
  { name: "Emberwild", description: "A little living world to explore or simply watch.", url: "https://github.com/mohammadhprp/emberwild", image: "/images/atelier/projects/emberwild.png", icon: HiOutlinePuzzlePiece },
  { name: "System Prompt", description: "Shared workflows for coding agents.", url: "https://github.com/mohammadhprp/system-prompt", icon: HiOutlineCommandLine },
  { name: "IP-to-country flag", description: "A small open-source Filament table extension.", url: "https://github.com/mohammadhprp/filament-ip-to-country-flag-column", icon: HiOutlineFlag },
];

const career = [
  { name: "Golrang Ventures", title: "Senior Back-end Developer", dates: "Jan 2026 – Present", url: "https://golrangventures.com/", logo: "/images/atelier/golrang-ventures.png" },
  { name: "Tavana Store", title: "Senior Back-end Developer", dates: "Sep 2024 – Jan 2026", url: "https://www.linkedin.com/company/101454404/", logo: "/images/atelier/companies/tavana-logo.png" },
  { name: "Kamva", title: "Back-end Developer", dates: "Aug 2023 – Sep 2024", url: "https://www.linkedin.com/company/4857969/", logo: "/images/atelier/companies/kamva-logo.png" },
  { name: "Online Taviz", title: "Co-Founder, Software Engineer", dates: "Jul 2021 – Aug 2023", url: "https://onlinetaviz.ir/", logo: "/images/atelier/companies/taviz-logo.png" },
  { name: "Ponisha", title: "Full-stack Developer", dates: "Oct 2019 – Apr 2021", url: "https://www.linkedin.com/company/2491445/", logo: "/images/atelier/companies/ponisha-logo.png" },
];

const headings: Record<Section, string> = { intro: "About me", work: "Work", projects: "Projects", notes: "Notes" };

function getSection(): Section | null {
  const hash = window.location.hash.slice(1);
  return sections.find((section) => section === hash) ?? null;
}

function subscribeToSection(callback: () => void) {
  window.addEventListener("hashchange", callback);
  window.addEventListener("popstate", callback);
  return () => {
    window.removeEventListener("hashchange", callback);
    window.removeEventListener("popstate", callback);
  };
}

function Location() {
  return (
    <p className="atelier-location">
      <FaMapMarkerAlt aria-hidden="true" className="location-icon" />
      <span>Tehran</span>
    </p>
  );
}

function Employer() {
  return (
    <a className="atelier-link icon-link employer-link" href="https://golrangventures.com/" target="_blank" rel="noopener noreferrer">
      <Image src="/images/atelier/golrang-ventures.png" alt="" width={25} height={25} unoptimized />
      <span>Golrang Ventures</span>
    </a>
  );
}

function ContactLinks() {
  return (
    <p className="contact-line">
      <span className="contact-lead">Reach out on</span>
      <a className="atelier-link icon-link" href="https://x.com/mohammadhprp" target="_blank" rel="noopener noreferrer"><FaXTwitter aria-hidden="true" /><span>Twitter</span></a>
      <span className="muted-dot" aria-hidden="true">·</span>
      <a className="atelier-link icon-link" href="mailto:mohammadhprp@gmail.com"><HiOutlineEnvelope aria-hidden="true" /><span>Email</span></a>
      <span className="muted-dot" aria-hidden="true">·</span>
      <a className="atelier-link icon-link" href="https://www.linkedin.com/in/mohammadhprp/" target="_blank" rel="noopener noreferrer"><FaLinkedin aria-hidden="true" className="linkedin-icon" /><span>LinkedIn</span></a>
      <span className="muted-dot" aria-hidden="true">·</span>
      <a className="atelier-link icon-link" href="https://github.com/mohammadhprp" target="_blank" rel="noopener noreferrer"><FaGithub aria-hidden="true" /><span>GitHub</span></a>
    </p>
  );
}

function ProjectList() {
  return (
    <ul className="project-list portfolio-projects">
      {projects.map(({ name, description, url, image, icon: Icon }) => (
        <li key={name}>
          <a className="project-row" href={url} target="_blank" rel="noopener noreferrer">
            {image ? <Image className="project-icon" src={image} alt="" width={36} height={36} unoptimized /> : <Icon className="project-icon fallback-project-icon" aria-hidden="true" />}
            <span><span className="atelier-link project-name">{name}</span><span className="project-description">{description}</span></span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function closeSection() {
  window.history.replaceState(null, "", window.location.pathname + window.location.search);
  window.dispatchEvent(new Event("hashchange"));
}

function SectionPanel({ section }: { section: Section | null }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (section && !dialog.open) dialog.showModal();
    if (!section && dialog.open) dialog.close();
  }, [section]);

  return (
    <dialog ref={ref} className="atelier-dialog" aria-labelledby="panel-title"
      onCancel={(event) => { event.preventDefault(); closeSection(); }}
      onClick={(event) => { if (event.target === event.currentTarget) closeSection(); }}>
      {section && <div className="panel-inner" key={section}>
        <header className="panel-header">
          <div><p className="panel-eyebrow">mohammad / {section}</p><h2 id="panel-title">{headings[section]}</h2></div>
          <button type="button" className="panel-close" aria-label="Close panel" onClick={closeSection}><HiOutlineXMark aria-hidden="true" /></button>
        </header>
        <div className="panel-content">
          {section === "intro" && <><p>I&apos;m Mohammad, a software engineer who enjoys understanding how things work and making useful things.</p><p>I spend my time building, learning, and sharing what I discover. Usually with a cup of coffee nearby.</p></>}
          {section === "work" && <>
            <p>A few steps along the way.</p>
            <ol className="career-timeline">
              {career.map(({ name, title, dates, url, logo }) => <li key={name}>
                <div className="career-company">
                  <Image src={logo} alt="" width={38} height={38} unoptimized />
                  <div><a className="atelier-link" href={url} target="_blank" rel="noopener noreferrer">{name}</a><p className="career-role">{title}</p><p className="career-date">{dates}</p></div>
                </div>
              </li>)}
            </ol>
            <p className="panel-footnote"><a className="atelier-link" href="https://www.linkedin.com/in/mohammadhprp/" target="_blank" rel="noopener noreferrer">Full experience on LinkedIn</a></p>
          </>}
          {section === "projects" && <><p>Things I&apos;ve built out of curiosity, and tools I use myself.</p><ProjectList /><p className="panel-footnote"><a className="atelier-link" href="https://github.com/mohammadhprp?tab=repositories" target="_blank" rel="noopener noreferrer">Explore more on GitHub ↗</a></p></>}
          {section === "notes" && <>
            <p>Always learning. Perpetually in beta.</p>
            <pre className="note-code" aria-label="Always learning code snippet"><code><span className="code-comment">{`// keep the curiosity running
`}</span><span className="code-keyword">while</span>{` (curious) {
  `}<span className="code-function">read</span>{`();
  `}<span className="code-function">build</span>{`();
  `}<span className="code-function">share</span>{`();
}`}</code></pre>
            <p className="panel-footnote"><a className="atelier-link" href="https://www.worldprogramming.org/posts/i-think-ai-coding-tools-need-a-shared-framework-adi4fk" target="_blank" rel="noopener noreferrer">I Think AI Coding Tools Need a Shared Framework</a></p>
          </>}
        </div>
      </div>}
    </dialog>
  );
}

export function Portfolio() {
  const section = useSyncExternalStore(subscribeToSection, getSection, () => null);
  return (
    <div className="atelier-shell">
      <div className="atelier-banner" aria-hidden="true" />
      <a className="skip-link" href="#content">Skip to content</a>
      <main id="content" className="atelier-main" data-section="intro">
        <article className="atelier-copy">
          <header className="identity">
            <h1>Mohammad</h1>
            <p className="subtitle">Software engineer <span className="muted-dot">·</span> always learning</p>
            <Location />
          </header>
          <div className="intro-description">
            <p>I build reliable backend systems, developer tools, and intelligent software.</p>
            <p>Currently at <Employer />.</p>
          </div>
          <ContactLinks />
        </article>
      </main>
      <footer className="atelier-footer">
        <nav className="atelier-nav" aria-label="Portfolio sections">
          <a href="#intro" className="coffee-link" aria-label="About me"><Image src="/images/atelier/coffee.png" alt="" width={31} height={40} unoptimized /></a>
          <span className="muted-dot nav-divider" aria-hidden="true">·</span>
          {sections.map((name, index) => <span className="nav-item" key={name}>
            {index > 0 && <span className="muted-dot nav-divider" aria-hidden="true">·</span>}
            <a href={`#${name}`} aria-haspopup="dialog" aria-current={(section ?? "intro") === name ? "page" : undefined}>{name}</a>
          </span>)}
        </nav>
        <ThemeToggle />
      </footer>
      <SectionPanel section={section} />
    </div>
  );
}
