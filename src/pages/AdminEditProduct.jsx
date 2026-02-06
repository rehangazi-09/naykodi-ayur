import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../services/supabase";

export default function AdminEditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .single()
      .then(({ data }) => setProduct(data));
  }, [id]);

  function handleChange(e) {
    setProduct({ ...product, [e.target.name]: e.target.value });
  }

  async function save() {
    await supabase
      .from("products")
      .update(product)
      .eq("id", id);

    alert("Product updated");
    navigate("/admin/products");
  }

  if (!product) return null;

  return (
    <div className="admin-edit-page">
  <div className="admin-edit-card">
    <div className="admin-edit-header">
      <h2>Edit Product</h2>
    </div>

    <form className="admin-form">
      <div className="admin-field">
        <label>Product Name</label>
        <input />
      </div>

      <div className="admin-field">
        <label>Price</label>
        <input />
      </div>

      <div className="admin-field full">
        <label>Description</label>
        <textarea />
      </div>
    </form>

    <div className="admin-actions">
      <button className="admin-btn secondary">Cancel</button>
      <button className="admin-btn primary">Save</button>
    </div>
  </div>
</div>

  );
}
