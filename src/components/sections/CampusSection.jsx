import React from 'react';
import { CAMPUS_LOGISTICS, EVENT_INFO, RECAP_TIMELINE } from '../../data/eventInfo';
import { MapPinIcon } from '../common/Icons';

export default function CampusSection() {
  return (
    <section id="campus" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Sede del Evento</span>
          <h2 className="section-title">Universidad de La Sabana — Chía</h2>
          <p className="section-description">
            La jornada tuvo lugar en el {EVENT_INFO.campus} ({EVENT_INFO.address}), distribuyendo
            conferencias y talleres entre el Edificio Ad Portas, K-Lab y laboratorios de
            Ingeniería.
          </p>
        </div>

        <div className="logistics-grid">
          {CAMPUS_LOGISTICS.map((item) => (
            <article key={item.title} className="logistics-card">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <div className="campus-banner">
          <div className="campus-banner-info">
            <span className="meta-chip">
              <MapPinIcon size={16} /> Campus Puente del Común, Chía
            </span>
            <h3>Así transcurrió la jornada del {EVENT_INFO.date}</h3>
            <p>
              Durante diez horas continuas, estudiantes, docentes y profesionales de Bogotá y
              Sabana Centro intercambiaron experiencias técnicas sobre automatización inteligente en
              los principales escenarios del campus.
            </p>
          </div>
          <div className="campus-schedule-mini">
            {RECAP_TIMELINE.map((slot) => (
              <div key={slot.time}>
                <strong>{slot.time}</strong>
                <span>{slot.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
