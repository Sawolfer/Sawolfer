import { useEffect, useState } from 'react';

import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { ProjectRail } from './components/ProjectRail';
import { ProjectOverlay } from './components/ProjectOverlay';
import {
  About,
  Contact,
  Experience,
  Footer,
  More,
  Skills,
} from './components/Sections';
import { projects } from './data/content';
import type { Project } from './data/content';

function App() {
  const [active, setActive] = useState<Project | null>(null);

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]'),
    );

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Nav />

      <main>
        <Hero />

        <section className="section section--work" id="work">
          <div className="container">
            <div className="section__head" data-reveal>
              <p className="eyebrow">Selected work</p>
              <h2 className="h2">Things I’ve built</h2>
              <p className="section__sub">
                Scroll sideways or drag the cards. Click one to open the story
                behind it.
              </p>
            </div>
          </div>

          <ProjectRail items={projects} onOpen={setActive} />
        </section>

        <About />
        <Experience />
        <Skills />
        <More />
        <Contact />
      </main>

      <Footer />

      <ProjectOverlay project={active} onClose={() => setActive(null)} />
    </>
  );
}

export default App;
