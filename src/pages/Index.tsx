import { Header } from '@/components/Header';
import { Timeline } from '@/components/Timeline';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <Timeline />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
