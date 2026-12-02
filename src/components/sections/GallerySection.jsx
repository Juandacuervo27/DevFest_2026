import React from 'react';
import { GALLERY_PHOTOS } from '../../data/gallery';
import PhotoSlot from '../common/PhotoSlot';

export default function GallerySection() {
  return (
    <section id="galeria" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Galería Fotográfica</span>
          <h2 className="section-title">Momentos de DevFest Sabana 2026</h2>
          <p className="section-description">
            Espacio reservado para las fotografías oficiales de la jornada en la Universidad de La
            Sabana: auditorios, talleres, demos en vivo y comunidad.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_PHOTOS.map((item) => (
            <article key={item.id} className="gallery-card">
              <PhotoSlot
                src={item.photo}
                alt={item.title}
                placeholderTitle={item.title}
                placeholderHint={`Foto: ${item.photo}`}
                accent={item.accent}
                variant="landscape"
              />
              <div className="gallery-card-body">
                <span className="gallery-category">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
