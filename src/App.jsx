import React, { useState, useEffect } from 'react';
import Intro from './components/Intro.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import OSrodowisku from './components/Osrodowisku.jsx';
import Fundamenty from './components/Fundamenty.jsx';
import Dokumenty from './components/Dokumenty.jsx';
import Kontakt from './components/Kontakt.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIntroDone(true), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#011e31] text-white font-sans antialiased selection:bg-[#610208] selection:text-white overflow-x-hidden">
      <Intro done={introDone} />
      <Navbar />
      <main>
        <Hero visible={introDone} />
        <OSrodowisku />
        <Fundamenty />
        <Dokumenty />
        <Kontakt />
      </main>
      <Footer />
    </div>
  );
}