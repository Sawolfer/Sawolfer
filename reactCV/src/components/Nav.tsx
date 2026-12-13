import { useEffect, useState } from 'react';

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
      <div className="nav__inner">
        <a className="nav__logo" href="#top" aria-label="Savva Ponomarev — home">
          <span className="nav__mark">SP</span>
          Savva Ponomarev
        </a>

        <nav className="nav__links" aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="btn btn--ghost nav__cta" href="mailto:savipon@yandex.ru">
          Get in touch
        </a>
      </div>
    </header>
  );
}
