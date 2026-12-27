import { experience, skillGroups } from "../data/experience";
import type { Experience } from "../types/content";
import { Reveal, SectionTitle } from "./SectionLayout";

function ExperienceGroup({
  heading,
  items,
}: {
  heading: string;
  items: Experience[];
}) {
  return (
    <div className="experience-group">
      <h3 className="eyebrow experience-group-heading">{heading}</h3>
      <div className="experience-list">
        {items.map((item) => (
          <Reveal className="experience-item" key={item.organization}>
            <div className="experience-identity">
              {item.logo && (
                <div
                  className={`company-logo ${item.role === "Undergraduate AI Researcher" ? "university-research-logo" : ""}`}
                >
                  <img
                    src={item.logo}
                    alt={item.organization}
                    width="100"
                    height="80"
                    loading="lazy"
                  />
                </div>
              )}
              <p className="mono">{item.period}</p>
              <h4>{item.organization}</h4>
            </div>
            <div className="experience-body">
              <h5>{item.role}</h5>
              {item.contributions.length === 0 && <p>{item.summary}</p>}
              {item.contributions.length > 0 && (
                <ul>
                  {item.contributions.map((text) => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export function ExperienceSection() {
  const researchItems = experience.filter((item) => item.track === "research");
  const industryItems = experience.filter((item) => item.track === "industry");
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <Reveal>
          <SectionTitle
            index="02"
            title="Experience"
            label="RESEARCH IN PRACTICE"
          />
        </Reveal>
        <ExperienceGroup heading="RESEARCH EXPERIENCE" items={researchItems} />
        <ExperienceGroup heading="INDUSTRY EXPERIENCE" items={industryItems} />
        <div className="expertise-section">
          <h3 className="eyebrow">RESEARCH COMPETENCIES</h3>
          <div className="expertise-grid">
            {skillGroups.map((group) => (
              <article className="expertise-card" key={group.label}>
                <h4>{group.label}</h4>
                <p className="expertise-tools">{group.tools}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
