import React, { useEffect } from 'react';
import { SPEAKERS } from '../../data/speakers';
import { CheckCircleIcon, ClockIcon, CloseIcon, MapPinIcon } from '../common/Icons';
import PhotoSlot from '../common/PhotoSlot';

export default function ConferenceModal({ conference, onClose }) {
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

  const speaker = SPEAKERS.find((s) => s.id === conference.speakerId);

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

        <PhotoSlot
          src={conference.photo}
          alt={conference.photoCaption || conference.title}
          placeholderTitle="Espacio para foto de la conferencia"
          placeholderHint={conference.photoCaption}
          accent={speaker?.accent || '#4285F4'}
          variant="landscape"
          className="modal-photo-frame"
        />

        <div className="modal-badges">
          <span className="format-badge">{conference.format}</span>
          <span className="conf-level">{conference.level}</span>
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

        <p className="modal-abstract">{conference.abstract}</p>

        <div className="modal-section">
          <h4>Temas clave abordados</h4>
          <ul className="learning-list">
            {conference.keyTakeaways.map((item) => (
              <li key={item}>
                <CheckCircleIcon size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4>Enfoque técnico</h4>
          <p className="modal-prereq">{conference.technicalFocus}</p>
        </div>

        {speaker && (
          <div className="modal-speaker-box">
            <PhotoSlot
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
                {speaker.role} · {speaker.organization}
              </p>
              <p className="speaker-bio">{speaker.bio}</p>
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
