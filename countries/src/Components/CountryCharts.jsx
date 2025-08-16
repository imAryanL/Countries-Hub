import React, { useState } from "react";  // Add useState import
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie,
  CartesianGrid, XAxis, YAxis, Tooltip,
  Legend, ResponsiveContainer
} from "recharts";

function CountryCharts({ country, countries }) {
  const [populationChartType, setPopulationChartType] = useState('line');
  const [languageChartType, setLanguageChartType] = useState('bar');

  if (!country || !countries || countries.length === 0) {
    return <div>Loading chart data...</div>;
  }

  const getPopulationData = () => {
    // Debug country data
    console.log('Current country data:', {
      name: country.name.common,
      borders: country.borders,
      cca3: country.cca3
    });

    // For non-island countries, process neighbors
    if (country.borders && country.borders.length > 0) {
      const neighbors = country.borders.map(borderCode => {
        // Debug neighbor lookup
        console.log('Looking for neighbor with code:', borderCode);
        const neighbor = countries.find(c => c.cca3 === borderCode);
        
        if (neighbor) {
          console.log('Found neighbor:', neighbor.name.common);
          return {
            name: neighbor.name.common,
            population: neighbor.population,
            isSelected: false
          };
        }
        console.log('No neighbor found for code:', borderCode);
        return null;
      }).filter(Boolean);

      console.log('Found neighbors:', neighbors);

      return [
        {
          name: country.name.common,
          population: country.population,
          isSelected: true
        },
        ...neighbors
      ];
    }

    // For island nations or countries without borders
    console.log(`${country.name.common} has no borders`);
    return [{
      name: country.name.common,
      population: country.population,
      isSelected: true
    }];
  };

  const getLanguageData = () => {
    // Filter countries by the same region
    const regionalCountries = countries.filter(c => 
      c.region === country.region
    );

    const languageCounts = {};
    regionalCountries.forEach(c => {
      if (c.languages) {
        Object.values(c.languages).forEach(lang => {
          languageCounts[lang] = (languageCounts[lang] || 0) + 1;
        });
      }
    });

    return Object.entries(languageCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([name, count]) => ({
        name,
        count
      }));
  };

  const populationData = getPopulationData();
  
  // Check if we have valid data
  if (populationData.length === 0) {
    return <div>No population data available</div>;
  }

  const renderPopulationChart = () => {
    const data = getPopulationData();
    
    if (populationChartType === 'bar') {
      return (
        <BarChart data={data} margin={{ left: 40, right: 30, bottom: 70, top: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
          <XAxis 
            dataKey="name" 
            angle={-45}
            textAnchor="end"
            height={80}
            interval={0}
            tick={{ fill: '#fff', fontSize: 12 }}
          />
          <YAxis 
            tickFormatter={(value) => 
              value >= 1000000 
                ? `${(value/1000000).toFixed(1)}M` 
                : value.toLocaleString()
            }
            tick={{ fill: '#fff', fontSize: 12 }}
          />
          <Tooltip 
            formatter={(value) => value.toLocaleString()}
            contentStyle={{ backgroundColor: '#2b2a2f', border: 'none' }}
            labelStyle={{ color: '#fff' }}
          />
          <Bar 
            dataKey="population" 
            fill="#8884d8"
            name="Population"
          />
        </BarChart>
      );
    }

    // Line chart implementation
    return (
      <LineChart data={data} margin={{ left: 40, right: 30, bottom: 70, top: 20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
        <XAxis 
          dataKey="name" 
          angle={-45}
          textAnchor="end"
          height={80}
          interval={0}
          tick={{ fill: '#fff', fontSize: 12 }}
        />
        <YAxis 
          tickFormatter={(value) => 
            value >= 1000000 
              ? `${(value/1000000).toFixed(1)}M` 
              : value.toLocaleString()
          }
          tick={{ fill: '#fff', fontSize: 12 }}
        />
        <Tooltip 
          formatter={(value) => value.toLocaleString()}
          contentStyle={{ backgroundColor: '#2b2a2f', border: 'none' }}
          labelStyle={{ color: '#fff' }}
        />
        <Line 
          type="monotone" 
          dataKey="population" 
          stroke="#8884d8"
          strokeWidth={2}
          dot={{ 
            fill: (entry) => entry.isSelected ? '#8884d8' : '#82ca9d',
            r: (entry) => entry.isSelected ? 8 : 6
          }}
          activeDot={{ r: 10 }}
        />
      </LineChart>
    );
  };

  return (
    <div className="charts-container">
      <div className="chart-wrapper">
        <div className="chart-header">
          <h3>Population Comparison with Neighbors</h3>
          <div className="chart-controls">
            <button 
              className={`chart-type-btn ${populationChartType === 'line' ? 'active' : ''}`}
              onClick={() => setPopulationChartType('line')}
            >
              Line Chart
            </button>
            <button 
              className={`chart-type-btn ${populationChartType === 'bar' ? 'active' : ''}`}
              onClick={() => setPopulationChartType('bar')}
            >
              Bar Chart
            </button>
          </div>
        </div>
        <div className="chart-insights">
          {country.name.common} has {country.borders ? country.borders.length : 'no'} neighboring {country.borders?.length === 1 ? 'country' : 'countries'}.
          {country.borders && country.borders.length > 0 && ' Compare their populations in the chart below.'}
        </div>
        <ResponsiveContainer width="100%" height={500}>
          {renderPopulationChart()}
        </ResponsiveContainer>
      </div>

      <div className="chart-wrapper">
        <h3>Most Common Languages in {country.region}</h3>
        <div className="chart-insights">
          <p>
            In {country.region}, there are {getLanguageData().length} primary languages spoken.
            {country.languages && 
              ` ${country.name.common} officially uses ${Object.values(country.languages).length} 
              ${Object.values(country.languages).length === 1 ? 'language' : 'languages'}: 
              ${Object.values(country.languages).join(', ')}.`
            }
          </p>
        </div>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={getLanguageData()} margin={{ left: 20, right: 20, bottom: 90, top: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
            <XAxis 
              dataKey="name" 
              angle={-45}
              textAnchor="end"
              height={80}
              interval={0}
              tick={{ fill: '#fff', fontSize: 12 }}
            />
            <YAxis 
              tick={{ fill: '#fff', fontSize: 12 }}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#2b2a2f', border: 'none' }}
              labelStyle={{ color: '#fff' }}
            />
            <Bar 
              dataKey="count" 
              fill="#82ca9d"
              label={{ position: 'top', fill: '#fff' }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="data-analysis">
        <h3>Key Insights</h3>
        <ul>
          <li>Population Density: {(country.population / country.area).toFixed(2)} people per km²</li>
          <li>Regional Context: {country.subregion ? `Located in ${country.subregion}, part of ${country.region}` : `Located in ${country.region}`}</li>
          {country.capital && <li>Capital City: {country.capital}</li>}
          {country.currencies && (
            <li>Economy: Uses {Object.values(country.currencies).map(c => `${c.name} (${c.symbol})`).join(', ')}</li>
          )}
        </ul>
      </div>
    </div>
  );
}

export default CountryCharts;