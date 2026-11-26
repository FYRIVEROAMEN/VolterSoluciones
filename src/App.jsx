import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CoverageTrust from './components/CoverageTrust';
import ProjectsShowcase from './components/ProjectsShowcase';
import ServiceDetailPage from './components/ServiceDetailPage';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import { servicesData } from './data/volterData';
import QuoteSection from './components/QuoteSection';

export default function App() {
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname || '/');

  useEffect(() => {
    const onPopState = () => setCurrentPath(window.location.pathname || '/');
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = (nextPath) => {
    if (nextPath.startsWith('#')) {
      if (currentPath !== '/') {
        window.history.pushState({}, '', '/');
        setCurrentPath('/');
        setTimeout(() => {
          document.getElementById(nextPath.slice(1))?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        document.getElementById(nextPath.slice(1))?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    window.history.pushState({}, '', nextPath);
    setCurrentPath(nextPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeService = servicesData.find((s) => s.path === currentPath);

  return (
    <div className="volter-app">
      <Navbar onNavigate={handleNavigate} />
      <main>
        {activeService ? (
          <ServiceDetailPage service={activeService} onNavigate={handleNavigate} />
        ) : (
          <>
            <HeroSection
              onGoToQuote={() => handleNavigate('#contacto')}
              onGoToCoverage={() => handleNavigate('#alcance')}
              onSelectService={(path) => handleNavigate(path)}
            />
            <CoverageTrust onConsultZone={() => handleNavigate('#contacto')} />
            <ProjectsShowcase />
            <QuoteSection />
          </>
        )}
      </main>
      <Footer onNavigate={handleNavigate} />
      <FloatingWhatsApp />
    </div>
  );
}