import "./App.css";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Cart from "./pages/Cart";

import logo from "./assets/logo.png";

function App() {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      const updated = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setCart(updated);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const decreaseQty = (id) => {
    const updated = cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCart(updated);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div>
      {/* NAVBAR */}
      <nav>
        {/* LOGO + WEBSITE NAME */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <img
            src={logo}
            alt="Ecomora Logo"
            style={{
              width: "50px",
              height: "50px",
              objectFit: "contain",
            }}
          />

          <div>
            <h1
              style={{
                fontSize: "26px",
                fontWeight: "800",
                color: "#86efac",
                letterSpacing: "1px",
                margin: 0,
              }}
            >
              Ecomora
            </h1>

            <p
              style={{
                fontSize: "11px",
                color: "#94a3b8",
                margin: "2px 0 0 0",
              }}
            >
              Smart & Simple Shopping
            </p>
          </div>
        </div>

        {/* LINKS */}
        <div>
          <Link to="/">Home</Link>

          <Link to="/cart" style={{ marginLeft: "15px" }}>
            Cart ({totalItems})
          </Link>
        </div>
      </nav>

      {/* TOTAL BAR */}
      <h2>
        🛒 Items: {totalItems} | 💰 ₹{totalPrice}
      </h2>

      {/* ROUTES */}
      <Routes>
        <Route
          path="/"
          element={<Home addToCart={addToCart} />}
        />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              addToCart={addToCart}
              decreaseQty={decreaseQty}
              removeFromCart={removeFromCart}
            />
          }
        />
      </Routes>
    </div>
  );
}

export default App;