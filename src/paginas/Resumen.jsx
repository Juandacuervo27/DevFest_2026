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
            <span>Memoria Oficial · {EVENT_INFO.organizer}</span>
          </div>

          <h1 className="hero-title">
            Así se vivió <span className="gradient-text">DevFest 2026</span>
            <br />
            Automatización con IA en la{' '}
            <span className="underline-accent">Universidad de La Sabana</span>
          </h1>

          <p className="hero-subtitle">
            El pasado {EVENT_INFO.date}, el Campus Puente del Común en Chía, Colombia, reunió a
            desarrolladores, investigadores y estudiantes en una jornada dedicada a agentes
            autónomos, orquestación de flujos inteligentes, DevOps con IA y Edge AI industrial.
          </p>

          <div className="hero-meta">
            <div className="meta-chip">
              <CalendarIcon size={17} />
              <span>
                Realizado el {EVENT_INFO.date} · {EVENT_INFO.timeRange}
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
              <span>Explorar Conferencias Realizadas</span>
              <ArrowRightIcon size={16} />
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('speakers')}
            >
              Conocer a los Ponentes
            </button>
          </div>
        </div>

        <aside className="hero-panel" aria-label="Balance de la edición 2026">
          <div className="panel-header">
            <span className="panel-status panel-status-done">
              <span className="done-dot" /> Edición Finalizada
            </span>
            <span className="panel-code">SABANA // NOV-2026</span>
          </div>

          <div className="recap-box">
            <p className="countdown-label">Balance general del encuentro</p>
            <div className="recap-stats-grid">
              <div className="count-cell">
                <strong>650+</strong>
                <span>Asistentes</span>
              </div>
              <div className="count-cell">
                <strong>7</strong>
                <span>Sesiones</span>
              </div>
              <div className="count-cell">
                <strong>4</strong>
                <span>Auditorios</span>
              </div>
              <div className="count-cell">
                <strong>10h</strong>
                <span>Jornada</span>
              </div>
            </div>
          </div>

          <div className="pipeline-card">
            <p className="pipeline-title">Ejes temáticos que se presentaron</p>
            <ul className="pipeline-list">
              <li>
                <span className="node-dot" style={{ background: '#4285F4' }} />
                <div>
                  <strong>Agentes &amp; Tool Calling</strong>
                  <small>Orquestación multi-agente y voz multimodal en vivo</small>
                </div>
              </li>
              <li>
                <span className="node-dot" style={{ background: '#34A853' }} />
                <div>
                  <strong>Hiperautomatización</strong>
                  <small>Flujos con n8n, webhooks y RAG agéntico regulado</small>
                </div>
              </li>
              <li>
                <span className="node-dot" style={{ background: '#FBBC04' }} />
                <div>
                  <strong>DevOps Autónomo</strong>
                  <small>CI/CD inteligente, testing y diagnóstico de incidentes</small>
                </div>
              </li>
              <li>
                <span className="node-dot" style={{ background: '#EA4335' }} />
                <div>
                  <strong>Edge AI Industrial</strong>
                  <small>Visión por computador aplicada en la Sabana de Bogotá</small>
                </div>
              </li>
            </ul>
          </div>
        </aside>
      </div>

      <section id="sobre" className="container highlights-strip" aria-label="Cifras del evento realizado">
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
          <span className="section-eyebrow">La experiencia</span>
          <h2 className="section-title">Tecnología, aprendizaje y comunidad</h2>
          <p className="section-description">
            Una mirada a algunos de los espacios y momentos que hicieron parte de DevFest Sabana
            2026.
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
