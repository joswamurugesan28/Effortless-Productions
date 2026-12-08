import { siteContent } from '../../data/siteContent';
import { Eyebrow } from '../ui/Eyebrow';
import { HairlineRule } from '../ui/HairlineRule';
import { EpEmblem } from '../ui/EpEmblem';
import { KineticText } from '../ui/KineticText';
import './PhilosophySection.css';

export function PhilosophySection() {
  const { id, eyebrow, title, statement, subStatement } =
    siteContent.studio.philosophy;
  const pillars = siteContent.studio.exploration.pillars.slice(0, 3);

  return (
    <section
      id={id}
      className="philosophy"
      aria-labelledby="philosophy-statement"
    >
      <div className="philosophy__watermark" aria-hidden="true">
        <EpEmblem variant="monogram" size={260} monochrome label="" />
      </div>

      <div className="container philosophy__inner">
        <Eyebrow data-reveal="up">
          {eyebrow} — {title}
        </Eyebrow>

        <KineticText
          as="h2"
          id="philosophy-statement"
          text={statement}
          mode="words"
          className="philosophy__statement"
        />

        <HairlineRule data-reveal="rule" />

        <div className="philosophy__footer">
          <blockquote className="philosophy__sub" data-reveal="up">
            {subStatement}
          </blockquote>

          <ul className="philosophy__pillars" aria-label="Core studio ideals">
            {pillars.map((pillar, idx) => (
              <li key={pillar} className="philosophy__pillar" data-reveal="up">
                <span className="philosophy__pillar-index">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{pillar}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
