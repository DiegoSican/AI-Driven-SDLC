import type { Destination } from '../types/destination';

interface ItineraryPanelProps {
  destination: Destination | null;
  selectedDayIndex: number;
  onSelectDay: (index: number) => void;
}

export default function ItineraryPanel({
  destination,
  selectedDayIndex,
  onSelectDay,
}: ItineraryPanelProps) {
  if (!destination) {
    return (
      <aside className="panel itinerary-panel empty-panel" data-testid="itinerary-panel">
        <p className="eyebrow">Role 1 + Role 2</p>
        <h2>Interactive itinerary</h2>
        <p className="section-copy">
          No destinations match your current search. Try another keyword.
        </p>
      </aside>
    );
  }

  const currentDay = destination.itinerary[selectedDayIndex];

  return (
    <aside className="panel itinerary-panel" data-testid="itinerary-panel">
      <p className="eyebrow">Interactive itinerary</p>
      <h2>{destination.name}</h2>
      <p className="section-copy">{destination.location}</p>

      <div className="chip-row chip-row--tight">
        {destination.tags.map((tag) => (
          <span key={tag} className="chip">
            {tag}
          </span>
        ))}
      </div>

      <div className="day-tabs" role="tablist" aria-label="Travel days">
        {destination.itinerary.map((plan, index) => (
          <button
            key={plan.dayLabel}
            type="button"
            className={`day-tab ${selectedDayIndex === index ? 'day-tab--active' : ''}`}
            onClick={() => onSelectDay(index)}
            role="tab"
            aria-selected={selectedDayIndex === index}
          >
            {plan.dayLabel}
          </button>
        ))}
      </div>

      <div className="day-summary">
        <h3>{currentDay.theme}</h3>
        <p>Plan diseñado para exploración gradual y experiencia premium.</p>
      </div>

      <div className="activity-list">
        {currentDay.activities.map((activity) => (
          <article key={`${currentDay.dayLabel}-${activity.time}`} className="activity-item">
            <div className="activity-time">{activity.time}</div>
            <div>
              <h4>{activity.title}</h4>
              <p>{activity.description}</p>
            </div>
          </article>
        ))}
      </div>
    </aside>
  );
}