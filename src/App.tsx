import { useEffect } from 'react';
import {
  Navbar,
  Hero,
  About,
  Skills,
  Experience,
  Projects,
  Contact,
  Footer,
} from './components';
import './App.css';

function App() {
  useEffect(() => {
    // Ensure dark mode is permanently enabled
    document.documentElement.classList.add('dark');
    try {
      localStorage.removeItem('darkMode');
    } catch {
      // ignore
    }
  }, []);

  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;
