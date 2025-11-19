/*import React from 'react'
import { useAuth } from '../../../../server/context/authContext'
import './Navbar.css'  // import CSS file

const Navbar = () => {
  const { user } = useAuth()

  return (
    <div className="navbar">
      <p>Welcome {user?.name || 'User'}</p>
      <button className="logout-btn">Logout</button>
    </div>
  )
}
export default Navbar
*/

// Navbar.jsx
import React, { useState } from "react";
import { useAuth } from "../../../../backend/context/authContext";

const Navbar = () => {
  const { user, logout } = useAuth() ?? {};
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    if (typeof logout === "function") {
      logout();
    } else {
      console.warn("logout function not available from auth context");
    }
  };

  const avatarSrc = user?.profileImage
    ? `http://localhost:5000/${user.profileImage}`
    : null;

  const initials = (user?.name || "U")
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <nav className="w-full bg-teal-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Left: Brand / Logo */}
          <div className="flex items-center gap-3">
            
          </div>

          {/* Right: Welcome text + avatar + logout */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex sm:flex-col sm:items-end mr-2">
              <span className="text-sm font-medium">
                Welcome, <span className="font-semibold">{user?.name ?? "User"}</span>
              </span>
              <span className="text-xs opacity-90">{user?.email ?? ""}</span>
            </div>

            {/* Avatar / dropdown */}
            <div className="relative">
              <button
                onClick={() => setOpen((s) => !s)}
                aria-haspopup="true"
                aria-expanded={open}
                className="flex items-center gap-2 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-300 p-1"
                title={user?.name ?? "User menu"}
              >
                {avatarSrc ? (
                  <img
                    src={avatarSrc}
                    alt={`${user?.name ?? "User"} avatar`}
                    className="h-10 w-10 rounded-full object-cover border-2 border-white shadow-sm"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <div className="h-10 w-10 rounded-full bg-teal-800 flex items-center justify-center text-white font-semibold shadow-sm">
                    {initials}
                  </div>
                )}
                <svg
                  className={`h-4 w-4 transition-transform transform ${open ? "rotate-180" : "rotate-0"}`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.293l3.71-4.06a.75.75 0 111.12 1.0l-4.25 4.654a.75.75 0 01-1.12 0L5.21 8.29a.75.75 0 01.02-1.08z" clipRule="evenodd"/>
                </svg>
              </button>

              {/* Dropdown */}
              {open && (
                <div
                  role="menu"
                  aria-label="User menu"
                  className="absolute right-0 mt-2 w-48 rounded-lg bg-white text-gray-800 shadow-lg ring-1 ring-black ring-opacity-5 z-20 overflow-hidden"
                >
                  <div className="px-4 py-3 border-b">
                    <p className="text-sm font-medium">{user?.name ?? "User"}</p>
                    <p className="text-xs text-gray-500">{user?.email ?? ""}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                    role="menuitem"
                    aria-label="Logout"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>

            {/* Mobile compact logout button */}
            <div className="sm:hidden">
              <button
                onClick={handleLogout}
                className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm leading-4 rounded-md bg-teal-500 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-300"
                aria-label="Logout"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
