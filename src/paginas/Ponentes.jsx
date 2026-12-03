import React from 'react';
import { SPEAKERS } from '../datos/ponentes';
import EspacioFoto from '../componentes/comunes/EspacioFoto';

export default function Ponentes({ onNavigate }) {
  const organizationCount = new Set(SPEAKERS.map((speaker) => speaker.organization)).size;
  const cityCount = new Set(SPEAKERS.map((speaker) => speaker.city)).size;

  return (
    <section id="speakers" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Exponentes Participantes</span>
          <h2 className="section-title">Especialistas que compartieron en esta edición</h2>
          <p className="section-description">
            Cada tarjeta incluye el espacio dedicado para la fotografía del exponente junto a su
            perfil profesional y la conferencia impartida en la Universidad de La Sabana.
          </p>
        </div>

        <div className="speaker-stats" aria-label="Datos de los ponentes">
          <article>
            <strong>{SPEAKERS.length}</strong>
            <span>perfiles participantes</span>
          </article>
          <article>
            <strong>{organizationCount}</strong>
            <span>organizaciones representadas</span>
          </article>
          <article>
            <strong>{cityCount}</strong>
            <span>ciudades de procedencia</span>
          </article>
        </div>

        <div className="speakers-grid">
          {SPEAKERS.map((speaker) => (
            <article key={speaker.id} className="speaker-card">
              <EspacioFoto
                src={speaker.photo}
                alt={`Fotografía de ${speaker.name}`}
                placeholderTitle={`Foto de ${speaker.name}`}
                placeholderHint={speaker.photo}
                initials={speaker.initials}
                accent={speaker.accent}
                variant="portrait"
                className="speaker-photo-frame"
              />

              <div className="speaker-card-body">
                <div>
                  <h3 className="speaker-name">{speaker.name}</h3>
                  <p className="speaker-role">{speaker.role}</p>
                  <p className="speaker-org">
                    {speaker.organization} · {speaker.city}
                  </p>
                </div>

                <p className="speaker-bio">{speaker.bio}</p>

                <div className="speaker-talk">
                  <span>Charla impartida:</span>
                  <strong>{speaker.talkTitle}</strong>
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className="speaker-program-callout">
          <div>
            <span className="section-eyebrow">Conecta con las ideas</span>
            <h3>Explora las sesiones de cada ponente</h3>
            <p>
              Revisa los temas, formatos y espacios asociados a las charlas del programa.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onNavigate('conferencias')}
          >
            Ver programa de conferencias
          </button>
        </aside>
      </div>
    </section>
  );
}
