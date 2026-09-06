import Navbar from './components/Navbar';
import Rail from './components/Rail';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Stack from './components/Stack';
import Journey from './components/Journey';
import Beyond from './components/Beyond';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-ground"
      >
        Skip to content
      </a>

      <Navbar />
      <Rail />

      <main>
        <Hero />
        <About />
        <Work />
        <Stack />
        <Journey />
        <Beyond />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
