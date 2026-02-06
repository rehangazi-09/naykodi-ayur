import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";
import AdminBulkUpload from "../components/AdminBulkUpload";
import AdminBulkImageUpload from "../components/AdminBulkImageUpload";
import AdminEditProduct from "./AdminEditProduct";
import { Link } from "react-router-dom";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: "",
    price: "",
    mrp: "",
    brand: "",
    category: "",
    sku: "",
    short_description: "",
    description: "",
    usage: "",
    ingredients: "",
    benefits: ""
  });


  useEffect(() => {
    fetchProducts();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value});
  }

  async function fetchProducts() {
    const { data } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    setProducts(data || []);
  }

  async function saveProduct(e) {
    e.preventDefault();
    const f = e.target;

    const payload = {
  name: form.name,
  price: Number(form.price),
  mrp: Number(form.mrp) || null,
  brand: form.brand,
  category: form.category,
  sku: form.sku,
  short_description: form.short_description,
  description: form.description,
  usage: form.usage,
  ingredients: form.ingredients,
  benefits: form.benefits
    ? form.benefits.split("\n").filter(Boolean)
    : [],
  images,
  image: images?.[0] || null,
  is_featured,
};


    if (editing) {
      await supabase.from("products").update(payload).eq("id", editing.id);
    } else {
      await supabase.from("products").insert(payload);
    }

    setEditing(null);
    f.reset();
    fetchProducts();
  }

  async function deleteProduct(id) {
    if (!confirm("Delete this product permanently?")) return;
    await supabase.from("products").delete().eq("id", id);
    fetchProducts();
  }

  async function toggle(id, field, value) {
    await supabase.from("products").update({ [field]: value }).eq("id", id);
    fetchProducts();
  }

  return (
    <section className="admin-page">
      <h2>Manage Products</h2>

      {/* ADD / EDIT FORM */}
      <form className="admin-form glass" onSubmit={saveProduct}>
  <h3>{editing ? "Edit Product" : "Add Product"}</h3>

  <input name="name" placeholder="Product Name" onChange={handleChange} required />

  <div className="grid-2">
    <input name="price" type="number" placeholder="Selling Price" onChange={handleChange} required />
    <input name="mrp" type="number" placeholder="MRP (optional)" onChange={handleChange} />
  </div>

  <div className="grid-2">
    <input name="brand" placeholder="Brand / Manufacturer" onChange={handleChange} />
    <input name="category" placeholder="Category (e.g. Digestive)" onChange={handleChange} />
  </div>

  <input name="sku" placeholder="SKU / Product Code (optional)" onChange={handleChange} />

  <input
  type="file"
  multiple
  accept="image/*"
  onChange={async (e) => {
    const files = Array.from(e.target.files);
    const uploaded = [];

    for (const file of files) {
      const url = await uploadImage(file);
      uploaded.push(url);
    }

    setImages(uploaded);
  }}
/>

  <div className="toggle-row">
    <label>
      <input type="checkbox" name="featured" /> Featured
    </label>
    <label>
      <input type="checkbox" name="active" defaultChecked /> Active
    </label>
  </div>

  <button className="btn-primary add-product">
    {editing ? "Update Product" : "Add Product"}
  </button>
</form>

      {/* PRODUCT LIST */}
      <div className="admin-list">
        {products.map(p => (
          <div key={p.id} className="admin-item glass">
            <img src={p.image} alt={p.name} />

            <div className="admin-info">
              <strong>{p.name}</strong>
              <span>₹{p.price}</span>
            </div>

            <div className="admin-actions">
              <Link
        to={`/admin/products/edit/${p.id}`}
        className="btn-primary"
      >
        Edit
      </Link>
              <button className="btn-secondary" onClick={() => deleteProduct(p.id)}>Delete</button>

              <label>
                <input
                  type="checkbox"
                  checked={p.is_featured}
                  onChange={e =>
                    toggle(p.id, "is_featured", e.target.checked)
                  }
                />
                Featured
              </label>
            </div>
          </div>
        ))}
      </div>

      <AdminBulkUpload />

    <AdminBulkImageUpload />
    </section>
  );
}
