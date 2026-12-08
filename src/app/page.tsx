import Navbar from '@/components/Navbar';
import CinematicHero from '@/components/streaming/CinematicHero';
import ContinueBuilding from '@/components/streaming/ContinueBuilding';
import StreamingRowsShowcase from '@/components/streaming/StreamingRowsShowcase';
import StreamingCatalogFilter from '@/components/streaming/StreamingCatalogFilter';
import BecauseYouViewed from '@/components/streaming/BecauseYouViewed';
import DeveloperJourney from '@/components/streaming/DeveloperJourney';
import About from '@/components/About';
import Capabilities from '@/components/Capabilities';
import Experience from '@/components/Experience';
import StudioMusic from '@/components/StudioMusic';
import ClientServices from '@/components/ClientServices';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import StreamingDetailModal from '@/components/streaming/StreamingDetailModal';
import EasterEggModal from '@/components/streaming/EasterEggModal';
import NoctraSecretArcade from '@/components/arcade/NoctraSecretArcade';
import StreamingToast from '@/components/streaming/StreamingToast';
import KeyboardNavManager from '@/components/streaming/KeyboardNavManager';

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#141414] text-[#ffffff] antialiased selection:bg-[#E50914] selection:text-white">
      <KeyboardNavManager />
      <Navbar />

      <main className="relative z-10 overflow-hidden bg-[#141414]">
        <CinematicHero />
        <About />
        <Experience />
        <Capabilities />
        <StreamingRowsShowcase />
        <StreamingCatalogFilter />
        <BecauseYouViewed />
        <DeveloperJourney />
        <StudioMusic />
        <ClientServices />
        <ContactSection />
      </main>

      <Footer />
      <StreamingDetailModal />
      <EasterEggModal />
      <NoctraSecretArcade />
      <StreamingToast />
    </div>
  );
}
