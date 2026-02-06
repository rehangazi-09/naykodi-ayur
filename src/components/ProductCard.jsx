import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart, updateQty, removeFromCart, cart } = useCart();

  const cartItem = cart.find(i => i.id === product.id);
  const qty = cartItem?.qty || 0;

  return (
    <div className="product-card glass">

      {/* CLICKABLE CONTENT */}
      <Link
        to={`/product/${product.slug}`}
        className="product-link"
        aria-label={product.name}
      >
        <div className="product-image-wrap">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onLoad={e => e.target.classList.add("loaded")}
          />
        </div>

        <div className="product-info">
          <h3 className="clamp-2">{product.name}</h3>
          <p className="price">₹{product.price}</p>

          <p className="hover-info">🌿 Verified</p>
        </div>
      </Link>

      {/* ACTIONS */}
      <div
        className="card-actions"
        onClick={e => e.stopPropagation()}
      >
        {qty === 0 ? (
          <button
            className="add-btn"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        ) : (
          <div className="qty-stepper">
            <button
              onClick={() =>
                qty === 1
                  ? removeFromCart(product.id)
                  : updateQty(product.id, qty - 1)
              }
            >
              −
            </button>

            <span>{qty}</span>

            <button
              onClick={() => updateQty(product.id, qty + 1)}
            >
              +
            </button>
          </div>
        )}
      </div>

    </div>
  );
}
