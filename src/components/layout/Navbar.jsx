import React, { useState } from 'react';

const NAV_LINKS = [
  { href: '#sobre', label: 'Resumen' },
  { href: '#conferencias', label: 'Conferencias' },
  { href: '#speakers', label: 'Ponentes' },
  { href: '#galeria', label: 'Galería' },
  { href: '#campus', label: 'Sede y Campus' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#inicio" className="brand" aria-label="Inicio DevFest Sabana 2026">
          <span className="brand-dots" aria-hidden="true">
            <i className="dot dot-blue" />
            <i className="dot dot-red" />
            <i className="dot dot-yellow" />
            <i className="dot dot-green" />
          </span>
          <span className="brand-text">
            <strong>DevFest</strong> <span className="brand-year">Sabana 2026</span>
          </span>
        </a>

        <nav className={`nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <span className="edition-pill">Edición 2026 · Realizada</span>

          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
