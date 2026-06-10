import { Hero } from '@/components/Hero';
import { Bio } from '@/components/Bio';
import { VideosSection } from '@/components/VideosSection';

function App() {
  return (
    <main className="min-h-screen bg-ink text-bone">
      <Hero />
      <Bio />
      <VideosSection />
    </main>
  );
}

export default App;
