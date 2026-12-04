import React from 'react';
import { EVENT_INFO, HIGHLIGHTS } from '../datos/evento';
import { GALLERY_PHOTOS } from '../datos/galeria';
import {
  ArrowRightIcon,
  CalendarIcon,
  MapPinIcon,
  SparkIcon,
} from '../componentes/comunes/Iconos';
import EspacioFoto from '../componentes/comunes/EspacioFoto';

export default function Resumen({ onNavigate }) {
  return (
    <>
    <section id="inicio" className="hero">
      <div className="hero-bg-grid" aria-hidden="true" />
      <div className="hero-glow hero-glow-blue" aria-hidden="true" />
      <div className="hero-glow hero-glow-green" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-badge">
            <SparkIcon size={15} />
            <span>{EVENT_INFO.edition}</span>
          </div>

          <h1 className="hero-title">
            Así vivimos <span className="gradient-text">{EVENT_INFO.title}</span>
            <br />
            Una jornada de aprendizaje que compartimos en la{' '}
            <span className="underline-accent">Universidad de La Sabana</span>
          </h1>

          <p className="hero-subtitle">
            El {EVENT_INFO.date} asistimos a DevFest Bogotá como parte de nuestra ficha del SENA.
            En esta crónica reunimos la agenda, los espacios que recorrimos y algunos momentos de la
            jornada.
          </p>

          <div className="hero-meta">
            <div className="meta-chip">
              <CalendarIcon size={17} />
              <span>
                {EVENT_INFO.date} · {EVENT_INFO.timeRange}
              </span>
            </div>
            <div className="meta-chip">
              <MapPinIcon size={17} />
              <span>
                {EVENT_INFO.university} · {EVENT_INFO.city}
              </span>
            </div>
          </div>

          <div className="hero-cta-group">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onNavigate('conferencias')}
            >
              <span>Repasar la agenda</span>
              <ArrowRightIcon size={16} />
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('galeria')}
            >
              Ver las fotos que tomamos
            </button>
          </div>
        </div>

        <aside className="hero-panel" aria-label="Agenda de DevFest Bogotá 2026">
          <div className="panel-header">
            <span className="panel-status panel-status-done">
              <span className="done-dot" /> Jornada realizada
            </span>
            <span className="panel-code">SENA + BOGOTÁ // 2026</span>
          </div>

          <div className="recap-box">
            <p className="countdown-label">La jornada en cifras</p>
            <div className="recap-stats-grid">
              {HIGHLIGHTS.map((item) => (
                <div key={item.shortLabel} className="count-cell">
                  <strong>{item.number}</strong>
                  <span>{item.shortLabel}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pipeline-card">
            <p className="pipeline-title">Así fue la agenda</p>
            <ul className="pipeline-list">
              <li>
                <span className="node-dot" style={{ background: '#4285F4' }} />
                <div>
                  <strong>15 ponencias · 30–40 min</strong>
                  <small>09:00–16:25 · Auditorio David Mejía y Nexus</small>
                </div>
              </li>
              <li>
                <span className="node-dot" style={{ background: '#34A853' }} />
                <div>
                  <strong>12 talleres · 90 min</strong>
                  <small>09:30–15:30 · Salones Adportas</small>
                </div>
              </li>
              <li>
                <span className="node-dot" style={{ background: '#FBBC04' }} />
                <div>
                  <strong>Descansos</strong>
                  <small>11:00–11:15 y 15:30–15:45</small>
                </div>
              </li>
            </ul>
          </div>
        </aside>
      </div>

      <section id="sobre" className="container highlights-strip" aria-label="Cifras de la jornada">
        {HIGHLIGHTS.map((item) => (
          <div key={item.label} className="highlight-card">
            <span className="highlight-number">{item.number}</span>
            <h2 className="highlight-label">{item.label}</h2>
            <p className="highlight-detail">{item.detail}</p>
          </div>
        ))}
      </section>
    </section>

    <section className="section event-story">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Lo que compartimos</span>
          <h2 className="section-title">Tecnología, aprendizaje y comunidad</h2>
          <p className="section-description">
            Estas son algunas de las imágenes que reunimos de DevFest Bogotá 2026.
          </p>
        </div>

        <div className="event-moments-grid">
          {GALLERY_PHOTOS.slice(0, 3).map((item) => (
            <article key={item.id} className="event-moment-card">
              <EspacioFoto
                src={item.photo}
                alt={item.title}
                placeholderTitle={item.title}
                placeholderHint={item.photo}
                accent={item.accent}
                variant="landscape"
              />
              <div className="event-moment-copy">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}
