import { Nav } from '@/components/Nav';
import { Hero } from '@/components/Hero';
import { Bio } from '@/components/Bio';
import { Repertorio } from '@/components/Repertorio';
import { VideosSection } from '@/components/VideosSection';
import { EventsPlaceholder } from '@/components/EventsPlaceholder';
import { Booking } from '@/components/Booking';
import { Footer } from '@/components/Footer';
import { WhatsAppFab } from '@/components/WhatsAppFab';

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-ink text-bone">
      <Nav />
      <main className="flex-1">
        <Hero />
        <Bio />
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
