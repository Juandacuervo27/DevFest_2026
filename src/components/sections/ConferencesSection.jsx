import React, { useMemo, useState } from 'react';
import { CONFERENCES, TRACKS } from '../../data/conferences';
import { SPEAKERS } from '../../data/speakers';
import { ClockIcon, MapPinIcon, SearchIcon } from '../common/Icons';
import PhotoSlot from '../common/PhotoSlot';

export default function ConferencesSection({ onSelectConference }) {
  const [activeTrack, setActiveTrack] = useState('todas');
  const [searchQuery, setSearchQuery] = useState('');

  const speakersById = useMemo(() => {
    const map = {};
    SPEAKERS.forEach((s) => {
      map[s.id] = s;
    });
    return map;
  }, []);

  const tracksById = useMemo(() => {
    const map = {};
    TRACKS.forEach((t) => {
      map[t.id] = t;
    });
    return map;
  }, []);

  const filteredConferences = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return CONFERENCES.filter((conf) => {
      if (activeTrack !== 'todas' && conf.trackId !== activeTrack) {
        return false;
      }
      if (!query) return true;

      const speaker = speakersById[conf.speakerId];
      const searchable = [
        conf.title,
        conf.summary,
        conf.trackLabel,
        conf.room,
        ...(conf.tags || []),
        speaker?.name || '',
        speaker?.organization || '',
      ]
        .join(' ')
        .toLowerCase();
      return searchable.includes(query);
    });
  }, [activeTrack, searchQuery, speakersById]);

  return (
    <section id="conferencias" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Programa Realizado</span>
          <h2 className="section-title">Conferencias de Automatización con IA</h2>
          <p className="section-description">
            Consulta las 7 charlas y demostraciones que se presentaron durante la edición 2026:
            cada sesión cuenta con su espacio para fotografía del encuentro y foto del exponente.
          </p>
        </div>

        <div className="agenda-controls">
          <div className="track-filters" role="tablist" aria-label="Filtrar por eje temático">
            {TRACKS.map((track) => {
              const isActive = activeTrack === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-pill ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveTrack(track.id)}
                >
                  <span className="pill-dot" style={{ backgroundColor: track.color }} />
                  {track.label}
                </button>
              );
            })}
          </div>

          <div className="search-box">
            <SearchIcon size={17} />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar charla, ponente o tecnología (ej. RAG, Python, n8n)..."
              aria-label="Buscar conferencias"
            />
          </div>
        </div>

        {filteredConferences.length === 0 ? (
          <div className="empty-state">
            <p>No encontramos conferencias que coincidan con tu búsqueda actual.</p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setActiveTrack('todas');
                setSearchQuery('');
              }}
            >
              Ver todas las conferencias
            </button>
          </div>
        ) : (
          <div className="conferences-grid">
            {filteredConferences.map((conf) => {
              const speaker = speakersById[conf.speakerId];
              const track = tracksById[conf.trackId];

              return (
                <article key={conf.id} className="conf-card">
                  <PhotoSlot
                    src={conf.photo}
                    alt={conf.photoCaption || conf.title}
                    placeholderTitle="Foto de la conferencia"
                    placeholderHint={conf.photoCaption}
                    accent={track?.color || '#4285F4'}
                    variant="landscape"
                    className="conf-photo-frame"
                  />

                  <div className="conf-card-body">
                    <div className="conf-card-top">
                      <span
                        className="track-badge"
                        style={{
                          borderColor: `${track?.color || '#4285F4'}55`,
                          color: track?.color || '#4285F4',
                          backgroundColor: `${track?.color || '#4285F4'}18`,
                        }}
                      >
                        {conf.trackLabel}
                      </span>

                      <span className="format-badge">{conf.format}</span>
                    </div>

                    <div className="conf-time-row">
                      <span className="conf-meta-item">
                        <ClockIcon size={15} /> {conf.time}
                      </span>
                      <span className="conf-level">{conf.level}</span>
                    </div>

                    <h3 className="conf-title">{conf.title}</h3>
                    <p className="conf-summary">{conf.summary}</p>

                    <div className="conf-tags">
                      {conf.tags.map((tag) => (
                        <span key={tag} className="tag-chip">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="conf-footer">
                      {speaker && (
                        <div className="conf-speaker">
                          <PhotoSlot
                            src={speaker.photo}
                            alt={`Foto de ${speaker.name}`}
                            initials={speaker.initials}
                            accent={speaker.accent}
                            variant="avatar"
                            className="speaker-mini-photo"
                          />
                          <div>
                            <strong>{speaker.name}</strong>
                            <small>{speaker.organization}</small>
                          </div>
                        </div>
                      )}

                      <button
                        type="button"
                        className="btn-link"
                        onClick={() => onSelectConference(conf)}
                      >
                        Ver resumen →
                      </button>
                    </div>

                    <div className="conf-room">
                      <MapPinIcon size={14} />
                      <span>{conf.room}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
