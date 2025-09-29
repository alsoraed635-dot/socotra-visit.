import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Destinations from './components/Destinations';
import ExtraDestinations from './components/ExtraDestinations';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import Inclusions from './components/Inclusions';
import Activities from './components/Activities';
import Gallery from './components/Gallery';
import PromoVideo from './components/PromoVideo';
import Map from './components/Map';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsapp from './components/FloatingWhatsapp';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <div className="bg-background text-text-primary font-sans">
        <Navbar />
        <main>
          <Hero />
          <Destinations />
          <ExtraDestinations />
          <AboutUs />
          <Services />
          <WhyUs />
          <Inclusions />
          <Activities />
          <Gallery />
          <PromoVideo />
          <Map />
          <CTA />
          <Contact />
        </main>
        <Footer />
        <FloatingWhatsapp />
      </div>
    </LanguageProvider>
  );
};

export default App;
