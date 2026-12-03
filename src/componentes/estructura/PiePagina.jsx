import React from 'react';
import { EVENT_INFO } from '../../datos/evento';

const FOOTER_LINKS = [
  { id: 'resumen', label: 'Resumen' },
  { id: 'conferencias', label: 'Conferencias' },
  { id: 'speakers', label: 'Ponentes' },
  { id: 'galeria', label: 'Galería' },
  { id: 'campus', label: 'Sede y Campus' },
];

export default function PiePagina({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <div className="brand footer-brand">
            <span className="brand-dots" aria-hidden="true">
              <i className="dot dot-blue" />
              <i className="dot dot-red" />
              <i className="dot dot-yellow" />
              <i className="dot dot-green" />
            </span>
            <span className="brand-text">
              <strong>DevFest</strong> <span className="brand-year">Sabana 2026</span>
            </span>
          </div>
          <p className="footer-note">
            Memoria del encuentro realizado en la {EVENT_INFO.university} ({EVENT_INFO.city}) el{' '}
            {EVENT_INFO.date} junto a {EVENT_INFO.organizer}.
          </p>
        </div>

        <div className="footer-links">
          {FOOTER_LINKS.map((link) => (
            <button key={link.id} type="button" onClick={() => onNavigate(link.id)}>
              {link.label}
            </button>
          ))}
          <a href={`mailto:${EVENT_INFO.email}`}>{EVENT_INFO.email}</a>
        </div>
      </div>
    </footer>
  );
}
