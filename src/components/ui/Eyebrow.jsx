import './Eyebrow.css';

export function Eyebrow({ children, className = '', ...props }) {
  return (
    <p className={`eyebrow ${className}`.trim()} {...props}>
      {children}
    </p>
  );
}
