import React from "react";

function CountryList({ countries, onSelectCountry }) {
  return (
    <div className="country-grid">
      {countries.map((country) => (
        <div
          key={country.cca3}
          className="country-card"
          onClick={() => onSelectCountry(country)}
        >
          <img
            src={country.flags.png}
            alt={`Flag of ${country.name.common}`}
            className="country-flag"
          />
          <div className="country-card-content">
            <h2>{country.name.common}</h2>
            <div className="country-card-info">
              <p><strong>Capital:</strong> {country.capital}</p>
              <p><strong>Region:</strong> {country.region}</p>
              <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default CountryList;