import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import CartPage from "./pages/CartPage";

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => setCart([...cart, product]);
  const removeFromCart = (index) => setCart(cart.filter((_, i) => i !== index));

  const onPlaceOrder = ({ location, payment }) => {
    alert(`Order placed!\nDelivery: ${location}\nPayment: ${payment}`);
    setCart([]); // clear cart
  };

  return (
    <Router>
      <Navbar cartCount={cart.length} />
      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />
        <Route path="/shop" element={<Shop addToCart={addToCart} />} />
        <Route path="/cart" element={
          <CartPage 
            cart={cart} 
            removeFromCart={removeFromCart} 
            onPlaceOrder={onPlaceOrder}
          />
        } />
      </Routes>
    </Router>
  );
}
