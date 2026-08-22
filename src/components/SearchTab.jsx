import React, { useState } from 'react';
import { lookupIP } from '../utils/api';

function SearchTab({ addToCart, isInCart, isPurchased }) {
  const [searchInput, setSearchInput] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // handle search — called on button click or Enter key
  async function handleSearch() {
    const ip = searchInput.trim();
    if (!ip) {
      setError('Please enter an IP address');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const data = await lookupIP(ip);
      // check if this ip is already in results
      const alreadyInResults = results.find(r => r.ip === data.ip);
      if (alreadyInResults) {
        setError('This IP is already in the results list');
      } else {
        setResults([data, ...results]);
      }
    } catch (err) {
      setError('Failed to fetch IP info. Check the IP and try again.');
      console.log('Search error:', err);
    }

    setLoading(false);
  }

  // handle enter key
  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      handleSearch();
    }
  }

  // clear all results
  function clearResults() {
    setResults([]);
    setSearchInput('');
    setError('');
  }

  return (
    <div className="tab-content">
      <h2>Search IP Address</h2>
      <p className="tab-description">Enter an IP address to look up its geolocation and ASN information.</p>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Enter IP address (e.g. 8.8.8.8)"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="search-input"
        />
        <button onClick={handleSearch} disabled={loading} className="search-btn">
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>

      {error && <p className="error-msg">{error}</p>}

      {results.length > 0 && (
        <div className="results-section">
          <div className="results-header">
            <h3>Results ({results.length})</h3>
            <button onClick={clearResults} className="clear-btn">Clear All</button>
          </div>

          <div className="results-list">
            {results.map((item, index) => (
              <div key={index} className="result-card">
                <div className="result-info">
                  <div className="result-ip">{item.ip}</div>
                  <div className="result-details">
                    {item.as_name || 'N/A'} ({item.asn || 'N/A'}) • {item.country || 'N/A'} • {item.continent || 'N/A'}
                  </div>
                </div>
                <div className="result-actions">
                  {isPurchased(item.ip) ? (
                    <button className="purchased-btn" disabled>Purchased</button>
                  ) : isInCart(item.ip) ? (
                    <button className="in-cart-btn" disabled>In Cart ✓</button>
                  ) : (
                    <button className="add-cart-btn" onClick={() => addToCart(item)}>
                      Add to Cart
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {results.length === 0 && !error && (
        <div className="empty-state">
          <p>🔍 Search for an IP address to get started</p>
        </div>
      )}
    </div>
  );
}

export default SearchTab;
