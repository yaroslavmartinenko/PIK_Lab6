import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

const CartIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

const MenuIcon = ({ open }) =>
  open ? (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  ) : (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 12h18M3 6h18M3 18h18" />
    </svg>
  );

export default function Navbar() {
  const { totalItems } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const navLinkClass = ({ isActive }) =>
    `font-cyber text-xs tracking-widest uppercase transition-all duration-200 pb-0.5 ${
      isActive
        ? "text-[#00f5ff] border-b border-[#00f5ff]"
        : "text-gray-400 hover:text-[#00f5ff]"
    }`;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled
          ? "bg-[#0a0a0f]/90 backdrop-blur-lg border-b border-[#1a1a2e]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-[#00f5ff] to-[#bf00ff] flex items-center justify-center">
              <span className="text-black font-black text-xs font-cyber">N</span>
            </div>
            <span className="font-cyber text-sm font-bold tracking-widest text-white group-hover:text-[#00f5ff] transition-colors">
              NEBULA<span className="text-[#00f5ff]">.</span>GAMES
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/catalog" className={navLinkClass}>
              Catalog
            </NavLink>
            <Link
              to="/cart"
              className="relative flex items-center gap-1.5 text-gray-400 hover:text-[#00f5ff] transition-colors"
            >
              <CartIcon />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2.5 min-w-[18px] h-[18px] bg-[#00f5ff] text-[#0a0a0f] text-[10px] font-black font-cyber rounded-full flex items-center justify-center px-1 animate-[neonPulse_2s_ease-in-out_infinite]">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile: cart + hamburger */}
          <div className="flex md:hidden items-center gap-4">
            <Link to="/cart" className="relative text-gray-400 hover:text-[#00f5ff] transition-colors">
              <CartIcon />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 min-w-[16px] h-4 bg-[#00f5ff] text-[#0a0a0f] text-[9px] font-black rounded-full flex items-center justify-center px-0.5">
                  {totalItems}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMobileOpen((p) => !p)}
              className="text-gray-400 hover:text-[#00f5ff] transition-colors"
            >
              <MenuIcon open={mobileOpen} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0d0d1a] border-t border-[#1a1a2e] px-6 py-4 flex flex-col gap-4">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/catalog" className={navLinkClass}>
            Catalog
          </NavLink>
        </div>
      )}
    </nav>
  );
}
