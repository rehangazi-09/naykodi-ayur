import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    const { data } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    setOrders(data || []);
  }

  async function updateOrderStatus(id, status) {
    await supabase
      .from("orders")
      .update({ status })
      .eq("id", id);

    fetchOrders();
  }

  async function markAsPaid(id) {
    await supabase
      .from("orders")
      .update({ payment_status: "paid" })
      .eq("id", id);

    fetchOrders();
  }


  function sendWhatsApp(o) {
  const ADMIN_PHONE = "918625087749";

  const msg = `
🛒 *New Order Received*
━━━━━━━━━━━━━━
🆔 Order ID: ${o.id}
💰 Total: ₹${o.total}

👤 Name: ${o.shipping?.name}
📞 Phone: ${o.shipping?.phone}

📍 Address:
${o.shipping?.address},
${o.shipping?.city}, ${o.shipping?.state} - ${o.shipping?.pincode}

🧾 Items:
${o.items.map(i => `• ${i.name} × ${i.qty}`).join("\n")}

💳 Payment Method: UPI (QR)
💰 Payment Status: ${o.payment_status === "paid" ? "PAID ✅" : "AWAITING ❌"}

━━━━━━━━━━━━━━
👉 Please send QR code if payment is pending.
`;

  window.open(
    `https://wa.me/${ADMIN_PHONE}?text=${encodeURIComponent(msg)}`,
    "_blank"
  );
}


  return (
    <section className="admin-page">
      <h2>Orders</h2>

      {orders.map(o => (
        <div key={o.id} className="admin-order glass">
          {/* LEFT */}
          <div className="order-main">
            <strong>₹{o.total}</strong>
            <span>{o.user_email}</span>
            <small>{new Date(o.created_at).toLocaleString()}</small>
          </div>

          {/* SHIPPING */}
          <div className="order-shipping">
            <p><strong>{o.shipping?.name}</strong></p>
            <p>{o.shipping?.phone}</p>
            <p>
              {o.shipping?.address}, {o.shipping?.city}
            </p>
            <p>
              {o.shipping?.state} - {o.shipping?.pincode}
            </p>
          </div>

          {/* ITEMS */}
          <div className="order-items">
            {o.items.map((i, idx) => (
              <div key={idx}>
                {i.name} × {i.qty}
              </div>
            ))}
          </div>

          {/* ACTIONS */}
          <div className="order-actions">
  {/* Order status */}
  <select
    value={o.status}
    onChange={e => updateOrderStatus(o.id, e.target.value)}
  >
    <option value="pending">Pending</option>
    <option value="processing">Processing</option>
    <option value="shipped">Shipped</option>
    <option value="completed">Completed</option>
  </select>

  {/* Payment status */}
  {o.payment_status === "awaiting" ? (
    <button
      className="admin-btn secondary"
      onClick={() => markAsPaid(o.id)}
    >
      Mark Paid
    </button>
  ) : (
    <span className="status paid">Paid</span>
  )}

  {/* WhatsApp */}
  <button
    className="whatsapp-btn"
    onClick={() => sendWhatsApp(o)}
  >
    WhatsApp
  </button>
</div>

        </div>
      ))}
    </section>
  );
}
