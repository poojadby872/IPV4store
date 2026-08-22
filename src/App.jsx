
import React, { useState } from "react";
import Header from "./components/Header";
import SearchTab from "./components/SearchTab";
import CartTab from "./components/CartTab";
import HistoryTab from "./components/HistoryTab";
import Login from "./components/Login";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  // which tab is currently active
  const [activeTab, setActiveTab] = useState("search");

  // cart state — array of IP info objects
  const [cart, setCart] = useState([]);

  // purchase history — array of IP info objects with purchaseDate
  const [purchaseHistory, setPurchaseHistory] = useState([]);

  // add item to cart (skip if already exists)
  function addToCart(item) {
    const exists = cart.find((c) => c.ip === item.ip);
    if (exists) return;
    setCart([...cart, item]);
  }

  // remove item from cart by ip
  function removeFromCart(ip) {
    setCart(cart.filter((c) => c.ip !== ip));
  }

  // clear all items from cart
  function clearCart() {
    setCart([]);
  }

  // purchase all items — move them from cart to history
  function purchaseAll() {
    const now = new Date().toLocaleString();
    const purchased = cart.map((item) => ({
      ...item,
      purchaseDate: now,
    }));
    setPurchaseHistory([...purchaseHistory, ...purchased]);
    setCart([]);
  }

  // check if an ip is already in cart
  function isInCart(ip) {
    return cart.some((c) => c.ip === ip);
  }

  // check if an ip is already purchased
  function isPurchased(ip) {
    return purchaseHistory.some((p) => p.ip === ip);
  }

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="app">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cart.length}
      />
      <main className="main-content">
        {activeTab === "search" && (
          <SearchTab
            addToCart={addToCart}
            isInCart={isInCart}
            isPurchased={isPurchased}
          />
        )}
        {activeTab === "cart" && (
          <CartTab
            cart={cart}
            removeFromCart={removeFromCart}
            clearCart={clearCart}
            purchaseAll={purchaseAll}
          />
        )}
        {activeTab === "history" && (
          <HistoryTab purchaseHistory={purchaseHistory} />
        )}
      </main>
      <footer className="footer">
        <p>IPinfo Store- Built with IPinfo Lite API</p>
      </footer>
    </div>
  );
}

export default App;