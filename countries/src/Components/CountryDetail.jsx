import React from "react";
import CountryCharts from "./CountryCharts";

function CountryDetail({ country, onBack, countries }) {
  // Add these calculations
  const getPopulationStats = () => {
    const population = country.population;
    const formattedPop = population.toLocaleString();
    const worldPopulation = 8000000000; // Approximate world population
    const percentage = ((population / worldPopulation) * 100).toFixed(4);
    return `${formattedPop} (${percentage}% of world population)`;
  };

  return (
    <div className="country-detail">
      <button className="back-button" onClick={onBack}>
        Back to List
      </button>
      
      <div className="detail-content">
        <img
          src={country.flags.png}
          alt={`Flag of ${country.name.common}`}
          className="country-flag"
        />
        
        <h2>{country.name.common}</h2>
        <h3>{country.name.official}</h3>
        
        <div className="country-info">
          <div className="info-section">
            <h4>Basic Information</h4>
            <p>Capital: {country.capital}</p>
            <p>Region: {country.region}</p>
            <p>Subregion: {country.subregion}</p>
            <p>Population: {getPopulationStats()}</p>
            <p>Timezones: {country.timezones.join(', ')}</p>
          </div>

          <div className="info-section">
            <h4>Languages & Currency</h4>
            <p>Languages: {Object.values(country.languages || {}).join(', ')}</p>
            <p>Currencies: {
              Object.values(country.currencies || {})
                .map(curr => `${curr.name} (${curr.symbol})`)
                .join(', ')
            }</p>
          </div>

          <div className="info-section">
            <h4>Additional Details</h4>
            <p>Continent: {country.continents.join(', ')}</p>
            <p>Border Countries: {country.borders?.join(', ') || 'None'}</p>
          </div>
        </div>
      </div>
      
      <div className="charts-section">
        <CountryCharts country={country} countries={countries} />
      </div>
    </div>
  );
}

export default CountryDetail;