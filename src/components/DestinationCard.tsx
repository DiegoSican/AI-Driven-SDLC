import type { Destination } from '../types/destination';

interface DestinationCardProps {
  destination: Destination;
  selected: boolean;
  onSelect: (destination: Destination) => void;
}

export default function DestinationCard({
  destination,
  selected,
  onSelect,
}: DestinationCardProps) {
  return (
    <article
      className={`destination-card ${selected ? 'destination-card--selected' : ''}`}
    >
      <button
        type="button"
        className="destination-card__button"
        onClick={() => onSelect(destination)}
        aria-pressed={selected}
      >
        <img
          className="destination-card__image"
          src={destination.heroImage}
          alt={destination.name}
        />

        <div className="destination-card__overlay">
          <span className="chip chip--solid">{destination.category}</span>
        </div>

        <div className="destination-card__body">
          <div className="destination-card__top">
            <div>
              <h3>{destination.name}</h3>
              <p>{destination.country}</p>
            </div>
            {selected && <span className="status-badge">Selected</span>}
          </div>

          <p className="destination-card__description">{destination.description}</p>

          <div className="chip-row">
            {destination.tags.map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </button>
    </article>
  );
}