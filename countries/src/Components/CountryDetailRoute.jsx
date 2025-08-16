import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CountryDetail from './CountryDetail';

function CountryDetailRoute({ countries }) {
  const { code } = useParams();
  const navigate = useNavigate();
  
  // Add null check for countries array
  if (!countries || countries.length === 0) {
    return <div>Loading...</div>;
  }

  const country = countries.find(c => c.cca3.toLowerCase() === code.toLowerCase());

  if (!country) {
    return <div>Country not found</div>;
  }

  return (
    <CountryDetail 
      country={country} 
      countries={countries}
      onBack={() => navigate('/')}
    />
  );
}

export default CountryDetailRoute;