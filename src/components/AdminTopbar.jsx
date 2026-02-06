import { useState } from "react";

export default function AdminTopbar({ title = "Dashboard" }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="admin-topbar glass">
      <h1 className="admin-title">{title}</h1>

      <div className="admin-top-actions">
        {/* Search (optional, future-ready) */}
        <button className="topbar-icon" title="Search">
          <svg viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>

        {/* Notifications */}
        <button className="topbar-icon" title="Notifications">
          <svg viewBox="0 0 24 24">
            <path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 01-3.46 0" />
          </svg>
        </button>

        {/* Profile */}
        <div className="admin-profile">
          <button
            className="profile-btn"
            onClick={() => setOpen(!open)}
          >
            <span className="profile-avatar">A</span>
            <span className="profile-name">Admin</span>
          </button>

          {open && (
            <div className="profile-menu glass">
              <button>Profile</button>
              <button>Settings</button>
              <button className="danger">Logout</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
