import React, { useEffect } from 'react';
import { SPEAKERS } from '../../datos/ponentes';
import { ClockIcon, CloseIcon, MapPinIcon } from './Iconos';
import EspacioFoto from './EspacioFoto';

export default function ModalConferencia({ conference, onClose }) {
  useEffect(() => {
    if (!conference) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [conference, onClose]);

  if (!conference) return null;

  const speakers = (conference.speakerIds || [])
    .map((speakerId) => SPEAKERS.find((speaker) => speaker.id === speakerId))
    .filter(Boolean);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-conf-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Cerrar resumen de conferencia"
        >
          <CloseIcon size={20} />
        </button>

        <EspacioFoto
          src={conference.photo}
          alt={conference.photoCaption || conference.title}
          placeholderTitle="Fotografía de la sesión"
          placeholderHint={conference.photoCaption}
          accent={speakers[0]?.accent || '#4285F4'}
          variant="landscape"
          className="modal-photo-frame"
        />

        <div className="modal-badges">
          <span className="format-badge">{conference.format}</span>
          <span className="conf-duration">{conference.duration}</span>
        </div>

        <h3 id="modal-conf-title" className="modal-title">
          {conference.title}
        </h3>

        <div className="modal-meta">
          <span>
            <ClockIcon size={16} /> {conference.time}
          </span>
          <span>
            <MapPinIcon size={16} /> {conference.room}
          </span>
        </div>

        {conference.summary && <p className="modal-abstract">{conference.summary}</p>}

        {conference.details && (
          <section className="modal-session-details">
            <h4>Qué se abordó</h4>
            <p>{conference.details}</p>
          </section>
        )}

        {speakers.map((speaker) => (
          <div key={speaker.id} className="modal-speaker-box">
            <EspacioFoto
              src={speaker.photo}
              alt={`Foto de ${speaker.name}`}
              initials={speaker.initials}
              accent={speaker.accent}
              variant="avatar"
              className="modal-speaker-photo"
            />
            <div>
              <strong>{speaker.name}</strong>
              <p className="speaker-role">
                {[speaker.role, speaker.organization].filter(Boolean).join(' · ')}
              </p>
              {speaker.bio && <p className="speaker-bio">{speaker.bio}</p>}
            </div>
          </div>
        ))}

        {conference.resources?.length > 0 && (
          <div className="modal-resources">
            <strong>Recursos de la sesión</strong>
            <div className="session-resources">
              {conference.resources.map((resource) => (
                <a
                  key={resource.url}
                  href={resource.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {resource.label} ↗
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
