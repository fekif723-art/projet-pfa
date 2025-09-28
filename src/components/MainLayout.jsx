import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const sidebarLinks = [
  { label: "Dashboard", to: "/" },
  { label: "Departments", to: "/departments" },
  { label: "Users", to: "/users" },
  { label: "Tasks", to: "/tasks" },
  { label: "Meetings", to: "/meetings" },
  { label: "Resources", to: "/resources" },
  { label: "Notifications", to: "/notifications" },
  { label: "Logs", to: "/logs" },
  { label: "Settings", to: "/settings" },
];

const MainLayout = ({ children }) => {
  const { user, role, logout } = useContext(AuthContext);

  return (
    <div className="main-layout" style={{ display: "flex", height: "100vh" }}>
      {/* Sidebar */}
      <aside
        style={{ width: 220, background: "#222", color: "#fff", padding: 20 }}
      >
        <h2 style={{ marginBottom: 30 }}>Control Center</h2>
        <nav>
          {sidebarLinks.map((link) => (
            <div key={link.to} style={{ marginBottom: 18 }}>
              <Link
                to={link.to}
                style={{
                  color: "#fff",
                  textDecoration: "none",
                  fontWeight: 500,
                }}
              >
                {link.label}
              </Link>
            </div>
          ))}
        </nav>
      </aside>
      {/* Main Content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Top Bar */}
        <header
          style={{
            height: 60,
            background: "#f5f5f5",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 30px",
            borderBottom: "1px solid #ddd",
          }}
        >
          <div>
            <span style={{ fontWeight: 600, fontSize: 18 }}>
              Welcome, {role}
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <button
              title="Notifications"
              style={{
                background: "none",
                border: "none",
                fontSize: 22,
                cursor: "pointer",
              }}
            >
              🔔
            </button>
            <span style={{ fontWeight: 500 }}>
              {user?.token ? "Admin" : ""}
            </span>
            <button
              onClick={logout}
              style={{
                marginLeft: 10,
                background: "#e74c3c",
                color: "#fff",
                border: "none",
                padding: "6px 16px",
                borderRadius: 4,
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </div>
        </header>
        {/* Page Content */}
        <main style={{ flex: 1, padding: 32, background: "#fafafa" }}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
