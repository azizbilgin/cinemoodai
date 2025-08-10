import React, { useState } from 'react';
import RecommendationForm from './components/RecommendationForm';
import RecommendationResult from './components/RecommendationResult';
import LoadingSpinner from './components/LoadingSpinner';
import './App.css';

function App() {
  const [recommendation, setRecommendation] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [customMood, setCustomMood] = useState('');

  // Sabit token
  const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1laWQiOiJhYzJjODljMC1lMDhhLTQwMDEtYjIxOS0yMzFhYmNkNzI4OTAiLCJ1bmlxdWVfbmFtZSI6ImF6aXpiaWxnaW4iLCJuYmYiOjE3NTQzMTM5NDUsImV4cCI6MTc1NDkxODc0NSwiaWF0IjoxNzU0MzEzOTQ1fQ.EXY-X_sV8Bgv5QNujn6Ji3b0qfOSr0OLG5l3rbatwwQ";

  const handleMoodSelect = async (mood) => {
    setLoading(true);
    setError(null);
    setRecommendation(null);
    
    try {
      const response = await fetch('https://localhost:7104/api/Recommendation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ mood })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setRecommendation(data);
    } catch (err) {
      console.error('Film tavsiyesi alınırken hata oluştu:', err);
      setError('Film tavsiyesi alınamadı. Lütfen daha sonra tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };

  const handleCustomMoodSubmit = (e) => {
    e.preventDefault();
    if (customMood.trim()) {
      handleMoodSelect(customMood);
    }
  };

  return (
    <div className="app-container">
      <div className="header text-center py-5 bg-dark text-white">
        <h1 className="display-4">Film Tavsiye Sistemi</h1>
        <p className="lead">Ruh halinize uygun film önerileri alın</p>
      </div>
      
      <div className="container py-4">
        <RecommendationForm 
          onMoodSelect={handleMoodSelect} 
          customMood={customMood}
          setCustomMood={setCustomMood}
          onCustomMoodSubmit={handleCustomMoodSubmit}
        />
        
        {loading ? (
          <LoadingSpinner />
        ) : (
          <RecommendationResult recommendation={recommendation} error={error} />
        )}
      </div>
      
      <footer className="bg-dark text-white text-center py-3">
        <p>© 2025 Film Tavsiye Sistemi</p>
      </footer>
    </div>
  );
}

export default App;