import { BrandLogo } from '../ui/BrandLogo';
import './RouteCurtain.css';

export function RouteCurtain({ curtainRef }) {
  return (
    <div
      ref={curtainRef}
      className="route-curtain"
      aria-hidden="true"
    >
      <div className="route-curtain__emblem">
        <BrandLogo height={64} decorative />
      </div>
      <span className="route-curtain__label">Effortless Productions</span>
    </div>
  );
}
