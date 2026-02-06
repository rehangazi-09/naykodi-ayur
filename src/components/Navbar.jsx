import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { useCart } from "../context/CartContext";
import { supabase } from "../services/supabase";

export default function Navbar() {
  const { cart } = useCart();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const inputRef = useRef(null);

  /* =========================
     AUTH STATE
  ========================= */
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data?.user || null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  /* =========================
     SEARCH
  ========================= */
  useEffect(() => {
    if (!searchOpen) return;

    if (!query.trim()) {
      setSuggestions([]);
      return;
    }

    const timeout = setTimeout(fetchSuggestions, 250);
    return () => clearTimeout(timeout);
  }, [query, searchOpen]);

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  async function fetchSuggestions() {
    const { data } = await supabase
      .from("products")
      .select("id, name")
      .ilike("name", `%${query}%`)
      .limit(5);

    setSuggestions(data || []);
  }

  function handleSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;

    navigate(`/shop?search=${encodeURIComponent(query)}`);
    resetSearch();
  }

  function handleSuggestionClick(id) {
    navigate(`/product/${slug}`);
    resetSearch();
  }

  function resetSearch() {
    setQuery("");
    setSuggestions([]);
    setSearchOpen(false);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate("/");
  }

  return (
    <nav className="navbar glass">
      {/* LOGO */}
      <Link to="/" className="logo">
        NAYKODI AYURVEDIC
      </Link>

      {/* SEARCH */}
      <div className={`nav-search ${searchOpen ? "open" : ""}`}>
        {!searchOpen && (
          <button
            className="search-btn"
            onClick={() => setSearchOpen(true)}
            aria-label="Search"
          >
            <svg
              className="search-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        )}

        {searchOpen && (
          <form onSubmit={handleSearch}>
            <input
              ref={inputRef}
              type="text"
              placeholder="Search medicines…"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />

            <button
              type="button"
              className="close-btn"
              onClick={resetSearch}
            >
              ✕
            </button>

            {suggestions.length > 0 && (
              <div className="search-suggestions glass">
                {suggestions.map(item => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSuggestionClick(item.id)}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            )}
          </form>
        )}
      </div>


      {/* NAV LINKS */}
      <div className="nav-links desktop">
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>

        <Link to="/cart" className="cart-link">
          Cart
          {cart.length > 0 && (
            <span className="cart-badge">{cart.length}</span>
          )}
        </Link>

        {!user ? (
          <Link to="/login" className="nav-auth-btn">
            Login / Sign up
          </Link>
        ) : (
          <button
            onClick={handleLogout}
            className="nav-auth-btn outline"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
