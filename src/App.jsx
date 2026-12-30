
import { useState, useEffect } from "react";

import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

import products from "./data/products";
import useLocalStorage from "./hooks/useLocalStorage";

import "./App.css";

function App() {

  // Shopping cart saved in LocalStorage
  const [cart, setCart] = useLocalStorage(
    "easy-shop-cart",
    []
  );

  // Search
  const [search, setSearch] = useState("");

  // Category filter
  const [category, setCategory] = useState("All");

  // Cart visibility
  const [showCart, setShowCart] = useState(false);

  // Browser tab title
  useEffect(() => {
    document.title = "Easy Shop | Online Store";
  }, []);

  // Add product
  const addToCart = (product) => {

    setCart((previousCart) => {

      const existingProduct = previousCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return previousCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1
              }
            : item
        );
      }

      return [
        ...previousCart,
        { ...product, quantity: 1 }
      ];
    });

    setShowCart(true);
  };

  // Increase quantity
  const increaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1
            }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove product
  const removeFromCart = (id) => {
    setCart((previousCart) =>
      previousCart.filter(
        (item) => item.id !== id
      )
    );
  };

  // Search and category filter
  const filteredProducts = products.filter((product) => {

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Cart quantity
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="app" id="home">

      <Header
        cartCount={cartCount}
        onCartClick={() => setShowCart(true)}
      />

      <main>

        {/* HERO SECTION */}

        <section className="hero">

          <div className="container hero-content">

            <div>

              <span className="hero-tag">
                YOUR FAVORITE ONLINE STORE
              </span>

              <h1>
                Shop Smart.
                <br />
                Live <span>Better.</span>
              </h1>

              <p>
                Discover amazing products at amazing prices.
                Everything you need, all in one place.
              </p>

              <a href="#products" className="hero-button">
                Explore Products →
              </a>

            </div>

            <div className="hero-image">

              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
                alt="Shopping store"
              />

            </div>

          </div>

        </section>

        {/* PRODUCTS SECTION */}

        <section className="products-section" id="products">

          <div className="container">

            <div className="section-heading">

              <span>OUR COLLECTION</span>

              <h2>Explore Our Products</h2>

              <p>
                Find the perfect products for your everyday life.
              </p>

            </div>

            {/* SEARCH */}

            <div className="filter-bar">

              <input
                type="text"
                placeholder="🔍 Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              {/* CATEGORY */}

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >

                <option value="All">All Categories</option>

                <option value="Electronics">
                  Electronics
                </option>

                <option value="Fashion">
                  Fashion
                </option>

                <option value="Home">
                  Home
                </option>

              </select>

            </div>

            {/* PRODUCT LIST */}

            <ProductList
              products={filteredProducts}
              onAddToCart={addToCart}
            />

          </div>

        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer">

        <div className="container">

          <h2>Easy<span>Shop.</span></h2>

          <p>
            Making online shopping simple and enjoyable.
          </p>

          <p>
            © 2026 Easy Shop. All rights reserved.
          </p>

        </div>

      </footer>

      {/* SHOPPING CART */}

      {showCart && (

        <Cart
          cart={cart}
          onClose={() => setShowCart(false)}
          onIncrease={increaseQuantity}
          onDecrease={decreaseQuantity}
          onRemove={removeFromCart}
        />

      )}

    </div>
  );
}

export default App;
