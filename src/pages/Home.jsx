import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../services/supabase";
import Product from "./Product";

export default function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    loadFeatured();
  }, []);

  async function loadFeatured() {
    const { data } = await supabase
      .from("products")
      .select("*")
      .eq("is_featured", true)
      .limit(6);

    setFeatured(data || []);
  }

  return (
    <>
    <div className="bg-orbs">
  <span className="bg-orb o1"></span>
  <span className="bg-orb o2"></span>
  <span className="bg-orb o3"></span>
  <span className="bg-orb o4"></span>
  <span className="bg-orb o5"></span>
</div>
      {/* HERO */}
      <section className="hero">
        <div className="hero-glass">
          <div className="hero-text">
            <span className="badge">Licensed • Registered • Trusted</span>

            <h1>
              Authentic Ayurvedic Medicines<br />
              <span>With Proven Results</span>
            </h1>

            <p>
              Authorized supplier & distributor of certified Ayurvedic
              formulations for immunity, chronic conditions, and everyday
              wellness.
            </p>

            <div className="hero-actions">
              <Link to="/shop" className="btn-primary">
                Shop Medicines
              </Link>
              <Link to="/credentials" className="btn-secondary">
                View Licenses
              </Link>
            </div>
          </div>
          <div className="hero-right">
  <div className="product-float p1">
    <img src="/products/Honey.jpeg" alt="Honey" />
    <span>AL Nahal Honey</span>
  </div>

  <div className="product-float p2">
    <img src="/products/Ashwagandha.jpeg" alt="Ashwagandha" />
    <span>Ashwagandha</span>
  </div>
</div>

        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="proof-section">
        <div className="proof-card glass">
          <Proof icon="🧪" title="Lab Tested" text="Quality & purity verified" />
          <Proof icon="📜" title="Licensed" text="Registered & compliant" />
          <Proof icon="🌿" title="Ayurvedic" text="Classical formulations" />
          <Proof icon="✔️" title="Satisfaction" text="Quality guarantee" />
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="section">
        <div className="section-head container">
          <h2>Featured Products</h2>
          <Link to="/shop" className="btn-secondary">View all</Link>
        </div>

        <div className="product-grid">
          {featured.map(p => (
            <Link
              key={p.id}
              to={`/product/${p.slug}`}
              className="product-card glass"
            >
              <div className="product-image-wrap">
    <img
      src={p.image}
      alt={p.name}
      loading="lazy"
      onLoad={e => e.target.classList.add("loaded")}
    />
  </div>
              <h3>{p.name}</h3>
              <p className="price">₹{p.price}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* SHOP BY CONCERN */}
      <section className="section soft container">
        <h2 className="center">Shop by Health Concern</h2>

        <div className="concern-grid">
          <Concern label="Medicine" slug="medicine" />
          <Concern label="Skin" slug="skin" />
          <Concern label="Hair" slug="hair" />
          <Concern label="Immunity" slug="immunity" />
        </div>
      </section>

      {/* AUTHORITY */}
      <section className="section">
        <div className="story glass">
          <h2>Trusted Ayurvedic Supplier & Distributor</h2>
          <p>
            We supply certified Ayurvedic medicines sourced from authorized
            manufacturers, serving clinics, pharmacies, and individual
            customers with consistent quality and verified authenticity.
          </p>
        </div>
      </section>

      {/* BULK CTA */}
      <section className="section">
        <div className="bulk-cta glass">
          <h3>Bulk Orders & Distribution Enquiries</h3>
          <p>
            Clinics, medical stores, and distributors can contact us directly
            for bulk pricing and supply.
          </p>
          <button
            onClick="https://wa.me/919423723689"
            target="_blank"
            className="btn-primary"
          >
            Contact on WhatsApp
          </button>
        </div>
      </section>
    </>
  );
}

/* COMPONENTS */

function Proof({ icon, title, text }) {
  return (
    <div className="proof-item">
      <span className="proof-icon">{icon}</span>
      <div>
        <h4>{title}</h4>
        <p>{text}</p>
      </div>
    </div>
  );
}

function Concern({ label, slug }) {
  return (
    <Link to={`/shop?concern=${slug}`} className="concern-card glass">
      <span className="concern-dot"></span>
      <p>{label}</p>
    </Link>
  );
}
