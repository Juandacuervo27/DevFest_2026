import React, { useState } from 'react';
import Footer from './components/layout/Footer';
import Navbar from './components/layout/Navbar';
import CampusSection from './components/sections/CampusSection';
import ConferenceModal from './components/sections/ConferenceModal';
import ConferencesSection from './components/sections/ConferencesSection';
import GallerySection from './components/sections/GallerySection';
import HeroSection from './components/sections/HeroSection';
import SpeakersSection from './components/sections/SpeakersSection';

export default function App() {
  const [selectedConference, setSelectedConference] = useState(null);

  return (
    <div className="app-shell">
      <Navbar />

      <main>
        <HeroSection />
        <ConferencesSection onSelectConference={setSelectedConference} />
        <SpeakersSection />
        <GallerySection />
        <CampusSection />
      </main>

      <Footer />

      <ConferenceModal
        conference={selectedConference}
        onClose={() => setSelectedConference(null)}
      />
    </div>
  );
}
