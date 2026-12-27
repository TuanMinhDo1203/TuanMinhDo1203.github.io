import { FileDown } from "lucide-react";
import { profile } from "../data/site";
import { media } from "../data/media";
import { SocialIcon } from "./SocialIcon";

function ProfileLinks() {
  return (
    <div className="profile-links" aria-label="Professional profiles and email">
      {profile.email && (
        <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`}>
          <SocialIcon name="email" /> Email
        </a>
      )}
      {profile.cv && (
        <a href={profile.cv} download>
          <FileDown size={16} aria-hidden="true" /> Download CV
        </a>
      )}
      <a href={profile.github} target="_blank" rel="noreferrer">
        <SocialIcon name="github" /> GitHub
      </a>
      {profile.scholar && (
        <a href={profile.scholar} target="_blank" rel="noreferrer">
          <SocialIcon name="scholar" /> Google Scholar
        </a>
      )}
      {profile.linkedin && (
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          <SocialIcon name="linkedin" /> LinkedIn
        </a>
      )}
      {profile.orcid && (
        <a href={profile.orcid} target="_blank" rel="noreferrer">
          <SocialIcon name="orcid" /> ORCID
        </a>
      )}
    </div>
  );
}

export function HeroSection() {
  return (
    <section id="home" className="hero container" aria-labelledby="hero-name">
      <div className="hero-copy">
        <div className="hero-heading">
          <h1 id="hero-name">{profile.name}</h1>
          <p className="hero-affiliation">AI Researcher, FPT QACI</p>
        </div>
        <p>
          I am an AI researcher at FPT Quantum AI & Cyber Security Institute
          (QACI), mentored by{" "}
          <a
            href="https://sites.google.com/site/mtanpham89/home"
            target="_blank"
            rel="noreferrer"
          >
            Minh-Tan Pham
          </a>
          , and an Artificial Intelligence undergraduate at FPT University, Da
          Nang, where I conduct academic research under the guidance of
          Thi-Thu-Hong Phan.
        </p>
        <p id="research">
          My current research focuses on embodied AI, autonomous aerial
          systems, and reliable visual perception, with particular interests in
          agent evaluation and benchmarking. My previous research spans
          low-light image enhancement, computer vision datasets, document
          intelligence, and efficient deep learning.
        </p>
        <ProfileLinks />
      </div>
      <div className="hero-portrait">
        <img src={media.portrait.src} alt="Tuan Minh Do" width={media.portrait.width}
          height={media.portrait.height} fetchPriority="high" />
      </div>
    </section>
  );
}

export function NewsSection() {
  return (
    <section id="news" className="section container">
      <h2>News</h2>
      <ul className="news-list">
        <li><time>Dec 2026</time><span>Paper <a href="#publication-small-dataset">SMALL: A Smartphone Multi-Device Dataset for Low-Light Image Enhancement</a> accepted to Data in Brief (Scopus Q1).</span></li>
        <li><time>Dec 2026</time><span>Joined FPT QACI as an AI Researcher in the Frontier Innovators Program.</span></li>
        <li><time>2026</time><span>Received the <a href="#publication-python-ocr">3rd Best Research Paper Award at APWeb-WAIM</a>.</span></li>
        <li><time>2026</time><span>Received the 1st Runner-up Presentation Award at SoICT Summer School on Edge AI.</span></li>
        <li><time>2025</time><span>Received the <a href="#publication-red-river-forecasting">Best Paper Award at MEDES</a>.</span></li>
      </ul>
    </section>
  );
}

export function EducationSection() {
  return (
    <section id="education" className="section container">
      <h2>Education</h2>
      <div className="education-summary">
        <strong>BSc in Artificial Intelligence · FPT University, Da Nang</strong>
        <p>Sep 2023 — Early 2027 (expected) · GPA 8.8/10</p>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section id="contact" className="section container">
      <h2>Contact</h2>
      <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
      <ProfileLinks />
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="container footer">
      <span>© 2026 Tuan Minh Do</span>
      <a href="#home">Back to top ↑</a>
    </footer>
  );
}
