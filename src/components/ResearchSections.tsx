import { SocialIcon } from "./SocialIcon";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { profile } from "../data/site";
import { media } from "../data/media";
import { Reveal, SectionTitle } from "./SectionLayout";
export function HeroSection() {
  return (
    <section id="home" className="hero container" aria-labelledby="hero-name">
      <div className="hero-copy">
        <h1 id="hero-name">Tuan Minh Do</h1>
        <p className="hero-identity">AI Research / Computer Vision</p>
        <p className="hero-affiliation">AI Researcher at FPT QACI · AI undergraduate at FPT University, Da Nang</p>
        <p className="hero-summary">
          My research focuses on computer vision, low-light image enhancement,
          and efficient deep learning. I study reliable visual systems with an
          emphasis on practical deployment.
        </p>
        <div className="hero-buttons">
          <a href="#publications" className="button primary">
            View Publications <ArrowDown size={16} />
          </a>
          {profile.cv && (
            <a href={profile.cv} download className="button text-button">
              Download CV <ArrowDown size={16} />
            </a>
          )}
        </div>
        <div className="hero-socials" aria-label="Professional profiles and email">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <SocialIcon name="github" /> GitHub
          </a>
          {profile.email && (
            <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`}>
              <SocialIcon name="email" /> Email
            </a>
          )}
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <SocialIcon name="linkedin" /> LinkedIn
            </a>
          )}
          {profile.orcid && (
            <a href={profile.orcid} target="_blank" rel="noreferrer" aria-label="ORCID">
              <SocialIcon name="orcid" /> ORCID
            </a>
          )}
        </div>
      </div>
      <div className="hero-portrait">
        <img
          src={media.portrait.src}
          alt="Tuan Minh Do"
          width={media.portrait.width}
          height={media.portrait.height}
          fetchPriority="high"
        />
      </div>
    </section>
  );
}
export function ResearchFocus() {
  // Keep existing navigation and fragment URLs without repeating the introduction.
  return (
    <section id="research" className="sr-only" aria-labelledby="research-focus-title">
      <h2 id="research-focus-title">Research focus</h2>
      <p>Computer vision, low-light image enhancement, and efficient deep learning.</p>
    </section>
  );
}
export function AboutSection() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <Reveal>
          <SectionTitle
            index="05"
            title="Let’s connect."
            label="CONTACT"
          />
          <div className="contact-grid">
            <div>
              <a
                className="button primary"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                Connect on GitHub <ArrowUpRight size={17} />
              </a>
              <div className="optional-links">
                {profile.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    aria-label={`Email ${profile.email}`}
                  >
                    {profile.email}
                    <ArrowUpRight size={14} />
                  </a>
                )}
                {profile.scholar && (
                  <a href={profile.scholar}>Google Scholar</a>
                )}
                {profile.linkedin && (
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                    LinkedIn
                    <ArrowUpRight size={14} />
                  </a>
                )}
                {profile.orcid && (
                  <a href={profile.orcid} target="_blank" rel="noreferrer" aria-label="ORCID">
                    ORCID
                    <ArrowUpRight size={14} />
                  </a>
                )}
                {profile.cv && (
                  <a href={profile.cv} download>
                    Download CV <ArrowDown size={14} />
                  </a>
                )}
              </div>
            </div>
            <div className="about-copy">
              <p>
                I’m building toward a career in AI research and engineering,
                with an emphasis on careful experimentation and efficient
                systems.
              </p>

              <div className="education-summary">
                <h3>Education</h3>
                <p>BSc in Artificial Intelligence · FPT University, Da Nang</p>
                <p>Sep 2023 — Early 2027 (expected) · GPA 8.8/10</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
export function SiteFooter() {
  return (
    <footer className="container footer">
      <a className="footer-brand" href="#home">
        Tuan Minh Do<span>.</span>
      </a>
      <span>© {2026} Tuan Minh Do · Research, made visible.</span>
      <a href="#home">
        Back to top <ArrowRight size={15} className="back-arrow" />
      </a>
    </footer>
  );
}
