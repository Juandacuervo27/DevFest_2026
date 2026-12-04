import React, { useEffect, useMemo, useState } from 'react';
import { AGENDA_MOMENTS } from '../datos/evento';
import { CONFERENCES, TRACKS } from '../datos/conferencias';
import { SPEAKERS } from '../datos/ponentes';
import { ClockIcon, MapPinIcon, SearchIcon } from '../componentes/comunes/Iconos';
import EspacioFoto from '../componentes/comunes/EspacioFoto';

const SAVED_SESSION_KEY = 'devfest-bogota-2026-itinerary';
const ATTENDANCE_NOTES_KEY = 'devfest-bogota-2026-attendance-notes';
const SESSION_IDS = new Set(CONFERENCES.map((conference) => conference.id));
const ROOMS = [...new Set(CONFERENCES.map((conference) => conference.room))];
const ATTENDED_CONFERENCES = CONFERENCES.filter((conference) => conference.attended);
const ATTENDED_SESSION_IDS = new Set(ATTENDED_CONFERENCES.map((conference) => conference.id));

export default function Conferencias({ onSelectConference }) {
  const [activeTrack, setActiveTrack] = useState('todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRoom, setSelectedRoom] = useState('todas');
  const [savedSessionIds, setSavedSessionIds] = useState([]);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [storageLoaded, setStorageLoaded] = useState(false);
  const [storageError, setStorageError] = useState('');
  const [attendanceNotes, setAttendanceNotes] = useState({});
  const [attendanceNotesLoaded, setAttendanceNotesLoaded] = useState(false);
  const [attendanceNotesLoadError, setAttendanceNotesLoadError] = useState('');
  const [attendanceNotesSaveError, setAttendanceNotesSaveError] = useState('');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SAVED_SESSION_KEY) || '';
      setSavedSessionIds(saved.split('|').filter((id) => SESSION_IDS.has(id)));
    } catch {
      setStorageError('No se pudo cargar el recorrido guardado en este navegador.');
    }
    setStorageLoaded(true);
  }, []);

  useEffect(() => {
    if (!storageLoaded) return;
    try {
      window.localStorage.setItem(SAVED_SESSION_KEY, savedSessionIds.join('|'));
      setStorageError('');
    } catch {
      setStorageError('No se pudieron guardar los cambios del recorrido en este navegador.');
    }
  }, [savedSessionIds, storageLoaded]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(ATTENDANCE_NOTES_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          setAttendanceNotesLoadError('Las impresiones guardadas tienen un formato no válido.');
        } else {
          const validNotes = {};
          Object.entries(parsed).forEach(([sessionId, note]) => {
            if (ATTENDED_SESSION_IDS.has(sessionId) && typeof note === 'string') {
              validNotes[sessionId] = note;
            }
          });
          setAttendanceNotes(validNotes);
        }
      }
    } catch {
      setAttendanceNotesLoadError('No se pudieron cargar las impresiones guardadas en este navegador.');
    }
    setAttendanceNotesLoaded(true);
  }, []);

  useEffect(() => {
    if (!attendanceNotesLoaded) return;
    try {
      window.localStorage.setItem(ATTENDANCE_NOTES_KEY, JSON.stringify(attendanceNotes));
      setAttendanceNotesSaveError('');
    } catch {
      setAttendanceNotesSaveError('No se pudieron guardar las impresiones en este navegador.');
    }
  }, [attendanceNotes, attendanceNotesLoaded]);

  const speakersById = useMemo(() => {
    const map = {};
    SPEAKERS.forEach((speaker) => {
      map[speaker.id] = speaker;
    });
    return map;
  }, []);

  const tracksById = useMemo(() => {
    const map = {};
    TRACKS.forEach((track) => {
      map[track.id] = track;
    });
    return map;
  }, []);

  const filteredConferences = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return CONFERENCES.filter((conference) => {
      if (activeTrack !== 'todas' && conference.trackId !== activeTrack) return false;
      if (selectedRoom !== 'todas' && conference.room !== selectedRoom) return false;
      if (showSavedOnly && !savedSessionIds.includes(conference.id)) return false;
      if (!query) return true;

      const sessionSpeakers = (conference.speakerIds || [])
        .map((speakerId) => speakersById[speakerId])
        .filter(Boolean);
      const searchable = [
        conference.title,
        conference.summary,
        conference.trackLabel,
        conference.room,
        ...(conference.tags || []),
        ...sessionSpeakers.flatMap((speaker) => [
          speaker.name,
          speaker.role,
          speaker.organization,
        ]),
      ]
        .join(' ')
        .toLowerCase();
      return searchable.includes(query);
    });
  }, [
    activeTrack,
    searchQuery,
    selectedRoom,
    showSavedOnly,
    savedSessionIds,
    speakersById,
  ]);

  const groupedConferences = useMemo(
    () =>
      filteredConferences.reduce((groups, conference) => {
        const time = conference.time.slice(0, 5);
        let group = groups[groups.length - 1];
        if (!group || group.time !== time) {
          group = { time, sessions: [] };
          groups.push(group);
        }
        group.sessions.push(conference);
        return groups;
      }, []),
    [filteredConferences],
  );

  const groupsByTime = useMemo(
    () => new Map(groupedConferences.map((group) => [group.time, group])),
    [groupedConferences],
  );

  const toggleSavedSession = (sessionId) => {
    setSavedSessionIds((current) =>
      current.includes(sessionId)
        ? current.filter((id) => id !== sessionId)
        : [...current, sessionId],
    );
  };

  const updateAttendanceNote = (sessionId, note) => {
    setAttendanceNotes((current) => ({ ...current, [sessionId]: note }));
  };

  const resetFilters = () => {
    setActiveTrack('todas');
    setSearchQuery('');
    setSelectedRoom('todas');
    setShowSavedOnly(false);
  };

  return (
    <section id="conferencias" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Programa de la jornada · 28 de noviembre</span>
          <h2 className="section-title">Agenda completa de la jornada</h2>
          <p className="section-description">
            La jornada reunió 27 sesiones: 15 ponencias, incluida la keynote, y 12 talleres
            prácticos en tres bloques paralelos. Reunimos aquí los horarios, las salas y los
            recursos que quedaron disponibles.
          </p>
        </div>

        <div className="program-stats" aria-label="Cifras de la jornada">
          <article>
            <strong>{CONFERENCES.length}</strong>
            <span>sesiones de la jornada</span>
          </article>
          <article>
            <strong>{SPEAKERS.length}</strong>
            <span>ponentes y talleristas</span>
          </article>
          <article>
            <strong>{ROOMS.length}</strong>
            <span>salas utilizadas</span>
          </article>
        </div>

        <section className="attended-sessions" aria-labelledby="attended-sessions-title">
          <div className="attended-sessions-header">
            <div>
              <span className="section-eyebrow">Nuestra ficha del SENA · DevFest Bogotá</span>
              <h3 id="attended-sessions-title" className="section-title">
                Conferencias y talleres que compartimos
              </h3>
              <p>
                Reunimos siete sesiones destacadas de nuestra jornada en la Universidad de La Sabana.
                Algunas ocurrieron en paralelo; aquí conservamos los temas y aprendizajes que seguimos
                como ficha.
              </p>
            </div>
            <span className="attended-sessions-count">
              {ATTENDED_CONFERENCES.length} sesiones
            </span>
          </div>

          <p className="attended-notes-hint">
            Podemos añadir una impresión personal a cada tarjeta; se guarda automáticamente en este navegador.
          </p>
          {(attendanceNotesLoadError || attendanceNotesSaveError) && (
            <p className="storage-message" role="status">
              {attendanceNotesLoadError || attendanceNotesSaveError}
            </p>
          )}

          <div className="attended-sessions-grid">
            {ATTENDED_CONFERENCES.map((conference) => {
              const track = tracksById[conference.trackId];
              const sessionSpeakers = (conference.speakerIds || [])
                .map((speakerId) => speakersById[speakerId])
                .filter(Boolean);

              return (
                <article
                  key={conference.id}
                  className="attended-session-card"
                  style={{ '--theme-color': track?.color || '#4285F4' }}
                >
                  <EspacioFoto
                    src={conference.photo}
                    alt={conference.photoCaption || conference.title}
                    placeholderTitle="Foto de la sesión"
                    placeholderHint="DevFest Bogotá 2026"
                    accent={track?.color || '#4285F4'}
                    variant="landscape"
                    className="conf-photo-frame"
                  />
                  <div className="attended-session-body">
                    <div className="conf-card-top">
                      <span
                        className="track-badge"
                        style={{
                          borderColor: `${track?.color || '#4285F4'}55`,
                          color: track?.color || '#4285F4',
                          backgroundColor: `${track?.color || '#4285F4'}18`,
                        }}
                      >
                        {conference.trackLabel}
                      </span>
                      <span className="format-badge">{conference.format}</span>
                    </div>
                    <h4 className="conf-title">{conference.title}</h4>
                    <div className="attended-session-meta">
                      <span><ClockIcon size={15} /> {conference.time}</span>
                      <span><MapPinIcon size={15} /> {conference.room}</span>
                    </div>
                    <p className="attended-session-note">{conference.attendeeNote}</p>

                    <div className="attended-session-speakers">
                      {sessionSpeakers.map((speaker) => (
                        <div key={speaker.id} className="conf-speaker">
                          <EspacioFoto
                            src={speaker.photo}
                            alt={`Foto de ${speaker.name}`}
                            initials={speaker.initials}
                            accent={speaker.accent}
                            variant="avatar"
                            className="speaker-mini-photo"
                          />
                          <div>
                            <strong>{speaker.name}</strong>
                            <small>
                              {[speaker.role, speaker.organization].filter(Boolean).join(' · ')}
                            </small>
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      className="btn-link attended-details-button"
                      onClick={() => onSelectConference(conference)}
                    >
                      Ver detalles →
                    </button>

                    <details className="attended-reflection">
                      <summary>
                        {attendanceNotes[conference.id] ? 'Editar nuestra impresión' : 'Añadir nuestra impresión'}
                      </summary>
                      <label htmlFor={`attendance-note-${conference.id}`}>
                        Nuestra impresión personal (opcional)
                      </label>
                      <textarea
                        id={`attendance-note-${conference.id}`}
                        value={attendanceNotes[conference.id] || ''}
                        onChange={(event) =>
                          updateAttendanceNote(conference.id, event.target.value)
                        }
                        placeholder="¿Qué idea, ejemplo o aprendizaje queremos recordar?"
                        rows={3}
                      />
                    </details>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="program-themes" aria-labelledby="program-themes-title">
          <div className="section-header">
            <span className="section-eyebrow">Formatos de la jornada</span>
            <h3 id="program-themes-title" className="section-title">
              Ponencias y talleres que hicieron parte del programa
            </h3>
          </div>
          <div className="program-themes-grid">
            {TRACKS.filter((track) => track.id !== 'todas').map((track) => {
              const sessionCount = CONFERENCES.filter(
                (conference) => conference.trackId === track.id,
              ).length;

              return (
                <article
                  key={track.id}
                  className="program-theme-card"
                  style={{ '--theme-color': track.color }}
                >
                  <span>{sessionCount} {sessionCount === 1 ? 'sesión' : 'sesiones'}</span>
                  <h4>{track.label}</h4>
                  <p>{track.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <div className="agenda-controls">
          <div className="track-filters" role="tablist" aria-label="Filtrar por formato de sesión">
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

          <div className="agenda-secondary-controls">
            <label className="room-filter">
              <MapPinIcon size={16} />
              <span>Sala</span>
              <select
                value={selectedRoom}
                onChange={(event) => setSelectedRoom(event.target.value)}
                aria-label="Filtrar por sala"
              >
                <option value="todas">Todas las salas</option>
                {ROOMS.map((room) => (
                  <option key={room} value={room}>{room}</option>
                ))}
              </select>
            </label>
            <button
              type="button"
              className={`filter-pill itinerary-toggle ${showSavedOnly ? 'is-active' : ''}`}
              aria-pressed={showSavedOnly}
              onClick={() => setShowSavedOnly((current) => !current)}
            >
              Nuestro recorrido <span>{savedSessionIds.length}</span>
            </button>
          </div>

          <div className="search-box">
            <SearchIcon size={17} />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Buscar sesión, persona, sala o tema..."
              aria-label="Buscar conferencias"
            />
          </div>
        </div>
        {storageError && <p className="storage-message" role="status">{storageError}</p>}

        {filteredConferences.length === 0 ? (
          <div className="empty-state">
            <p>No encontramos sesiones que coincidan con los filtros seleccionados.</p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={resetFilters}
            >
              Ver toda la agenda
            </button>
          </div>
        ) : (
          <>
            <nav className="agenda-time-nav" aria-label="Saltar a un horario de la jornada">
              {AGENDA_MOMENTS.map((moment) => {
                const group = groupsByTime.get(moment.time);
                if (moment.type === 'sessions' && !group) return null;

                return (
                  <a
                    key={moment.time}
                    href={`#agenda-${moment.time.replace(':', '')}`}
                    className={`agenda-time-link ${moment.type !== 'sessions' ? 'is-marker' : ''}`}
                  >
                    <time>{moment.time}</time>
                    <span>
                      {moment.type === 'sessions'
                        ? `${group.sessions.length} ${group.sessions.length === 1 ? 'sesión' : 'sesiones'}`
                        : moment.title}
                    </span>
                  </a>
                );
              })}
            </nav>

            <div className="agenda-schedule">
              {AGENDA_MOMENTS.map((moment) => {
                const group = groupsByTime.get(moment.time);
                const anchorId = `agenda-${moment.time.replace(':', '')}`;

                if (moment.type !== 'sessions') {
                  return (
                    <div
                      key={moment.time}
                      id={anchorId}
                      className={`agenda-marker ${moment.type === 'break' ? 'is-break' : ''}`}
                    >
                      <time>{moment.time}–{moment.endTime}</time>
                      <strong>{moment.title}</strong>
                    </div>
                  );
                }

                if (!group) return null;

                return (
                  <section key={moment.time} id={anchorId} className="agenda-time-group">
                    <div className="agenda-time-heading">
                      <h3><time>{moment.time}</time></h3>
                      <span>{moment.title}</span>
                      <small>
                        {group.sessions.length}{' '}
                        {group.sessions.length === 1 ? 'sesión' : 'sesiones'}
                      </small>
                    </div>
                    <div className="conferences-grid">
                      {group.sessions.map((conference) => {
                        const track = tracksById[conference.trackId];
                        const sessionSpeakers = (conference.speakerIds || [])
                          .map((speakerId) => speakersById[speakerId])
                          .filter(Boolean);
                        const isSaved = savedSessionIds.includes(conference.id);

                        return (
                          <article key={conference.id} className="conf-card">
                            <EspacioFoto
                              src={conference.photo}
                              alt={conference.photoCaption || conference.title}
                              placeholderTitle="Foto de la sesión"
                              placeholderHint="DevFest Bogotá 2026"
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
                                  {conference.trackLabel}
                                </span>
                                <span className="format-badge">{conference.format}</span>
                              </div>

                              <div className="conf-time-row">
                                <span className="conf-meta-item">
                                  <ClockIcon size={15} /> {conference.time}
                                </span>
                                <span className="conf-duration">{conference.duration}</span>
                              </div>

                              <h4 className="conf-title">{conference.title}</h4>
                              {conference.summary && (
                                <p className="conf-summary">{conference.summary}</p>
                              )}

                              <div className="conf-tags">
                                {(conference.tags || []).map((tag) => (
                                  <span key={tag} className="tag-chip">#{tag}</span>
                                ))}
                              </div>

                              {conference.resources?.length > 0 && (
                                <div className="session-resources" aria-label="Recursos de la sesión">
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
                              )}

                              <div className="conf-speakers">
                                {sessionSpeakers.map((speaker) => (
                                  <div key={speaker.id} className="conf-speaker">
                                    <EspacioFoto
                                      src={speaker.photo}
                                      alt={`Foto de ${speaker.name}`}
                                      initials={speaker.initials}
                                      accent={speaker.accent}
                                      variant="avatar"
                                      className="speaker-mini-photo"
                                    />
                                    <div>
                                      <strong>{speaker.name}</strong>
                                      {speaker.organization && <small>{speaker.organization}</small>}
                                    </div>
                                  </div>
                                ))}
                              </div>

                              <div className="conf-card-actions">
                                <button
                                  type="button"
                                  className={`save-session-button ${isSaved ? 'is-saved' : ''}`}
                                  aria-pressed={isSaved}
                                  aria-label={`${isSaved ? 'Quitar' : 'Añadir'} ${conference.title} ${isSaved ? 'de' : 'a'} nuestro recorrido`}
                                  onClick={() => toggleSavedSession(conference.id)}
                                >
                                  {isSaved ? '✓ En nuestro recorrido' : '+ Nuestro recorrido'}
                                </button>
                                <button
                                  type="button"
                                  className="btn-link"
                                  onClick={() => onSelectConference(conference)}
                                >
                                  Ver detalles →
                                </button>
                              </div>

                              <div className="conf-room">
                                <MapPinIcon size={14} />
                                <span>{conference.room}</span>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
