import { useState } from "react";
import { supabase } from "../services/supabase";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password,
    });

    setLoading(false);

    if (error) {
      alert(error.message);
    } else {
      navigate("/");
    }
  }

  return (
    <main className="auth-page">
      <form className="auth-card glass fade-up" onSubmit={handleLogin}>
        <h1>Welcome back</h1>
        <p className="muted">Sign in to continue shopping</p>

        <div className="field">
          <input
            type="email"
            name="email"
            required
            onChange={handleChange}
          />
          <label>Email</label>
        </div>

        <div className="field">
          <input
            type="password"
            name="password"
            required
            onChange={handleChange}
          />
          <label>Password</label>
        </div>

        <button className="btn-primary full" disabled={loading}>
          {loading ? "Signing in..." : "Sign In"}
        </button>

        <p className="auth-footer">
          New here? <Link to="/signup">Create account</Link>
        </p>
      </form>
    </main>
  );
}
