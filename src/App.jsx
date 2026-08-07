
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import WorkProcess from './components/WorkProcess';
import Quote from './components/Quote';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-[#0B0B0C] text-white font-sans">
      <Header />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <WorkProcess />
        <Quote />
      </main>
      <Footer />
    </div>
  );
}

export default App;