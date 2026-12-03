import React, { useState } from 'react';
import { CameraIcon } from './Iconos';

export default function EspacioFoto({
  src,
  alt,
  placeholderTitle,
  placeholderHint,
  accent = '#4285F4',
  initials,
  variant = 'landscape',
  className = '',
  showPlaceholderText = true,
}) {
  const [hasError, setHasError] = useState(false);
  const showImage = Boolean(src) && !hasError;

  return (
    <div className={`photo-slot photo-slot-${variant} ${className}`}>
      {showImage ? (
        <img
          src={src}
          alt={alt}
          className="photo-slot-img"
          loading="lazy"
          onError={() => setHasError(true)}
        />
      ) : (
        <div
          className="photo-slot-placeholder"
          style={{
            background: `radial-gradient(circle at top right, ${accent}2b, rgba(11, 18, 32, 0.96) 72%)`,
          }}
        >
          <div className="photo-placeholder-badge" style={{ borderColor: `${accent}55` }}>
            {initials ? (
              <span className="photo-initials" style={{ backgroundColor: accent }}>
                {initials}
              </span>
            ) : (
              <CameraIcon size={variant === 'avatar' ? 16 : 22} />
            )}
          </div>
          {variant !== 'avatar' && showPlaceholderText && (
            <div className="photo-placeholder-copy">
              <strong>{placeholderTitle || 'Espacio para fotografía'}</strong>
              {placeholderHint && <span>{placeholderHint}</span>}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
