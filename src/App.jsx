import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Catalog from "./pages/Shop";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import Signup from "./pages/Signup"
import ProtectedRoute from "./components/ProtectedRoute";
import Product from "./pages/Product";
import Footer from "./components/Footer";
import AdminProducts from "./pages/AdminProducts";
import AdminOrders from "./pages/AdminOrders";
import Trust from "./pages/Trust";
import OrderSuccess from "./pages/OrderSuccess";
import AdminEditProduct from "./pages/AdminEditProduct";

export default function App() {

  /* ======================================================
   DARK MODE CONTROLLER
  ====================================================== */
  (function () {
    const root = document.documentElement;
    const toggle = document.getElementById("themeToggle");
    const stored = localStorage.getItem("theme");

    // Apply stored or system theme
    if (stored) {
      root.setAttribute("data-theme", stored);
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      root.setAttribute("data-theme", "dark");
    }

    // Update icon
    function updateIcon() {
      if (!toggle) return;
      toggle.textContent =
        root.getAttribute("data-theme") === "dark" ? "☀️" : "🌙";
    }

    updateIcon();

    // Toggle handler
    toggle?.addEventListener("click", () => {
      const isDark = root.getAttribute("data-theme") === "dark";
      const next = isDark ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      updateIcon();
    });
  })();

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Catalog />} />
        <Route path="/product/:slug" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/credentials" element={<Trust />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/admin" element={<Admin />}>
          <Route path="products" element={<AdminProducts />} />
          <Route path="products/edit/:id" element={<AdminEditProduct />} />
          <Route path="orders" element={<AdminOrders />} />
        </Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
