import React, { useState } from 'react';
import PiePagina from './componentes/estructura/PiePagina';
import Navegacion from './componentes/estructura/Navegacion';
import ModalConferencia from './componentes/comunes/ModalConferencia';
import Conferencias from './paginas/Conferencias';
import Galeria from './paginas/Galeria';
import Ponentes from './paginas/Ponentes';
import Resumen from './paginas/Resumen';
import SedeCampus from './paginas/SedeCampus';

export default function Aplicacion() {
  const [selectedConference, setSelectedConference] = useState(null);
  const [activeTab, setActiveTab] = useState('resumen');

  const navigateToTab = (tab) => {
    setActiveTab(tab);
    setSelectedConference(null);
    window.scrollTo(0, 0);
  };

  return (
    <div className="app-shell">
      <Navegacion activeTab={activeTab} onNavigate={navigateToTab} />

      <main id="page-panel">
        {activeTab === 'resumen' && <Resumen onNavigate={navigateToTab} />}
        {activeTab === 'conferencias' && (
          <Conferencias onSelectConference={setSelectedConference} />
        )}
        {activeTab === 'speakers' && <Ponentes onNavigate={navigateToTab} />}
        {activeTab === 'galeria' && <Galeria />}
        {activeTab === 'campus' && <SedeCampus />}
      </main>

      <PiePagina onNavigate={navigateToTab} />

      <ModalConferencia
        conference={selectedConference}
        onClose={() => setSelectedConference(null)}
      />
    </div>
  );
}
