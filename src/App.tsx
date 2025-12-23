import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import OurClients from './components/OurClients';
import Process from './components/Process';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <OurClients />     {/* ✅ Our Clients here */}
      <Process />
      <Portfolio />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
