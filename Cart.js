import React from 'react';

function Cart({ cartItems, removeFromCart }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  // Buy Now function
  const handleBuyNow = () => {
    alert(`Order Placed Successfully! 🎉 Total: ₹${total}`);
  };

  return (
    <div style={{ padding: '30px', textAlign: 'center' }}>
      <h2>🛒 Your Cart</h2>
      
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div>
          {cartItems.map((item, index) => (
            <div key={index} style={{ 
              border: '1px solid #ddd', 
              padding: '15px', 
              margin: '10px auto', 
              width: '300px',
              borderRadius: '5px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div style={{ textAlign: 'left' }}>
                <h4>{item.name}</h4>
                <p>₹{item.price}</p>
              </div>
              
              <button 
                onClick={() => removeFromCart(index)}
                style={{ 
                  background: 'red', 
                  color: 'white', 
                  padding: '5px 10px', 
                  border: 'none', 
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}>
                Remove
              </button>
            </div>
          ))}

          <h3 style={{ color: 'green', marginTop: '20px' }}>Total: ₹{total}</h3>

          {/* BUY NOW BUTTON */}
          <button 
            onClick={handleBuyNow}
            style={{ 
              background: 'green', 
              color: 'white', 
              padding: '15px 30px', 
              border: 'none', 
              borderRadius: '8px',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
              marginTop: '10px'
            }}>
            Buy Now 🎉
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;