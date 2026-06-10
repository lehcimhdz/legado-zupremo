import { Hero } from '@/components/Hero';
import { Bio } from '@/components/Bio';
import { VideosSection } from '@/components/VideosSection';
import { EventsPlaceholder } from '@/components/EventsPlaceholder';
import { Booking } from '@/components/Booking';

function App() {
  return (
    <main className="min-h-screen bg-ink text-bone">
      <Hero />
      <Bio />
      <VideosSection />
      <EventsPlaceholder />
      <Booking />
    </main>
  );
}

export default App;
