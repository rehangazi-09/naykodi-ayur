import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";
import { Navigate, Outlet } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";
import AdminTopbar from "../components/AdminTopbar";

export default function Admin() {
  const [allowed, setAllowed] = useState(null);

  useEffect(() => {
    checkAdmin();
  }, []);

  async function checkAdmin() {
    const { data: user } = await supabase.auth.getUser();

    if (!user?.user) {
      setAllowed(false);
      return;
    }

    const { data, error } = await supabase
      .from("profiles")
      .select("is_admin")
      .eq("id", user.user.id)
      .single();

    if (error || !data?.is_admin) {
      setAllowed(false);
    } else {
      setAllowed(true);
    }
  }

  // if (allowed === null) return null;
  // if (!allowed) return <Navigate to="/" replace />;

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <div className="admin-main">
        <AdminTopbar />
        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
