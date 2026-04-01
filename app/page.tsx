import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Companies } from './components/Companies';
import { Experience } from './components/Experience';
import { ClientProjects } from './components/ClientProjects';
import { Skills } from './components/Skills';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen">
      <Navigation />
      <Hero />
      <Companies />
      <Experience />
      <ClientProjects />
      <Skills />
      <Certifications />
      <Contact />
      <Footer />
    </main>
  );
}
