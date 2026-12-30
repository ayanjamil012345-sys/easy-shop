
function Header({ cartCount, onCartClick }) {
  return (
    <header className="header">
      <div className="container navbar">

        <a href="#home" className="logo">
          Easy<span>Shop.</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#products">Products</a>
        </nav>

        <button
          className="cart-button"
          onClick={onCartClick}
        >
          🛒 Cart
          <span className="cart-count">
            {cartCount}
          </span>
        </button>

      </div>
    </header>
  );
}

export default Header;
