import { awards } from "../data/awards";
import { media, awardGallery } from "../data/media";
import { ResearchFigure } from "./ResearchFigure";
import { SectionTitle } from "./SectionLayout";

const chronologicalAwards = [...awards].sort(
  (a, b) => Number(b.year ?? b.period?.slice(-4)) - Number(a.year ?? a.period?.slice(-4)),
);

export function HonorsSection() {
  return (
    <section id="honors" className="section honors-section">
      <div className="container">
        <SectionTitle title="Honors & distinctions" />
        <div className="honor-list">
          {chronologicalAwards.map((award) => (
            <article className="honor-card" key={award.venue}>
              <span className="honor-date">{award.year ?? award.period}</span>
              <div>
                <h3 className="honor-title">
                  {award.publicationId ? (
                    <a href={`#publication-${award.publicationId}`}>{award.title}</a>
                  ) : (
                    award.title
                  )}
                  <span className="honor-venue"> · {award.venue}</span>
                </h3>
                {award.distinctions && (
                  <p className="honor-note">
                    {award.distinctions.map((distinction, index) => (
                      <span key={distinction}>
                        {index > 0 && " · "}<span>{distinction}</span>
                      </span>
                    ))}
                  </p>
                )}
                {award.terms && (
                  <ul className="honor-terms">
                    {award.terms.map((term) => <li key={term}>{term}</li>)}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
        <div className="award-moments">
          <div className="award-gallery" aria-label="Award and academic event photos">
            {[media.apweb, media.top100, media.soict, ...awardGallery].map((image) => (
              <ResearchFigure key={image.src} image={image} thumbnail />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
