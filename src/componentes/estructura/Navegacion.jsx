import React, { useState } from 'react';

const NAV_LINKS = [
  { id: 'resumen', label: 'Resumen' },
  { id: 'conferencias', label: 'Conferencias' },
  { id: 'speakers', label: 'Ponentes' },
  { id: 'galeria', label: 'Galería' },
  { id: 'campus', label: 'Sede y Campus' },
];

export default function Navegacion({ activeTab, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button
          type="button"
          className="brand brand-button"
          aria-label="Ir al resumen de DevFest Sabana 2026"
          onClick={() => {
            onNavigate('resumen');
            setMenuOpen(false);
          }}
        >
          <span className="brand-dots" aria-hidden="true">
            <i className="dot dot-blue" />
            <i className="dot dot-red" />
            <i className="dot dot-yellow" />
            <i className="dot dot-green" />
          </span>
          <span className="brand-text">
            <strong>DevFest</strong> <span className="brand-year">Sabana 2026</span>
          </span>
        </button>

        <nav className={`nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              className={`nav-link ${activeTab === link.id ? 'is-active' : ''}`}
              aria-current={activeTab === link.id ? 'page' : undefined}
              onClick={() => {
                onNavigate(link.id);
                setMenuOpen(false);
              }}
            >
              {link.label}
            </button>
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
