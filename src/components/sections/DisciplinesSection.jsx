import { siteContent } from '../../data/siteContent';
import { Eyebrow } from '../ui/Eyebrow';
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
            <h2
              id="disciplines-heading"
              className="disciplines__heading"
              data-reveal="up"
            >
              {heading}
            </h2>
          </div>
          <p className="disciplines__count" data-reveal="up">
            {String(items.length).padStart(2, '0')} Disciplines
          </p>
        </div>

        <ol className="disciplines__list">
          {items.map((item) => (
            <li
              key={item.index}
              className={`discipline-row discipline-row--${item.treatment}`}
              data-reveal="up"
            >
              <span className="discipline-row__index">{item.index}</span>
              {item.treatment === 'horizon' && (
                <span className="discipline-row__rule" aria-hidden="true" />
              )}
              <h3 className="discipline-row__title">{item.title}</h3>
              <span className="discipline-row__axis">{item.axis}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
