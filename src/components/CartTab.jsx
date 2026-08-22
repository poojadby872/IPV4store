import React from "react";

function CartTab({ cart, removeFromCart, clearCart, purchaseAll }) {
  function handlePurchase() {
    if (cart.length === 0) return;
    purchaseAll();
    alert("Payment Successful!");
  }

  return (
    <div className="tab-content">
      <h2>Shopping Cart</h2>

      {cart.length === 0 ? (
        <div className="empty-state">
          <p>🛒 Your cart is empty</p>
          <p>Go to Search tab and add some IPs!</p>
        </div>
      ) : (
        <>
          <div className="cart-actions-top">
            <span>{cart.length} item(s) in cart</span>
            <button onClick={clearCart} className="clear-btn">
              Clear Cart
            </button>
          </div>

          <div className="cart-list">
            {cart.map((item, index) => (
              <div key={index} className="cart-item">
                <div className="cart-item-info">
                  <div className="cart-item-ip">{item.ip}</div>
                  <div className="cart-item-details">
                    {item.as_name || "N/A"} • {item.country || "N/A"}
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(item.ip)}
                  className="remove-btn"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-footer">
            <button onClick={handlePurchase} className="purchase-btn">
              Purchase All ({cart.length} items)
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default CartTab;
