import { Nav } from '@/components/Nav';
import { Hero } from '@/components/Hero';
import { Bio } from '@/components/Bio';
import { Repertorio } from '@/components/Repertorio';
import { VideosSection } from '@/components/VideosSection';
import { EventsPlaceholder } from '@/components/EventsPlaceholder';
import { Booking } from '@/components/Booking';
import { Footer } from '@/components/Footer';
import { WhatsAppFab } from '@/components/WhatsAppFab';
import { ScrollProgress } from '@/components/ScrollProgress';
import { Marquee } from '@/components/Marquee';

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-ink text-bone">
      <ScrollProgress />
      <Nav />
      <main className="flex-1">
        <Hero />
        <Bio />
        <Marquee
          items={[
            'NORTEÑO DE VERDAD',
            'BAJO SEXTO · ACORDEÓN',
            'PARA LA RAZA',
            'TULTITLÁN · EDOMEX',
            'HUAPANGO · POPURRÍS',
            'EN VIVO',
          ]}
          variant="band"
        />
        <Repertorio />
        <VideosSection />
        <EventsPlaceholder />
        <Booking />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}

export default App;
