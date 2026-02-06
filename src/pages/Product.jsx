import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Product() {
  const { slug } = useParams();
  const { addToCart, clearCart } = useCart();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);

  const navigate = useNavigate();

  function handleBuyNow() {
    clearCart();          // optional but recommended
    addToCart(product);  // add single item
    navigate("/checkout");
  }


  useEffect(() => {
    fetchProduct();
  }, [slug]);

  async function fetchProduct() {
    const { data } = await supabase
      .from("products")
      .select("*")
      .eq("slug", slug)
      .single();

    setProduct(data);

    if (data?.category) {
      const { data: rel } = await supabase
        .from("products")
        .select("*")
        .eq("category", data.category)
        .neq("id", data.id)
        .limit(8);

      setRelated(rel || []);
    }
  }

  if (!product) return null;

  return (
    <main className="product-page">

      {/* HERO */}
      <section className="product-hero glass">
        <div className="product-gallery">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-info">
          <span className="product-tag">VERIFIED</span>

          <h1>{product.name}</h1>

          {product.short_description && (
  <p className="product-short-desc">
    {product.short_description}
  </p>
)}

          <div className="price-row">
            <span className="price">₹{product.price}</span>
            {product.mrp && <span className="mrp">₹{product.mrp}</span>}
          </div>

          <div className="trust-row">
            ✓ Genuine Product
            ✓ Licensed Distributor
            ✓ Sealed Packaging
          </div>

          <div className="product-actions">
  <button
    className="btn primary buy-now"
    onClick={handleBuyNow}
  >
    Buy Now
  </button>

  <button
    className="btn outline add-cart"
    onClick={() => addToCart(product)}
  >
    Add to Cart
  </button>

</div>

        </div>
      </section>

      {/* DETAILS */}

      {product.description && (
  <section className="product-section glass">
    <h2>Product Description</h2>
    <p className="product-description">
      {product.description?.split("\n").map((line, i) => (
  <p key={i}>{line}</p>
))}

    </p>
  </section>
)}

      <section className="product-section">
  <h2>Why This Product?</h2>

  <div className="benefits-grid">
    {product.benefits?.map((b, i) => (
      <div key={i} className="benefit-card glass">
        <span className="benefit-icon">🌿</span>
        <p>{b}</p>
      </div>
    ))}
  </div>
</section>


      {/* AUTHENTICITY */}
      <section className="auth-box glass">
        <h3>Authenticity Guaranteed</h3>
        <p>
          Supplied by Naykodi Ayurvedic — Licensed distributor of certified
          Ayurvedic medicines. Each product is batch-verified and sealed.
        </p>
      </section>

      {/* RELATED */}
      {related.length > 0 && (
        <section className="related-section">
  <div className="related-header">
    <h2>You may also like</h2>
    <span className="related-sub">Similar Ayurvedic products</span>
  </div>

  <div className="related-slider-wrap">
    <div className="related-slider">
      {related.map(p => (
        <RelatedCard key={p.id} product={p} />
      ))}
    </div>
  </div>
</section>

      )}
    </main>
  );
}

function Detail({ title, text }) {
  if (!text) return null;
  return (
    <div className="detail-block">
      <h4>{title}</h4>
      <p>{text}</p>
    </div>
  );
}

function RelatedCard({ product }) {
  return (
    <a href={`/product/${product.slug}`} className="related-card glass">
      <img src={product.image} alt={product.name} />
      <h4 className="clamp-2">{product.name}</h4>
      <span className="price">₹{product.price}</span>
    </a>
  );
}
