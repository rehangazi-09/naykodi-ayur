import { NavLink } from "react-router-dom";

export default function AdminSidebar() {
  return (
    <aside className="admin-sidebar glass">
      <div className="admin-brand">
        <span className="brand-dot" />
        <h2>Naykodi Admin</h2>
      </div>

      <nav className="admin-nav">
        <NavItem to="/admin" label="Dashboard" />
        <NavItem to="/admin/products" label="Products" />
        <NavItem to="/admin/orders" label="Orders" />
        <NavItem to="/admin/licenses" label="Licenses" />

        <div className="nav-divider" />

        <NavItem to="/admin/customers" label="Customers" disabled />
        <NavItem to="/admin/settings" label="Settings" disabled />

        <div className="nav-divider" />

        <NavItem to="/logout" label="Logout" danger />
      </nav>
    </aside>
  );
}

function NavItem({ to, label, disabled, danger }) {
  return (
    <NavLink
      to={disabled ? "#" : to}
      className={({ isActive }) =>
        [
          "admin-link",
          isActive ? "active" : "",
          disabled ? "disabled" : "",
          danger ? "danger" : ""
        ].join(" ")
      }
      onClick={e => disabled && e.preventDefault()}
    >
      <span className="dot" />
      {label}
    </NavLink>
  );
}
