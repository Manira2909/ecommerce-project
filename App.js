import React, { useState } from 'react';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [page, setPage] = useState('products');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("popularity");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(80000);
  const [minRating, setMinRating] = useState(0);
  const [productQty, setProductQty] = useState({});
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [cardDetails, setCardDetails] = useState({name: '', number: '', expiry: '', cvv: ''});
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({email: '', password: ''});
  const [darkMode, setDarkMode] = useState(false);
  const [reviews, setReviews] = useState({});
  const [newReview, setNewReview] = useState({rating: 5, comment: ''});
  const [orders, setOrders] = useState([]); // NEW: Order history

  const products = [
    { id: 1, name: 'iPhone 15', price: 79999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=400&h=400&fit=crop', rating: 4.8, reviews: 132, desc: 'Latest Apple iPhone with A17 Pro chip', offer: '10% OFF' },
    { id: 2, name: 'MacBook Pro', price: 55000, category: 'Electronics', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop', rating: 4.6, reviews: 98, desc: '16GB RAM, 512GB SSD', offer: '15% OFF' },
    { id: 3, name: 'Sony Headphones', price: 2999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop', rating: 4.7, reviews: 76, desc: 'Noise Cancellation', offer: '' },
    { id: 4, name: 'Apple Watch', price: 4999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop', rating: 4.5, reviews: 64, desc: 'Heart rate monitor', offer: '20% OFF' },
    { id: 5, name: 'Cotton T-Shirt', price: 499, category: 'Fashion', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop', rating: 4.4, reviews: 45, desc: '100% Cotton', offer: '' },
    { id: 6, name: 'Denim Jeans', price: 999, category: 'Fashion', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop', rating: 4.3, reviews: 52, desc: 'Slim fit', offer: '5% OFF' },
    { id: 7, name: 'Mixer Grinder', price: 2499, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop', rating: 4.5, reviews: 38, desc: '500W with 3 jars', offer: '' },
    { id: 8, name: 'Travel Backpack', price: 1299, category: 'Fashion', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop', rating: 4.6, reviews: 41, desc: '30L Waterproof', offer: '' },
    { id: 9, name: 'AirPods Pro', price: 24999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400&h=400&fit=crop', rating: 4.9, reviews: 210, desc: 'Spatial Audio', offer: '5% OFF' },
    { id: 10, name: 'PS5 Console', price: 49999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400&h=400&fit=crop', rating: 4.8, reviews: 156, desc: '4K Gaming', offer: '' },
  ];

  const handleLogin = () => {
    if(user.email && user.password) {
      setIsLoggedIn(true);
      setPage('products');
      alert(`Welcome ${user.email}!`);
    } else { alert("Please enter email and password"); }
  }

  const addToCart = (product) => {
    const qty = productQty[product.id] || 1;
    const existing = cart.find(item => item.id === product.id);
    if(existing){ setCart(cart.map(item => item.id === product.id? {...item, qty: item.qty + qty} : item)); }
    else { setCart([...cart, {...product, qty}]); }
    alert(`${qty} x ${product.name} added to cart!`);
    setProductQty({...productQty, [product.id]: 1});
  };

  const buyNow = (product) => {
    setCart([{...product, qty: productQty[product.id] || 1}]);
    setPage('payment');
  }

  const handlePayNow = () => {
    if(!cardDetails.name ||!cardDetails.number) { alert("Please fill card details"); return; }

    // NEW: Save order to history
    const newOrder = {
      id: Date.now(),
      items: cart,
      total: (total * 1.05).toFixed(0),
      date: new Date().toLocaleString(),
      status: 'Delivered'
    };
    setOrders([newOrder,...orders]);

    setOrderPlaced(true); setCart([]); setPage('products');
    setTimeout(() => setOrderPlaced(false), 3000);
  }

  const toggleWishlist = (id) => {
    if(wishlist.includes(id)){ setWishlist(wishlist.filter(w => w!== id)); }
    else { setWishlist([...wishlist, id]); }
  }

  const updateProductQty = (id, change) => {
    const current = productQty[id] || 1;
    const newQty = Math.max(1, current + change);
    setProductQty({...productQty, [id]: newQty});
  }

  const updateCartQty = (id, qty) => {
    if(qty < 1) return;
    setCart(cart.map(item => item.id === id? {...item, qty} : item));
  }

  const removeFromCart = (id) => { setCart(cart.filter(item => item.id!== id)); }

  const submitReview = () => {
    if(!newReview.comment) { alert("Please write a review"); return; }
    const productReviews = reviews[selectedProduct.id] || [];
    setReviews({...reviews, [selectedProduct.id]: [...productReviews, {...newReview, user: user.email.split('@')[0] || 'Guest', date: new Date().toLocaleDateString()}]});
    setNewReview({rating: 5, comment: ''});
    alert("Review submitted!");
  }

  const filteredProducts = products.filter(p =>
      (selectedCategory === 'All' || p.category === selectedCategory) &&
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      p.price >= minPrice && p.price <= maxPrice &&
      p.rating >= minRating
    ).sort((a, b) => {
      if(sortBy === 'low') return a.price - b.price;
      if(sortBy === 'high') return b.price - a.price;
      if(sortBy === 'rating') return b.rating - a.rating;
      return b.reviews - a.reviews;
    });

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className={`app ${darkMode? 'dark' : ''}`}>
      {orderPlaced && (<div className="popup"><h2>🎉 Order Placed Successfully!</h2></div>)}
      <nav className="navbar">
        <div className="logo" onClick={() => setPage('products')}>🛍️ SmartShop</div>
        <div className="nav-links">
          <button onClick={() => setPage('products')}>Home</button>
          <button onClick={() => setPage('orders')}>My Orders ({orders.length})</button> {/* NEW */}
          <button>Wishlist ({wishlist.length})</button>
        </div>
        <div className="nav-right">
          <button className="dark-btn" onClick={() => setDarkMode(!darkMode)}>{darkMode? '☀️' : '🌙'}</button>
          <input type="text" placeholder="Search products..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          {isLoggedIn? <span>Hi, {user.email.split('@')[0]}</span> : <button onClick={() => setPage('login')}>Login</button>}
          <button className="cart-btn" onClick={() => setPage('cart')}>🛒 Cart ({cart.reduce((a,b) => a + b.qty, 0)})</button>
        </div>
      </nav>

      {page === 'login' && (
        <div className="login-page">
          <h2>🔐 Login</h2>
          <input type="email" placeholder="Enter Email" value={user.email} onChange={(e) => setUser({...user, email: e.target.value})} />
          <input type="password" placeholder="Enter Password" value={user.password} onChange={(e) => setUser({...user, password: e.target.value})} />
          <button className="login-btn" onClick={handleLogin}>Login</button>
          <button className="back-btn" onClick={() => setPage('products')}>Back</button>
        </div>
      )}

      {/* NEW: ORDERS PAGE */}
      {page === 'orders' && (
        <div className="orders-page">
          <h2>📦 My Orders</h2>
          {orders.length === 0? <p>No orders yet. Shop now!</p> : (
            orders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <p><b>Order ID:</b> #{order.id}</p>
                  <p><b>Date:</b> {order.date}</p>
                  <span className="status-badge">{order.status}</span>
                </div>
                {order.items.map(item => (
                  <div key={item.id} className="order-item">
                    <img src={item.image} alt={item.name} />
                    <div>
                      <h4>{item.name}</h4>
                      <p>Qty: {item.qty} x ₹{item.price.toLocaleString()}</p>
                    </div>
                    <p>₹{(item.price * item.qty).toLocaleString()}</p>
                  </div>
                ))}
                <div className="order-footer">
                  <h3>Total: ₹{order.total}</h3>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {page === 'products' && (
        <>
        <div className="banner"><h1>Big Festive Sale 🎉</h1><p>Up to 50% OFF</p></div>
        <div className="main-container">
          <div className="filters">
            <h3>Filters</h3>
            <div className="filter-section">
              <h4>Category</h4>
              {['All', 'Electronics', 'Fashion', 'Home & Kitchen'].map(cat => (
                <label key={cat}><input type="radio" name="category" checked={selectedCategory === cat} onChange={() => setSelectedCategory(cat)} /> {cat}</label>
              ))}
            </div>
            <div className="filter-section">
              <h4>Price Range</h4>
              <label>Min: ₹{minPrice.toLocaleString()}</label>
              <input type="range" min="0" max="80000" step="500" value={minPrice} onChange={(e) => setMinPrice(Number(e.target.value))} />
              <label>Max: ₹{maxPrice.toLocaleString()}</label>
              <input type="range" min="0" max="80000" step="500" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} />
            </div>
            <div className="filter-section">
              <h4>Minimum Rating</h4>
              {[0, 3, 4, 4.5].map(rate => (
                <button key={rate} className={`rating-btn ${minRating === rate? 'active' : ''}`} onClick={() => setMinRating(rate)}>
                  {rate === 0? 'All Ratings' : `⭐ ${rate}+`}
                </button>
              ))}
            </div>
          </div>

          <div className="products-area">
            <div className="products-header">
              <div><h2>Products ({filteredProducts.length})</h2></div>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="sort-dropdown">
                <option value="popularity">Sort by: Popularity</option>
                <option value="rating">Sort by: Highest Rated</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
            </div>
            <div className="product-grid">
              {filteredProducts.map(product => (
                <div key={product.id} className="product-card" onClick={() => {setSelectedProduct(product); setPage('productDetail')}}>
                  {product.offer && <span className="offer-badge">{product.offer}</span>}
                  <button className="wishlist-btn" onClick={(e) => {e.stopPropagation(); toggleWishlist(product.id)}}>
                    {wishlist.includes(product.id)? '❤️' : '🤍'}
                  </button>
                  <img src={product.image} alt={product.name} />
                  <h4>{product.name}</h4>
                  <p className="price">₹{product.price.toLocaleString()}</p>
                  <p className="rating">⭐ {product.rating} ({product.reviews})</p>
                  <div className="qty-row">
                    <button onClick={(e) => {e.stopPropagation(); updateProductQty(product.id, -1)}}>-</button>
                    <span>{productQty[product.id] || 1}</span>
                    <button onClick={(e) => {e.stopPropagation(); updateProductQty(product.id, 1)}}>+</button>
                  </div>
                  <div className="btn-group">
                    <button className="add-btn" onClick={(e) => {e.stopPropagation(); addToCart(product)}}>🛒 Add</button>
                    <button className="buy-btn" onClick={(e) => {e.stopPropagation(); buyNow(product)}}>⚡ Buy</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        </>
      )}

      {page === 'productDetail' && selectedProduct && (
        <div className="detail-page">
          <button className="back-btn" onClick={() => setPage('products')}>← Back</button>
          <div className="detail-container">
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <div>
              <h2>{selectedProduct.name}</h2>
              <p>⭐ {selectedProduct.rating} ({selectedProduct.reviews} reviews)</p>
              <h3>₹{selectedProduct.price.toLocaleString()}</h3>
              <p>{selectedProduct.desc}</p>
              <div className="btn-group">
                <button className="add-btn" onClick={() => addToCart(selectedProduct)}>🛒 Add to Cart</button>
                <button className="buy-btn" onClick={() => buyNow(selectedProduct)}>⚡ Buy Now</button>
              </div>
              <div className="reviews-section">
                <h3>Customer Reviews</h3>
                {(reviews[selectedProduct.id] || []).map((r, i) => (
                  <div key={i} className="review-card">
                    <p><b>{r.user}</b> ⭐{r.rating} <small>{r.date}</small></p>
                    <p>{r.comment}</p>
                  </div>
                ))}
                <h4>Write a Review</h4>
                <select value={newReview.rating} onChange={(e) => setNewReview({...newReview, rating: Number(e.target.value)})}>
                  {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} Star</option>)}
                </select>
                <textarea placeholder="Write your review..." value={newReview.comment} onChange={(e) => setNewReview({...newReview, comment: e.target.value})}></textarea>
                <button className="review-btn" onClick={submitReview}>Submit Review</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {page === 'cart' && (
        <div className="cart-page"><h2>🛒 My Cart</h2>
          {cart.length === 0? <p>Cart is empty</p> : (
            <div className="cart-container">
              <div className="cart-items">
                {cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} /><div><h4>{item.name}</h4><p>₹{item.price.toLocaleString()}</p></div>
                    <div className="qty-controls">
                      <button onClick={() => updateCartQty(item.id, item.qty - 1)}>-</button><span>{item.qty}</span><button onClick={() => updateCartQty(item.id, item.qty + 1)}>+</button>
                    </div>
                    <p>₹{(item.price * item.qty).toLocaleString()}</p><button onClick={() => removeFromCart(item.id)}>🗑️</button>
                  </div>
                ))}
              </div>
              <div className="order-summary">
                <h3>Order Summary</h3><p>Subtotal: ₹{total.toLocaleString()}</p><h4>Grand Total: ₹{(total * 1.05).toFixed(0)}</h4>
                <button className="checkout-btn" onClick={() => setPage('payment')}>Checkout</button>
              </div>
            </div>
          )}
        </div>
      )}

      {page === 'payment' && (
        <div className="payment-page"><h2>💳 Payment</h2>
          <div className="payment-container">
            <div className="payment-form">
              <input type="text" placeholder="Cardholder Name" value={cardDetails.name} onChange={(e) => setCardDetails({...cardDetails, name: e.target.value})} />
              <input type="text" placeholder="Card Number" maxLength="16" value={cardDetails.number} onChange={(e) => setCardDetails({...cardDetails, number: e.target.value})} />
              <div className="row">
                <input type="text" placeholder="MM/YY" maxLength="5" value={cardDetails.expiry} onChange={(e) => setCardDetails({...cardDetails, expiry: e.target.value})} />
                <input type="text" placeholder="CVV" maxLength="3" value={cardDetails.cvv} onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value})} />
              </div>
              <button className="pay-btn" onClick={handlePayNow}>Pay Now ₹{(total * 1.05).toFixed(0)}</button>
            </div>
          </div>
        </div>
      )}
      <footer className="footer"><p>© 2026 SmartShop. All rights reserved.</p></footer>
    </div>
  );
}
export default App;