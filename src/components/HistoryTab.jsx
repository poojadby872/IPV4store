import React, { useState } from 'react';

function HistoryTab({ purchaseHistory }) {
  const [searchText, setSearchText] = useState('');

  if (purchaseHistory.length === 0) {
    return (
      <div className="tab-content">
        <h2>Purchase History</h2>
        <div className="empty-state">
          <p>📋 No purchases yet</p>
          <p>Search and purchase IPs to see them here!</p>
        </div>
      </div>
    );
  }

  // filter history based on search text
  const filtered = purchaseHistory.filter(item => {
    if (!searchText) return true;
    const text = searchText.toLowerCase();
    return (
      item.ip.toLowerCase().includes(text) ||
      (item.as_name && item.as_name.toLowerCase().includes(text)) ||
      (item.country && item.country.toLowerCase().includes(text))
    );
  });

  return (
    <div className="tab-content">
      <h2>Purchase History ({purchaseHistory.length})</h2>

      <input
        type="text"
        placeholder="Search by IP, organization, or country..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="search-input"
        style={{ marginBottom: '16px' }}
      />

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>No records match "{searchText}"</p>
        </div>
      ) : (
        <div className="history-table-wrapper">
          <table className="history-table">
            <thead>
              <tr>
                <th>#</th>
                <th>IP Address</th>
                <th>Organization</th>
                <th>Country</th>
                <th>Purchased On</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td className="ip-cell">{item.ip}</td>
                  <td>{item.as_name || 'N/A'}</td>
                  <td>{item.country || 'N/A'}</td>
                  <td>{item.purchaseDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default HistoryTab;
