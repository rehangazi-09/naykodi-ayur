import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    totalPrice,
    clearCart,
  } = useCart();

  if (cart.length === 0) {
    return (
      <main className="page cart-page">
        <div className="glass empty-cart fade-in">
          <h2>Your cart is empty</h2>
          <p>Add products to continue</p>
          <Link to="/shop" className="btn primary">
            Browse Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page cart-page">

      <div className="cart-layout">

        {/* ITEMS */}
        <section className="cart-items">

          <div className="cart-header">
        <h1>Your Cart</h1>
        <button className="btn-secondary" onClick={clearCart}>
          Clear Cart
        </button>
      </div>

          {cart.map(item => {
            const itemSubtotal = item.price * item.qty;

            return (
              <div key={item.id} className="cart-item glass hover">
                <img src={item.image} alt={item.name} />

                <div className="cart-info">
                  <h3>{item.name}</h3>

                  <p className="price">
                    ₹{item.price}
                    <span className="muted"> × {item.qty}</span>
                  </p>

                  <div className="qty">
                    <button
                      disabled={item.qty === 1}
                      onClick={() =>
                        updateQuantity(item.id, item.qty - 1)
                      }
                    >
                      −
                    </button>

                    <span>{item.qty}</span>

                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.qty + 1)
                      }
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="item-meta">
                  <p className="item-subtotal">
                    ₹{itemSubtotal}
                  </p>

                  <button
                    className="remove"
                    onClick={() => removeFromCart(item.id)}
                  >
                    ✕
                  </button>
                </div>
              </div>
            );
          })}

          <Link to="/shop" className="continue-shopping">
            ← Continue Shopping
          </Link>
        </section>

        {/* SUMMARY */}
        <aside className="cart-summary glass">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{totalPrice}</span>
          </div>

          <div className="summary-row muted">
            <span>Shipping</span>
            <span>Free</span>
          </div>

          <div className="summary-row muted">
            <span>Estimated Delivery</span>
            <span>3–5 days</span>
          </div>

          <div className="summary-row total">
            <span>Total</span>
            <span>₹{totalPrice}</span>
          </div>

          <Link to="/checkout" className="btn-primary full">
            Proceed to Checkout
          </Link>

          <p className="secure">🔒 Secure checkout</p>
        </aside>
      </div>
    </main>
  );
}
