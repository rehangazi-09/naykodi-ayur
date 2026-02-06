import { useCart } from "../context/CartContext";
import { useState } from "react";
import { supabase } from "../services/supabase";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [shipping, setShipping] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: ""
  });

  function handleChange(e) {
    setShipping({ ...shipping, [e.target.name]: e.target.value });
  }

  async function placeOrder() {
    if (cart.length === 0) return;

    setLoading(true);

    const {
      data: { user }
    } = await supabase.auth.getUser();

    const { data: order, error } = await supabase
    .from("orders")
    .insert({
      name: form.name,
      phone: form.phone,
      address: form.address,
      items: cart,
      total: totalPrice,

      payment_method: "upi_qr",
      payment_status: "awaiting_payment",
    })
    .select()
    .single();

    if (error) {
      alert("Order failed");
      console.error(error);
      setLoading(false);
      return;
    }

  const phone = "918625087749"; // ADMIN NUMBER (with country code)

 const message = `
🛒 *New Order Placed*
━━━━━━━━━━━━━━
🆔 Order ID: ${order.id}
💰 Total: ₹${order.total}

👤 Name: ${order.name}
📞 Phone: ${order.phone}

📦 Items:
${order.items.map(i => `• ${i.name} × ${i.qty}`).join("\n")}

💳 Payment: UPI QR
━━━━━━━━━━━━━━

Please share UPI QR for payment.
`;


  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");


    clearCart();
  }

  return (
    <main className="page checkout-page">
      <h1 className="page-title">Checkout</h1>

      <div className="checkout-layout">
        {/* SHIPPING FORM */}
        <section className="checkout-form glass fade-up">
          <h2>Shipping Details</h2>

          <div className="field">
            <input name="name" placeholder="Name" onChange={handleChange} required />
          </div>

          <div className="field">
            <input name="phone" placeholder="Phone Number" onChange={handleChange} required />
          </div>

          <div className="field">
            <textarea
              name="address"
              rows="3"
              placeholder="Address"
              onChange={handleChange}
              required
            />
          </div>

          <div className="grid-2">
            <div className="field">
              <input name="city" placeholder="City" onChange={handleChange} required />
            </div>

            <div className="field">
              <input name="state" placeholder="State" onChange={handleChange} required />
            </div>

            <div className="field">
              <input name="pincode" placeholder="Pincode" onChange={handleChange} required />
            </div>
          </div>
        </section>

        {/* ORDER SUMMARY */}
        <aside className="checkout-summary glass fade-up delay">
          <h2>Your Order</h2>

          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <span>{item.name} × {item.qty}</span>
              <span>₹{item.price * item.qty}</span>
            </div>
          ))}

          <div className="summary-total">
            <span>Total</span>
            <span>₹{totalPrice}</span>
          </div>

          <button
            className="btn-primary full"
            onClick={placeOrder}
            disabled={loading}
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>

          <p className="trust-note">
            🔒 Secure • Verified • Trusted Checkout
          </p>
        </aside>
      </div>
    </main>
  );
}
