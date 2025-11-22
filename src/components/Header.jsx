// src/components/Header.jsx
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/projects", label: "Projects" },
    { path: "/partners", label: "Partners" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <header className="fixed-top shadow-sm" style={{ background: "#FFFFFF", zIndex: 1040 }}>
      <div className="container-fluid px-4 px-lg-5 d-flex justify-content-between align-items-center py-3">
        
        {/* LOGO */}
        <Link to="/" className="d-flex align-items-center text-decoration-none">
          <div className="me-2" style={{ width: 44, height: 44 }}>
            <svg viewBox="0 0 100 100" className="w-100 h-100">
              <circle cx="50" cy="50" r="35" fill="#0D8039" />
              <circle cx="50" cy="50" r="20" fill="#FFF8E1" />
            </svg>
          </div>
          <span className="fw-bold fs-4" style={{ color: "#0D8039" }}>
            Sambissy Energy
          </span>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="d-none d-lg-flex align-items-center gap-5">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-decoration-none fw-medium"
              style={{
                color: location.pathname === link.path ? "#0D8039" : "#333",
                position: "relative",
              }}
            >
              {link.label}
              {location.pathname === link.path && (
                <motion.div
                  layoutId="navUnderline"
                  className="position-absolute bottom-0 start-0 w-100"
                  style={{ height: 3, background: "#0D8039", borderRadius: 2 }}
                />
              )}
            </Link>
          ))}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn rounded-pill px-5 py-2 fw-bold text-white"
            style={{ background: "#0D8039" }}
          >
            Get Started
          </motion.button>
        </nav>

        {/* MOBILE MENU */}
        <button
          className="d-lg-none btn p-0"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className="d-flex flex-column gap-2">
            {[0,1,2].map(i => (
              <div key={i} className="w-7 h-1 bg-success rounded" />
            ))}
          </div>
        </button>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      {menuOpen && (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: "auto" }}
          exit={{ height: 0 }}
          className="bg-white border-top d-lg-none"
        >
          <div className="container py-4">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="d-block py-3 text-decoration-none fw-medium"
                style={{ color: "#0D8039" }}
              >
                {link.label}
              </Link>
            ))}
            <button className="btn btn-success w-100 mt-3 rounded-pill py-3 text-white fw-bold">
              Get Started
            </button>
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Header;