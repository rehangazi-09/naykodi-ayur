export default function Trust() {
  return (
    <section className="trust-page">

      {/* HERO */}
      <div className="trust-hero glass">
        <span className="trust-tag">
          Licensed • Registered • Verified
        </span>

        <h1>
          Trusted Ayurvedic <span>Supplier & Distributor</span>
        </h1>

        <p>
          Naykodi Ayurvedic is a legally registered Ayurvedic medicine supplier
          and authorized distributor, operating with valid licenses,
          verified registrations, and full regulatory compliance.
        </p>
      </div>

      {/* PROFILE */}
      <div className="trust-grid">
        <div className="trust-card glass">
          <h3>Business Profile</h3>
          <ul>
            <li><strong>Business Name:</strong> Naykodi Ayurvedic</li>
            <li><strong>Owner:</strong> Mohammed Hanif Saheblal Naykodi</li>
            <li><strong>Nature:</strong> Supplier & Distributor</li>
            <li><strong>Experience:</strong> 10+ Years</li>
            <li><strong>Operating Region:</strong> Maharashtra (Wholesale)</li>
          </ul>
        </div>

        <div className="trust-card glass">
          <h3>Regulatory Status</h3>
          <ul>
            <li>✔ Government Registered Entity</li>
            <li>✔ Licensed Ayurvedic Supplier</li>
            <li>✔ Authorized Distributor</li>
            <li>✔ Valid Registration ID</li>
          </ul>
        </div>
      </div>

      {/* LICENSES */}
      <div className="license-section glass">
        <h2>Licenses & Registrations</h2>

        <div className="license-grid">

          {/* AYUSH / Supplier Registration */}
          <div className="license-item glass">
            <h4>Ayurvedic Supplier Registration</h4>
            <p>
              Issued under State Regulatory Authority for Ayurvedic trade.
            </p>

            <ul>
              <li><strong>Registration ID:</strong> 21518262001694</li>
              <li><strong>Valid Upto:</strong> 19-10-2028</li>
              <li><strong>Registered Name:</strong> M/s Naykodi Ayurvedic</li>
              <li><strong>Address:</strong> Hatkanangale, Kolhapur, Maharashtra</li>
            </ul>

            <span className="license-note">
              ✔ Verified Government Registration
            </span>
          </div>

          {/* Distributor ID */}
          <div className="license-item glass">
            <h4>Authorized Distributor ID</h4>
            <p>
              Official distributor identification issued by
              Riyansh Multitrade Pvt. Ltd.
            </p>

            <ul>
              <li><strong>ID No:</strong> RM4872899</li>
              <li><strong>Designation:</strong> Distributor</li>
              <li><strong>DOJ:</strong> 15-12-2025</li>
              <li><strong>Company:</strong> Riyansh Multitrade Pvt. Ltd.</li>
            </ul>

            <span className="license-note">
              ✔ Authorized Distribution Partner
            </span>
          </div>

        </div>
      </div>

      {/* LICENSE IMAGES */}
      <div className="license-images glass">
        <h2>Verification Documents</h2>

        <div className="license-image-grid">
          <img
            src="/licenses/ayurvedic-registration.jpeg"
            alt="Ayurvedic Registration Card"
          />
          <img
            src="/licenses/distributor-id.jpeg"
            alt="Distributor ID Card"
          />
        </div>

        <p className="image-note">
          These documents are available for verification upon request.
        </p>
      </div>

      {/* BRANDS */}
      <div className="brands-section glass">
        <h2>Authorized Distributor For</h2>

        <div className="brand-pills">
          <span className="brand-pill">Riyansh Multitrade Pvt. Ltd.</span>
          <span className="brand-pill">Ayurvedic Product Partners</span>
        </div>

        <p className="brand-note">
          All medicines are sourced directly from manufacturers,
          supplied with original packaging, batch numbers, and invoices.
        </p>
      </div>

      {/* GUARANTEE */}
      <div className="guarantee glass">
        <h2>Authenticity Guarantee</h2>
        <p>
          Every product sold by Naykodi Ayurvedic is genuine, sealed,
          batch-tracked, and supplied with complete authenticity assurance.
          No duplicates. No counterfeit products.
        </p>
      </div>

      {/* CTA */}
      <div className="trust-cta glass">
        <h3>Shop With Confidence</h3>
        <p>
          Trusted by clinics, practitioners, and wholesale buyers.
        </p>

        <a href="/shop" className="btn-primary">
          Explore Products
        </a>
      </div>

    </section>
  );
}
