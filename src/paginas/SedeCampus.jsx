import React, { useEffect, useRef, useState } from 'react';
import {
  CAMPUS_LOGISTICS,
  EVENT_INFO,
  RECAP_TIMELINE,
} from '../datos/evento';
import { CAMPUS_PHOTOS } from '../datos/galeria';
import { ArrowRightIcon, CloseIcon, MapPinIcon } from '../componentes/comunes/Iconos';
import EspacioFoto from '../componentes/comunes/EspacioFoto';

export default function SedeCampus() {
  const [selectedPhotoId, setSelectedPhotoId] = useState(null);
  const dialogRef = useRef(null);
  const selectedIndex = CAMPUS_PHOTOS.findIndex((photo) => photo.id === selectedPhotoId);
  const selectedPhoto = CAMPUS_PHOTOS[selectedIndex] || null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedPhoto && !dialog.open) {
      dialog.showModal();
    } else if (!selectedPhoto && dialog.open) {
      dialog.close();
    }
  }, [selectedPhoto]);

  const movePhoto = (direction) => {
    const nextIndex = (selectedIndex + direction + CAMPUS_PHOTOS.length) % CAMPUS_PHOTOS.length;
    setSelectedPhotoId(CAMPUS_PHOTOS[nextIndex].id);
  };

  const handleDialogKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      movePhoto(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      movePhoto(1);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      setSelectedPhotoId(null);
    }
  };

  return (
    <>
      <section id="campus" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Lugar del encuentro</span>
            <h2 className="section-title">Universidad de La Sabana — Chía</h2>
            <p className="section-description">
              La jornada se realizó en la Universidad de La Sabana. Las ponencias ocuparon el
              Auditorio David Mejía y Nexus, y los talleres se distribuyeron en cuatro salones
              Adportas.
            </p>
            <a
              className="btn btn-secondary btn-sm campus-map-link"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                'Universidad de La Sabana, Chía, Colombia',
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              <MapPinIcon size={16} /> Ver ubicación del campus
            </a>
          </div>

          <div className="campus-photo-grid" aria-label="Fotografías de la Universidad de La Sabana">
            {CAMPUS_PHOTOS.map((item) => (
              <figure key={item.id} className="campus-photo-card">
                <button
                  type="button"
                  className="campus-photo-button"
                  aria-label={`Ampliar foto: ${item.title}`}
                  onClick={() => setSelectedPhotoId(item.id)}
                >
                  <EspacioFoto
                    src={item.photo}
                    alt={item.title}
                    variant="portrait"
                    showPlaceholderText={false}
                  />
                </button>
                <figcaption>{item.title}</figcaption>
              </figure>
            ))}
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
              <h3>Así transcurrió la jornada · {EVENT_INFO.date}</h3>
              <p>
                El programa incluyó 15 ponencias y 12 talleres de 90 minutos. Como grupo del SENA,
                recorrimos los espacios del campus.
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

      <dialog
        ref={dialogRef}
        className="gallery-lightbox"
        aria-labelledby="campus-lightbox-title"
        onCancel={(event) => {
          event.preventDefault();
          setSelectedPhotoId(null);
        }}
        onClose={() => setSelectedPhotoId(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelectedPhotoId(null);
        }}
        onKeyDown={handleDialogKeyDown}
      >
        {selectedPhoto && (
          <div className="gallery-lightbox-content">
            <header className="gallery-lightbox-header">
              <div>
                <p className="gallery-lightbox-count">
                  Foto {selectedIndex + 1} de {CAMPUS_PHOTOS.length}
                </p>
                <h2 id="campus-lightbox-title">{selectedPhoto.title}</h2>
              </div>
              <button
                type="button"
                className="gallery-lightbox-close"
                aria-label="Cerrar visor"
                onClick={() => setSelectedPhotoId(null)}
              >
                <CloseIcon />
              </button>
            </header>

            <div className="gallery-lightbox-viewer">
              <button
                type="button"
                className="gallery-lightbox-arrow gallery-lightbox-previous"
                aria-label="Ver foto anterior"
                onClick={() => movePhoto(-1)}
              >
                <ArrowRightIcon />
              </button>
              <EspacioFoto
                src={selectedPhoto.photo}
                alt={selectedPhoto.title}
                variant="lightbox"
                showPlaceholderText={false}
              />
              <button
                type="button"
                className="gallery-lightbox-arrow"
                aria-label="Ver foto siguiente"
                onClick={() => movePhoto(1)}
              >
                <ArrowRightIcon />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
