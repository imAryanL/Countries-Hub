import { useState, useEffect } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import CountryList from './Components/CountryList'
import CountryDetail from './Components/CountryDetail'
import CountryDetailRoute from './Components/CountryDetailRoute'
import './App.css'

function App() {
  // Add a new state for available languages
  const [availableLanguages, setAvailableLanguages] = useState([]);
  
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedCountry, setSelectedCountry] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')  // Add this line
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    region: '',
    population: '',
    language: ''
  });

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch('https://restcountries.com/v3.1/all')
        if (!response.ok) {
          throw new Error('Network response was not ok')
        }
        const data = await response.json()
        setCountries(data)
        
        // Extract unique languages from the data
        const languages = new Set();
        data.forEach(country => {
          if (country.languages) {
            Object.values(country.languages).forEach(lang => languages.add(lang));
          }
        });
        setAvailableLanguages(Array.from(languages).sort());
        
        setLoading(false)
      } catch (error) {
        console.error('Error fetching countries:', error)
        setError(error.message)
        setLoading(false)
      }
    }

    fetchCountries()
  }, [])

  const navigate = useNavigate();

  // Update handleCountrySelect to use navigation
  const handleCountrySelect = (country) => {
    navigate(`/country/${country.cca3.toLowerCase()}`);
  }

  // Update the filter function
  const filteredCountries = countries.filter(country => {
    const nameMatch = country.name.common.toLowerCase().includes(searchTerm.toLowerCase());
    const regionMatch = !filters.region || country.region === filters.region;
    const populationMatch = !filters.population || (
      filters.population === 'below100K' ? country.population <= 100000 :
      filters.population === 'below1M' ? country.population <= 1000000 :
      filters.population === 'above1M' ? country.population > 1000000 :
      filters.population === 'above10M' ? country.population > 10000000 :
      filters.population === 'above30M' ? country.population > 30000000 :
      filters.population === 'above50M' ? country.population > 50000000 :
      filters.population === 'above80M' ? country.population > 80000000 :
      filters.population === 'above100M' ? country.population > 100000000 :
      filters.population === 'above500M' ? country.population > 500000000 : true
    );
    const languageMatch = !filters.language || (
      country.languages && Object.values(country.languages).some(lang => 
        lang.toLowerCase().includes(filters.language.toLowerCase())
      )
    );

    return nameMatch && regionMatch && populationMatch && languageMatch;
  });

  return (
    <div className="App">
      <div className={`side-menu ${isFilterOpen ? 'open' : ''}`}>
        <div className="filter-options">
          <div className="filter-header">
            <button 
              className="back-button filter-back-button"
              onClick={() => setIsFilterOpen(false)}
              aria-label="Go back"
            >
              Close Filter
            </button>
            <h3>Filter Countries</h3>
          </div>
          <select 
            value={filters.region}
            onChange={(e) => setFilters({...filters, region: e.target.value})}
          >
            <option value="">All Regions</option>
            <option value="Africa">Africa</option>
            <option value="Americas">Americas</option>
            <option value="Asia">Asia</option>
            <option value="Europe">Europe</option>
            <option value="Oceania">Oceania</option>
          </select>
          <select 
            value={filters.population}
            onChange={(e) => setFilters({...filters, population: e.target.value})}
            style={{ appearance: 'none' }}
          >
            <option value="">All Populations</option>
            <option value="below100K">Below 100,000</option>
            <option value="below1M">Below 1M</option>
            <option value="above1M">Above 1M</option>
            <option value="above10M">Above 10M</option>
            <option value="above30M">Above 30M</option>
            <option value="above50M">Above 50M</option>
            <option value="above80M">Above 80M</option>
            <option value="above100M">Above 100M</option>
            <option value="above500M">Above 500M</option>
          </select>
          <select 
            value={filters.language}
            onChange={(e) => setFilters({...filters, language: e.target.value})}
            style={{ appearance: 'none' }}
          >
            <option value="">All Languages</option>
            {availableLanguages.map(language => (
              <option key={language} value={language}>{language}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="fixed-header">
        <div className="filter-container">
          <button 
            className="filter-button"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            aria-label="Filter countries"
          >
            <div className="hamburger-icon">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>
        </div>
        <h1>Global Countries Hub 🌍🌎🌏</h1>
        <div className="search-container">
          <input
            type="text"
            placeholder="Search for a country..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="student-info">
          <p>Aryan Lakhani</p>
          <p>Z Number- Z23724811</p>
        </div>
      </div>
      <main>
        <Routes>
          <Route 
            path="/" 
            element={
              <CountryList 
                countries={filteredCountries} 
                onSelectCountry={handleCountrySelect}
              />
            } 
          />
          <Route 
            path="/country/:code" 
            element={
              <CountryDetailRoute 
                countries={countries}
              />
            } 
          />
        </Routes>
      </main>
    </div>
  )
}

export default App
