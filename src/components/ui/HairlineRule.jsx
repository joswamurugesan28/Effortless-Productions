import './HairlineRule.css';

export function HairlineRule({ className = '', ...props }) {
  return <hr className={`hairline-rule ${className}`.trim()} {...props} />;
}
