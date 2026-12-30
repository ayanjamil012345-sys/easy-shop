
function Cart({
  cart,
  onClose,
  onIncrease,
  onDecrease,
  onRemove
}) {

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-overlay">

      <div className="cart-panel">

        <div className="cart-header">
          <h2>Shopping Cart 🛒</h2>

          <button
            className="close-button"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        {cart.length === 0 ? (

          <div className="empty-cart">
            <h3>Your cart is empty!</h3>
            <p>Add some products to get started.</p>
          </div>

        ) : (

          <div className="cart-items">

            {cart.map((item) => (

              <div className="cart-item" key={item.id}>

                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">
                  <h4>{item.name}</h4>

                  <p>
                    Rs. {item.price.toLocaleString("en-PK")}
                  </p>

                  <div className="quantity-controls">

                    <button onClick={() => onDecrease(item.id)}>
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => onIncrease(item.id)}>
                      +
                    </button>

                  </div>
                </div>

                <button
                  className="remove-button"
                  onClick={() => onRemove(item.id)}
                >
                  Remove
                </button>

              </div>

            ))}

          </div>

        )}

        <div className="cart-footer">

          <h3>
            Total: Rs. {totalPrice.toLocaleString("en-PK")}
          </h3>

          <button
            className="checkout-button"
            disabled={cart.length === 0}
            onClick={() => alert("Thank you for shopping with Easy Shop!")}
          >
            Checkout
          </button>

        </div>

      </div>

    </div>
  );
}

export default Cart;
