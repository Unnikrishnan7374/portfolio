import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Resume from '../components/Resume';
import Portfolio from '../components/Portfolio';
import Services from '../components/Services';
import Contact from '../components/Contact';

export default function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const timer = setTimeout(() => {
      const section = document.getElementById(id);
      if (section) {
        const scrollMarginTop = parseInt(getComputedStyle(section).scrollMarginTop, 10) || 0;
        window.scrollTo({
          top: section.offsetTop - scrollMarginTop,
          behavior: 'smooth',
        });
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Resume />
      <Portfolio />
      <Services />
      <Contact />
    </>
  );
}
