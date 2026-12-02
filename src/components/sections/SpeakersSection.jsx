import React from 'react';
import { SPEAKERS } from '../../data/speakers';
import PhotoSlot from '../common/PhotoSlot';

export default function SpeakersSection() {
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

        <div className="speakers-grid">
          {SPEAKERS.map((speaker) => (
            <article key={speaker.id} className="speaker-card">
              <PhotoSlot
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
      </div>
    </section>
  );
}
