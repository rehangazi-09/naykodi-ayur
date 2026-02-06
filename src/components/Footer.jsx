import { useEffect } from "react";

export default function Footer() {
  useEffect(() => {
    let timeout;

    const onScroll = () => {
      document.body.classList.add("scrolling");

      clearTimeout(timeout);
      timeout = setTimeout(() => {
        document.body.classList.remove("scrolling");
      }, 180);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="footer glass">
      <div className="footer-content">
        <span>© 2026 Naykodi Ayurvedic</span>
        <span>🌿 Pure • Natural • Trusted</span>
      </div>
    </footer>
  );
}
