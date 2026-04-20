import { useEffect, useMemo, useState } from 'react';
import DestinationCard from './components/DestinationCard';
import ItineraryPanel from './components/ItineraryPanel';
import SearchBar from './components/SearchBar';
import { destinations } from './data/destinations';
import type { Destination } from './types/destination';

const roleCards = [
  {
    role: 'Architect',
    description:
      'Define stack, estructura de carpetas, root component en src/App.tsx y layout responsive.',
  },
  {
    role: 'Frontend',
    description:
      'Implementa la búsqueda, cards de destinos, panel interactivo de itinerario y glassmorphism.',
  },
  {
    role: 'QA',
    description:
      'Revisa estados vacíos, accesibilidad, responsive behavior, exports y compatibilidad con el grader.',
  },
];

export function App() {
  const [query, setQuery] = useState('');
  const [selectedDestinationId, setSelectedDestinationId] = useState<number | null>(
    destinations[0]?.id ?? null
  );
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'Prague',
    'Kyoto',
    'Antigua Guatemala',
  ]);

  const filteredDestinations = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return destinations;
    }

    return destinations.filter((destination) => {
      const searchableText = [
        destination.name,
        destination.country,
        destination.location,
        destination.category,
        destination.description,
        ...destination.tags,
      ]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    });
  }, [query]);

  useEffect(() => {
    if (filteredDestinations.length === 0) {
      setSelectedDestinationId(null);
      return;
    }

    const currentStillExists = filteredDestinations.some(
      (destination) => destination.id === selectedDestinationId
    );

    if (!currentStillExists) {
      setSelectedDestinationId(filteredDestinations[0].id);
    }
  }, [filteredDestinations, selectedDestinationId]);

  useEffect(() => {
    setSelectedDayIndex(0);
  }, [selectedDestinationId]);

  const selectedDestination =
    filteredDestinations.find((destination) => destination.id === selectedDestinationId) ??
    filteredDestinations[0] ??
    null;

  const handleSelectDestination = (destination: Destination) => {
    setSelectedDestinationId(destination.id);
    setSelectedDayIndex(0);

    setRecentSearches((prev) => {
      const next = [destination.name, ...prev.filter((item) => item !== destination.name)];
      return next.slice(0, 4);
    });
  };

  const handleRecentSearchClick = (value: string) => {
    setQuery(value);
  };

  return (
    <div className="page" data-testid="app-root">
      <div className="app-shell">
        <section className="hero panel">
          <div>
            <p className="eyebrow">Challenge Lab · AI-Driven SDLC</p>
            <h1>TraveLens</h1>
            <p className="hero-copy">
              Busca destinos, selecciona uno y explora un itinerario interactivo de 3 días
              con una interfaz responsive y enfoque role-based prompting.
            </p>
          </div>

          <div className="hero-stats">
            <div className="stat-card">
              <span>Destinations</span>
              <strong>{destinations.length}</strong>
            </div>
            <div className="stat-card">
              <span>Visible results</span>
              <strong>{filteredDestinations.length}</strong>
            </div>
            <div className="stat-card">
              <span>Roles applied</span>
              <strong>3</strong>
            </div>
          </div>
        </section>

        <SearchBar
          query={query}
          recentSearches={recentSearches}
          onChange={setQuery}
          onRecentSearchClick={handleRecentSearchClick}
        />

        <div className="content-grid">
          <section className="panel">
            <div className="section-head">
              <div>
                <p className="eyebrow">Responsive destination search</p>
                <h2>Explore destinations</h2>
              </div>
            </div>

            {filteredDestinations.length === 0 ? (
              <div className="empty-panel">
                <h3>No destinations found</h3>
                <p>Try another city, country, category, or tag.</p>
              </div>
            ) : (
              <div className="destinations-grid" data-testid="destinations-grid">
                {filteredDestinations.map((destination) => (
                  <DestinationCard
                    key={destination.id}
                    destination={destination}
                    selected={selectedDestination?.id === destination.id}
                    onSelect={handleSelectDestination}
                  />
                ))}
              </div>
            )}
          </section>

          <ItineraryPanel
            destination={selectedDestination}
            selectedDayIndex={selectedDayIndex}
            onSelectDay={setSelectedDayIndex}
          />
        </div>

        <section className="panel">
          <div className="section-head">
            <div>
              <p className="eyebrow">AI-Driven SDLC roles</p>
              <h2>Evidence of role-based prompting</h2>
            </div>
          </div>

          <div className="roles-grid">
            {roleCards.map((item) => (
              <article key={item.role} className="role-card">
                <h3>{item.role}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;