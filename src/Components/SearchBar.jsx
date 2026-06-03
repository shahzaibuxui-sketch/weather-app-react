import { useState, useEffect, useRef } from 'react';
import searchImg from '../assets/search.png';
import locationImg from '../assets/location.png';
import { getSearchHistory, addToSearchHistory } from '../utils/weatherUtils';

const SearchBar = ({ onSearch, onLocationRequest, loading }) => {
  const [city, setCity] = useState('');
  const [searchHistory, setSearchHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const inputRef = useRef(null);
  const historyRef = useRef(null);

  useEffect(() => {
    setSearchHistory(getSearchHistory());
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (historyRef.current && !historyRef.current.contains(event.target) &&
          inputRef.current && !inputRef.current.contains(event.target)) {
        setShowHistory(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = () => {
    if (city.trim() && !loading) {
      onSearch(city.trim());
      addToSearchHistory(city.trim());
      setSearchHistory(getSearchHistory());
      setShowHistory(false);
      setCity('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleHistoryClick = (historyCity) => {
    if (!loading) {
      onSearch(historyCity);
      addToSearchHistory(historyCity);
      setSearchHistory(getSearchHistory());
      setShowHistory(false);
      setCity('');
    }
  };

  const handleClearHistory = (e) => {
    e.stopPropagation();
    localStorage.removeItem('weatherSearchHistory');
    setSearchHistory([]);
    setShowHistory(false);
  };

  const handleLocationClick = () => {
    if (!loading) {
      onLocationRequest();
    }
  };

  const handleFocus = () => {
    if (searchHistory.length > 0) {
      setShowHistory(true);
    }
  };

  return (
    <div className="search-container">
      <div className="search">
        <input
          ref={inputRef}
          type="text"
          placeholder="enter city name"
          spellCheck="false"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={handleFocus}
          disabled={loading}
        />
        <button onClick={handleSearch} disabled={loading}>
          <img src={searchImg} alt="search" />
        </button>
        <button onClick={handleLocationClick} disabled={loading} className="location-btn">
          <img src={locationImg} alt="my location" />
        </button>
      </div>
      
      {showHistory && searchHistory.length > 0 && (
        <div className="search-history" ref={historyRef}>
          <div className="history-header">
            <p className="history-title">Recent searches</p>
            <button 
              className="clear-history-btn" 
              onClick={handleClearHistory}
              title="Clear all"
            >
              <span className="clear-icon">×</span>
              <span className="clear-text">Clear All</span>
            </button>
          </div>
          {searchHistory.map((historyCity, index) => (
            <div
              key={index}
              className="history-item"
              onClick={() => handleHistoryClick(historyCity)}
            >
              {historyCity}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;