import './KineticText.css';

export function KineticText({
  as: Component = 'span',
  text,
  mode = 'words',
  className = '',
  id,
  reveal = 'kinetic',
}) {
  const tokens = mode === 'chars' ? Array.from(text) : text.split(' ');

  return (
    <Component
      id={id}
      className={`kinetic-text ${className}`.trim()}
      data-reveal={reveal}
    >
      <span className="sr-only">{text}</span>
      <span className="kinetic-text__visual" aria-hidden="true">
        {tokens.map((token, idx) => (
          <span key={`${token}-${idx}`} className="kinetic-word-mask">
            <span className="kinetic-word">
              {token === ' ' ? '\u00A0' : token}
              {mode === 'words' && idx < tokens.length - 1 ? '\u00A0' : ''}
            </span>
          </span>
        ))}
      </span>
    </Component>
  );
}
