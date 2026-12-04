import React, { useEffect, useRef, useState } from 'react';
import { ArrowRightIcon, CloseIcon } from '../componentes/comunes/Iconos';
import EspacioFoto from '../componentes/comunes/EspacioFoto';
import { GALLERY_PHOTOS } from '../datos/galeria';

const PHOTO_FILTERS = [
  { id: 'todas', label: 'Todas', collection: null },
  { id: 'charlas', label: 'Conferencias', collection: 'charlas' },
  { id: 'comunidad', label: 'Comunidad', collection: 'comunidad' },
];

export default function Galeria() {
  const [activeFilter, setActiveFilter] = useState('todas');
  const [selectedPhotoId, setSelectedPhotoId] = useState(null);
  const dialogRef = useRef(null);

  const visiblePhotos = GALLERY_PHOTOS.filter((photo) => {
    const activeCollection = PHOTO_FILTERS.find((filter) => filter.id === activeFilter)?.collection;
    return activeCollection === null || photo.collection === activeCollection;
  });
  const selectedIndex = visiblePhotos.findIndex((photo) => photo.id === selectedPhotoId);
  const selectedPhoto = visiblePhotos[selectedIndex] || null;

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
    if (visiblePhotos.length < 2) return;

    const nextIndex = (selectedIndex + direction + visiblePhotos.length) % visiblePhotos.length;
    setSelectedPhotoId(visiblePhotos[nextIndex].id);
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
      <section id="galeria" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Fotos del evento</span>
            <h2 className="section-title">Momentos de DevFest Bogotá 2026</h2>
            <p className="section-description">
              Estas son algunas de las conferencias y momentos de comunidad que fotografiamos durante
              la jornada.
            </p>
          </div>

          <div className="gallery-filters" role="group" aria-label="Filtrar fotografías">
            {PHOTO_FILTERS.map((filter) => {
              const count = filter.collection
                ? GALLERY_PHOTOS.filter((photo) => photo.collection === filter.collection).length
                : GALLERY_PHOTOS.length;

              return (
                <button
                  key={filter.id}
                  type="button"
                  className={`filter-pill ${activeFilter === filter.id ? 'is-active' : ''}`}
                  aria-pressed={activeFilter === filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {filter.label}
                  <span className="gallery-filter-count">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="gallery-grid">
            {visiblePhotos.map((photo) => (
              <article key={photo.id} className="gallery-card">
                <button
                  type="button"
                  className="gallery-card-button"
                  aria-label={`Ampliar foto: ${photo.title}`}
                  onClick={() => setSelectedPhotoId(photo.id)}
                >
                  <EspacioFoto
                    src={photo.photo}
                    alt={photo.title}
                    accent={photo.accent}
                    variant="gallery"
                    showPlaceholderText={false}
                  />
                  <h3 className="gallery-card-title">{photo.title}</h3>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        className="gallery-lightbox"
        aria-labelledby="gallery-lightbox-title"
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
                  Foto {selectedIndex + 1} de {visiblePhotos.length}
                </p>
                <h2 id="gallery-lightbox-title">{selectedPhoto.title}</h2>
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
                disabled={visiblePhotos.length < 2}
                onClick={() => movePhoto(-1)}
              >
                <ArrowRightIcon />
              </button>
              <EspacioFoto
                src={selectedPhoto.photo}
                alt={selectedPhoto.title}
                accent={selectedPhoto.accent}
                variant="lightbox"
                showPlaceholderText={false}
              />
              <button
                type="button"
                className="gallery-lightbox-arrow"
                aria-label="Ver foto siguiente"
                disabled={visiblePhotos.length < 2}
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
