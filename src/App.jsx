import About from './components/About.jsx';
import CareDashboardPreview from './components/CareDashboardPreview.jsx';
import CarePackages from './components/CarePackages.jsx';
import Contact from './components/Contact.jsx';
import Differentiators from './components/Differentiators.jsx';
import FAQ from './components/FAQ.jsx';
import FloatingContact from './components/FloatingContact.jsx';
import Footer from './components/Footer.jsx';
import Hero from './components/Hero.jsx';
import Journey from './components/Journey.jsx';
import Navbar from './components/Navbar.jsx';
import QuickContactStrip from './components/QuickContactStrip.jsx';
import Services from './components/Services.jsx';
import Testimonials from './components/Testimonials.jsx';

export default function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-warm-radial text-navy antialiased">
      <Navbar />
      <main>
        <Hero />
        <QuickContactStrip />
        <Services />
        <About />
        <Differentiators />
        <Journey />
        <CarePackages />
        <CareDashboardPreview />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
}
