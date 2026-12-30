
function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">

      <div className="product-image">
        <img
          src={product.image}
          alt={product.name}
        />
      </div>

      <div className="product-info">

        <span className="category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <p>{product.description}</p>

        <div className="product-bottom">

          <strong>
            Rs. {product.price.toLocaleString("en-PK")}
          </strong>

          <button
            className="add-button"
            onClick={() => onAddToCart(product)}
          >
            + Add
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;
