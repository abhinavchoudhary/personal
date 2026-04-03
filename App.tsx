import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Journey from './components/Journey';
import Curiosities from './components/Curiosities';
import Moments from './components/Moments';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Journey />
        <Curiosities />
        <Moments />
      </main>
      <Footer />
    </div>
  );
}
