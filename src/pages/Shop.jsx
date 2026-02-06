import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { supabase } from "../services/supabase";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [concerns, setConcerns] = useState([]);
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();

  const location = useLocation();
  const params = new URLSearchParams(location.search);

  const concern = params.get("concern");
  const search = params.get("search");

  /* ---------------- FETCH CONCERNS ---------------- */
  useEffect(() => {
    fetchConcerns();
  }, []);

  async function fetchConcerns() {
    const { data } = await supabase
      .from("products")
      .select("concern")
      .not("concern", "is", null);

    const unique = [...new Set(data.map(d => d.concern))];
    setConcerns(unique);
  }

  /* ---------------- FETCH PRODUCTS ---------------- */
  useEffect(() => {
    fetchProducts();
  }, [concern, search]);

  async function fetchProducts() {
    setLoading(true);

    let query = supabase.from("products").select("*");

    if (concern) {
      query = query.eq("concern", concern);
    }

    if (search) {
      query = query.ilike("name", `%${search}%`);
    }

    const { data } = await query.order("name");
    setProducts(data || []);
    setLoading(false);
  }

  return (
    <section className="shop-page">
      {/* HEADER */}
      <div className="shop-header glass">
        <h1>
          {concern
            ? formatConcern(concern)
            : "All Ayurvedic Medicines"}
        </h1>

        <p>
          Licensed, certified Ayurvedic medicines supplied directly from
          authorized distributors.
        </p>
      </div>

      {/* FILTERS */}
      <div className="shop-filters">
        <Link
          to="/shop"
          className={`filter-pill glass ${!concern ? "active" : ""}`}
        >
          All
        </Link>

        {concerns.map(c => (
          <Link
            key={c}
            to={`/shop?concern=${c}`}
            className={`filter-pill glass ${
              concern === c ? "active" : ""
            }`}
          >
            {formatConcern(c)}
          </Link>
        ))}
      </div>

      {/* PRODUCTS */}
      {loading ? (
        <p className="center muted">Loading medicines...</p>
      ) : products.length === 0 ? (
        <p className="center muted">No products found.</p>
      ) : (
        <div className="product-grid">
  {products.map(p => (
    <ProductCard key={p.id} product={p} />
  ))}
</div>

      )}
    </section>
  );
}

/* ---------------- HELPERS ---------------- */
function formatConcern(text) {
  return text
    .replace(/-/g, " ")
    .replace(/\b\w/g, l => l.toUpperCase());
}
