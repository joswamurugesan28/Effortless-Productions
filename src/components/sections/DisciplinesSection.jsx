import { siteContent } from '../../data/siteContent';
import { Eyebrow } from '../ui/Eyebrow';
import { KineticText } from '../ui/KineticText';
import './DisciplinesSection.css';

export function DisciplinesSection() {
  const { id, eyebrow, heading, items } = siteContent.disciplines;

  return (
    <section
      id={id}
      className="disciplines"
      aria-labelledby="disciplines-heading"
    >
      <div className="container">
        <div className="disciplines__header">
          <div className="disciplines__heading-wrap">
            <Eyebrow data-reveal="up">{eyebrow}</Eyebrow>
            <KineticText
              as="h2"
              id="disciplines-heading"
              text={heading}
              mode="words"
              className="disciplines__heading"
            />
          </div>
          <p className="disciplines__count" data-reveal="up">
            {String(items.length).padStart(2, '0')} Disciplines
          </p>
        </div>
      </div>

      <div className="disciplines__pin">
        <ol className="disciplines__track">
          {items.map((item) => (
            <li
              key={item.index}
              className={`discipline-plate discipline-plate--${item.treatment}`}
            >
              <div className="discipline-plate__top">
                <span className="discipline-plate__index">{item.index}</span>
                <span className="discipline-plate__axis">{item.axis}</span>
              </div>

              {item.treatment === 'horizon' && (
                <span className="discipline-plate__rule" aria-hidden="true" />
              )}

              <h3 className="discipline-plate__title">{item.title}</h3>
            </li>
          ))}
        </ol>

        <div className="disciplines__progress" aria-hidden="true">
          <div className="disciplines__progress-bar" />
        </div>
      </div>
    </section>
  );
}
