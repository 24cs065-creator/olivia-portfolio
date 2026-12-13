import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { FeaturedProject } from './components/FeaturedProject';
import { Certifications } from './components/Certifications';
import { Achievements } from './components/Achievements';
import { ResumeBanner } from './components/ResumeBanner';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { PdfModal } from './components/PdfModal';

export function App() {
  const [activeDoc, setActiveDoc] = useState(null);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <FeaturedProject />
        <Certifications onPreviewPdf={setActiveDoc} />
        <Achievements />
        <ResumeBanner onPreviewPdf={setActiveDoc} />
        <Contact />
      </main>
      <Footer />
      <PdfModal doc={activeDoc} onClose={() => setActiveDoc(null)} />
    </>
  );
}

export default App;
