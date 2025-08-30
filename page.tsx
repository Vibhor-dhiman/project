import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import About from './components/About';
import Process from './components/Process';
// You would also create and import a Footer component

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <About />
      <Process />
      {/* <Footer /> */}
    </main>
  );
}