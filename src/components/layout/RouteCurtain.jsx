import { EpEmblem } from '../ui/EpEmblem';
import './RouteCurtain.css';

export function RouteCurtain({ curtainRef }) {
  return (
    <div
      ref={curtainRef}
      className="route-curtain"
      aria-hidden="true"
    >
      <div className="route-curtain__emblem">
        <EpEmblem variant="monogram" size={56} label="" />
      </div>
      <span className="route-curtain__label">Effortless Productions</span>
    </div>
  );
}
