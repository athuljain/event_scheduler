
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { admin, isAuthenticated, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `transition ${
      isActive
        ? "font-semibold text-[#5E3B8C]"
        : "text-gray-700 hover:text-[#5E3B8C]"
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="text-2xl font-bold text-[#5E3B8C]"
        >
          Event<span className="text-[#F6C445]">Scheduler</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 md:flex">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>

          {isAuthenticated ? (
            <>
              <NavLink
                to="/admin/dashboard"
                className={navLinkClass}
              >
                Dashboard
              </NavLink>

              <span className="text-sm font-medium text-gray-600">
                Hi, {admin?.name || admin?.email || "Admin"}
              </span>

              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg bg-[#5E3B8C] px-5 py-2 font-medium text-white transition hover:bg-[#4b2e70]"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/admin/register"
                className={navLinkClass}
              >
                Register
              </NavLink>

              <NavLink
                to="/admin/login"
                className="rounded-lg bg-[#5E3B8C] px-5 py-2 font-medium text-white transition hover:bg-[#4b2e70]"
              >
                Admin Login
              </NavLink>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="text-2xl text-[#2D2040] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-5 md:hidden">
          <div className="flex flex-col gap-5">

            <NavLink
              to="/"
              onClick={closeMenu}
              className={navLinkClass}
            >
              Home
            </NavLink>

            {isAuthenticated ? (
              <>
                <NavLink
                  to="/admin/dashboard"
                  onClick={closeMenu}
                  className={navLinkClass}
                >
                  Dashboard
                </NavLink>

                <span className="text-sm text-gray-600">
                  Logged in as: {admin?.name || admin?.email || "Admin"}
                </span>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full rounded-lg bg-[#5E3B8C] px-5 py-3 text-left font-medium text-white transition hover:bg-[#4b2e70]"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/admin/register"
                  onClick={closeMenu}
                  className={navLinkClass}
                >
                  Register
                </NavLink>

                <NavLink
                  to="/admin/login"
                  onClick={closeMenu}
                  className="rounded-lg bg-[#5E3B8C] px-5 py-3 font-medium text-white"
                >
                  Admin Login
                </NavLink>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
