import { supabase } from "../services/supabase";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) return alert(error.message);

    if (email !== "admin@naykodi.com") {
      alert("Not authorized");
      return;
    }

    navigate("/admin");
  };

  return (
    <section className="auth-page">
      <div className="auth-card glass">
        <h2>Admin Access</h2>
        <form onSubmit={login}>
          <input name="email" placeholder="Admin email" required />
          <input name="password" type="password" required />
          <button className="btn-primary full">Login</button>
        </form>
      </div>
    </section>
  );
}
