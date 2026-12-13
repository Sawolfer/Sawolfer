import { stats } from '../data/content';

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden="true" />

      <div className="hero__inner">
        <p className="eyebrow">iOS developer · SberBusiness</p>

        <h1 className="hero__title">
          Interfaces that
          <br />
          <span className="grad">feel effortless.</span>
        </h1>

        <p className="hero__sub">
          I’m Savva. A year ago I joined the design-system team as an intern —
          today I’m the only iOS developer on the notifications team at
          Sberbank, shipping to a product used by businesses every day.
        </p>

        <div className="hero__actions">
          <a className="btn btn--primary" href="#work">
            See the work
          </a>
          <a className="btn btn--ghost" href="#contact">
            Get in touch
          </a>
        </div>

        <div className="hero__meta">
          {stats.map((s) => (
            <div key={s.label}>
              <b>{s.value}</b>
              {s.label}
            </div>
          ))}
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        Scroll
      </div>
    </section>
  );
}
