import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "../services/supabase";
import { generateInvoice } from "../components/generateInvoice";

export default function OrderSuccess() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    fetchOrder();
  }, []);

  async function fetchOrder() {
    const { data } = await supabase
      .from("orders")
      .select("*")
      .eq("id", id)
      .single();

    setOrder(data);
  }

  if (!order) return null;

  return (
    <div className="success-page">
      <div className="success-card glass">
        <div className="success-icon">✓</div>

        <h1>Order Placed</h1>
        <p className="success-msg">
          Thank you! Your order has been successfully placed.
        </p>

        <div className="success-info glass">
          <strong>Order ID</strong>
          <p>{order.id}</p>

          <strong>Total</strong>
          <p>₹{order.total}</p>

          <strong>Status</strong>
          <p>{order.status}</p>
        </div>

        <div className="success-actions">
          <button
  className="btn-secondary"
  onClick={() => generateInvoice(order)}
>
  Download Invoice
</button>
          <Link to="/shop" className="btn-secondary">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
