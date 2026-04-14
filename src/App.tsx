import { useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Bio from './components/Bio';
import Gallery from './components/Gallery';
import Events from './components/Events';
import Contact from './components/Contact';

function App() {
  useEffect(() => {
    document.title = 'Derek Dupree Art';
  }, []);

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <div id="hero">
          <Hero />
        </div>
        <div id="bio">
          <Bio />
        </div>
        <div id="gallery">
          <Gallery />
        </div>
        <div id="events">
          <Events />
        </div>
        <div id="contact">
          <Contact />
        </div>
      </main>
    </div>
  );
}

export default App;
