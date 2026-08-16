import React from 'react';

function Navbar({ cartCount }) {
  return (
    <nav style={{
      background: '#333', 
      color: 'white', 
      padding: '15px 30px', 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center'
    }}>
      <h2 style={{margin: 0}}>🛍️ E-Shop</h2>
      <div style={{fontSize: '18px', fontWeight: 'bold'}}>🛒 Cart: {cartCount}</div>
    </nav>
  );
}

export default Navbar;