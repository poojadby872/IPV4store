import React from 'react';

function Header({ activeTab, setActiveTab, cartCount }) {
  return (
    <header className="header">
      <div className="header-logo">
        <span className="logo-icon">🌐</span>
        <h1>IPinfo Store</h1>
      </div>
      <nav className="header-nav">
        <button
          className={activeTab === 'search' ? 'tab-btn active' : 'tab-btn'}
          onClick={() => setActiveTab('search')}
        >
          🔍 Search
        </button>
        <button
          className={activeTab === 'cart' ? 'tab-btn active' : 'tab-btn'}
          onClick={() => setActiveTab('cart')}
        >
          🛒 Cart
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
        <button
          className={activeTab === 'history' ? 'tab-btn active' : 'tab-btn'}
          onClick={() => setActiveTab('history')}
        >
          📋 Purchase History
        </button>
      </nav>
    </header>
  );
}

export default Header;
