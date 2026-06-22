import { getAllCountries } from "./services/country-service";


export default function App() {
const isLoading = false;



  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">Country Selection</h1>
      </header>
      <div data-testid="dropdown" className="dropdown-container">
        <SearchInput  />
        {isLoading ? (
          <p className="loading-text">Loading countries...</p>
        ) : (
          <CountryList/>
        )}
      </div>
    </div>
  );
}

function CountryList() {
  return (
    <ul className="country-list">
      <li>Lista de paises</li>
    </ul>
  );
}

function SearchInput() {



  return (
    <input
      type="text"
      data-testid="filter"
      placeholder="Enter country name"
      className="country-input"
    />
  );
}
