import { getAllCountries } from "./services/country-service";
import { useState, useEffect } from "react";

export default function App() {
  const [filter, setFilter] = useState("");
  const [countries, setCountries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const filteredCountries = countries
    .sort((a, b) => a.name.localeCompare(b.name))
    .filter((country) =>
      country.name.toLowerCase().includes(filter.toLowerCase() ?? "")
    );

  useEffect(() => {
    async function fetchCountries() {
      const letters = await getAllCountries();
      setCountries(letters);
      setIsLoading(false);
    }
    fetchCountries();
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">Country Selection</h1>
      </header>
      <div data-testid="dropdown" className="dropdown-container">
        <SearchInput filter={filter} onSearch={(value) => setFilter(value)} />
        {isLoading ? (
          <p className="loading-text">Loading countries...</p>
        ) : (
          <CountryList
            countries={filteredCountries}
            onFavorite={(country) => {
              setCountries((prev) =>
                prev.map((c) =>
                  c.code === country.code
                    ? { ...c, favorite: !c.favorite }
                    :  c 
                )
              );
            }}
          />
        )}
      </div>
    </div>
  );
}

function CountryList({ countries, onFavorite }) {
  return (
    <ul className="country-list">
      {countries.map((country) => (
        <li
          key={country.code}
          data-testid="dropdown-item"
          className="country-item"
        >
          {country.name} {country.favorite ? "⭐️" : ""}
          <button onClick={() => onFavorite(country)}>
            {country.favorite ? "Un-star" : "Star"}
          </button>
        </li>
      ))}
    </ul>
  );
}

function SearchInput({ filter, onSearch }) {
  const [inputValue, setInputValue] = useState(filter);

  const handleChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    onSearch(value);
  };

  return (
    <input
      type="text"
      data-testid="filter"
      placeholder="Enter country name"
      value={inputValue}
      onChange={handleChange}
      className="country-input"
    />
  );
}
