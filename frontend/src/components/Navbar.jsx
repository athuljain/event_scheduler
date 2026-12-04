import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { admin, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-[#5E3B8C]/10 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="text-2xl font-extrabold tracking-tight text-[#5E3B8C] sm:text-3xl"
        >
          Event<span className="text-[#F6C445]">Scheduler</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 md:flex">

          <Link
            to="/"
            className="text-sm font-semibold text-gray-700 transition hover:text-[#5E3B8C]"
          >
            Events
          </Link>

          {isAuthenticated ? (
            <>
              <Link
                to="/admin/dashboard"
                className="text-sm font-semibold text-gray-700 transition hover:text-[#5E3B8C]"
              >
                Dashboard
              </Link>

              <span className="max-w-48 truncate rounded-full bg-[#5E3B8C]/10 px-4 py-2 text-sm font-medium text-[#5E3B8C]">
                {admin?.email}
              </span>

              <button
                onClick={handleLogout}
                className="rounded-xl bg-[#5E3B8C] px-5 py-2.5 text-sm font-bold text-white transition duration-300 hover:bg-[#4B2D73] hover:shadow-md focus:outline-none focus:ring-4 focus:ring-[#5E3B8C]/20"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/admin/login"
              className="rounded-xl bg-[#F6C445] px-5 py-2.5 text-sm font-bold text-[#5E3B8C] transition duration-300 hover:bg-[#ffda70] hover:shadow-md focus:outline-none focus:ring-4 focus:ring-[#F6C445]/30"
            >
              Admin Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#5E3B8C]/20 text-[#5E3B8C] transition hover:bg-[#5E3B8C]/5 md:hidden"
        >
          {menuOpen ? (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-[#5E3B8C]/10 bg-white px-4 py-5 shadow-lg md:hidden">
          <div className="flex flex-col gap-4">

            <Link
              to="/"
              onClick={closeMenu}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-gray-700 transition hover:bg-[#5E3B8C]/5 hover:text-[#5E3B8C]"
            >
              Events
            </Link>

            {isAuthenticated ? (
              <>
                <Link
                  to="/admin/dashboard"
                  onClick={closeMenu}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-gray-700 transition hover:bg-[#5E3B8C]/5 hover:text-[#5E3B8C]"
                >
                  Dashboard
                </Link>

                <div className="rounded-lg bg-[#5E3B8C]/5 px-3 py-3">
                  <p className="text-xs font-medium text-gray-500">
                    Logged in as
                  </p>
                  <p className="mt-1 break-all text-sm font-semibold text-[#5E3B8C]">
                    {admin?.email}
                  </p>
                </div>

                <button
                  onClick={handleLogout}
                  className="w-full rounded-xl bg-[#5E3B8C] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#4B2D73]"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/admin/login"
                onClick={closeMenu}
                className="rounded-xl bg-[#F6C445] px-5 py-3 text-center text-sm font-bold text-[#5E3B8C] transition hover:bg-[#ffda70]"
              >
                Admin Login
              </Link>
            )}

          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;