import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { navLinks } from "../data/mockData";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0b]/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="text-white font-bold text-2xl tracking-tight" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
          axey
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1" ref={dropdownRef}>
          {navLinks.map((link, i) => (
            <div key={i} className="relative">
              {link.hasDropdown ? (
                <button
                  onClick={() => setActiveDropdown(activeDropdown === i ? null : i)}
                  className="flex items-center gap-1 px-3 py-2 text-[13px] text-gray-400 hover:text-white transition-colors uppercase tracking-widest"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  {link.label}
                  <ChevronDown size={12} className={`transition-transform ${activeDropdown === i ? 'rotate-180' : ''}`} />
                </button>
              ) : (
                <a
                  href={link.href || "#"}
                  className="px-3 py-2 text-[13px] text-gray-400 hover:text-white transition-colors uppercase tracking-widest"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  {link.label}
                </a>
              )}
              {link.hasDropdown && activeDropdown === i && (
                <div className="absolute top-full left-0 mt-1 w-56 bg-[#1a1a1c] border border-white/10 rounded-lg shadow-2xl py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  {link.items.map((item, j) => (
                    <a
                      key={j}
                      href={item.href}
                      className="block px-4 py-2.5 text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Auth Buttons */}
        <div className="hidden lg:flex items-center gap-2">
          <a
            href="#"
            className="px-4 py-2 text-[13px] text-white uppercase tracking-widest border border-white/20 rounded hover:bg-white/5 transition-colors"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
          >
            Log In
          </a>
          <a
            href="#"
            className="px-4 py-2 text-[13px] text-white uppercase tracking-widest border border-white/20 rounded bg-white/5 hover:bg-white/10 transition-colors"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
          >
            Sign Up
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-white p-2"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0a0a0b] border-t border-white/5 px-6 py-4 max-h-[80vh] overflow-y-auto">
          {navLinks.map((link, i) => (
            <div key={i} className="py-2">
              {link.hasDropdown ? (
                <>
                  <button
                    onClick={() => setActiveDropdown(activeDropdown === i ? null : i)}
                    className="flex items-center justify-between w-full py-2 text-sm text-gray-300 uppercase tracking-widest"
                    style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                  >
                    {link.label}
                    <ChevronDown size={14} className={`transition-transform ${activeDropdown === i ? 'rotate-180' : ''}`} />
                  </button>
                  {activeDropdown === i && (
                    <div className="pl-4 border-l border-white/10">
                      {link.items.map((item, j) => (
                        <a key={j} href={item.href} className="block py-2 text-sm text-gray-500 hover:text-white transition-colors">
                          {item.label}
                        </a>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <a href={link.href || "#"} className="block py-2 text-sm text-gray-300 uppercase tracking-widest" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
                  {link.label}
                </a>
              )}
            </div>
          ))}
          <div className="flex gap-3 mt-4 pt-4 border-t border-white/10">
            <a href="#" className="flex-1 text-center px-4 py-2.5 text-sm text-white border border-white/20 rounded uppercase tracking-widest" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Log In</a>
            <a href="#" className="flex-1 text-center px-4 py-2.5 text-sm text-white border border-white/20 rounded bg-white/5 uppercase tracking-widest" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Sign Up</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
