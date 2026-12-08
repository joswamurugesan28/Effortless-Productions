import { siteContent } from '../../data/siteContent';
import { Eyebrow } from '../ui/Eyebrow';
import { HairlineRule } from '../ui/HairlineRule';
import './PhilosophySection.css';

export function PhilosophySection() {
  const { id, eyebrow, statement, subStatement, pillars } =
    siteContent.philosophy;

  return (
    <section
      id={id}
      className="philosophy"
      aria-labelledby="philosophy-statement"
    >
      <div className="container philosophy__inner">
        <Eyebrow data-reveal="up">{eyebrow}</Eyebrow>

        <h2
          id="philosophy-statement"
          className="philosophy__statement"
          data-reveal="up"
        >
          {statement}
        </h2>

        <HairlineRule data-reveal="rule" />

        <div className="philosophy__footer">
          <blockquote className="philosophy__sub" data-reveal="up">
            {subStatement}
          </blockquote>

          <ul className="philosophy__pillars" aria-label="Creative pillars">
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
