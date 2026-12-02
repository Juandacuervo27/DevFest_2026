import React from 'react';
import { EVENT_INFO } from '../../data/eventInfo';

export default function Footer() {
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
          <a href="#sobre">Resumen</a>
          <a href="#conferencias">Conferencias</a>
          <a href="#speakers">Ponentes</a>
          <a href="#galeria">Galería</a>
          <a href="#campus">Sede y Campus</a>
          <a href={`mailto:${EVENT_INFO.email}`}>{EVENT_INFO.email}</a>
        </div>
      </div>
    </footer>
  );
}
