interface SearchBarProps {
  query: string;
  recentSearches: string[];
  onChange: (value: string) => void;
  onRecentSearchClick: (value: string) => void;
}

export default function SearchBar({
  query,
  recentSearches,
  onChange,
  onRecentSearchClick,
}: SearchBarProps) {
  return (
    <section className="panel search-panel">
      <p className="eyebrow">Role 2 · Frontend</p>
      <h2>Search destinations</h2>
      <p className="section-copy">
        Busca por ciudad, país, categoría o tags. La grilla se actualiza en tiempo real.
      </p>

      <div className="search-input-wrap">
        <input
          id="destination-search"
          data-testid="destination-search"
          className="search-input"
          type="text"
          placeholder="Where do you want to travel?"
          value={query}
          onChange={(event) => onChange(event.target.value)}
          aria-label="Search destinations"
        />
      </div>

      <div className="recent-searches">
        <span className="recent-label">Recent searches:</span>
        <div className="chip-row">
          {recentSearches.map((item) => (
            <button
              key={item}
              type="button"
              className="chip chip-button"
              onClick={() => onRecentSearchClick(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}