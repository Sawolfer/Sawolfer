import { HoloCard } from './HoloCard';
import {
  contacts,
  courses,
  education,
  hackathons,
  jobs,
  skillGroups,
} from '../data/content';

export function About() {
  return (
    <section className="section" id="about">
      <div className="container about__grid">
        <div className="about__text" data-reveal>
          <p className="eyebrow">About</p>
          <h2 className="h2">
            A year of shipping,
            <br />
            not just building.
          </h2>

          <p style={{ marginTop: 24 }}>
            I started at <strong>SberBusiness</strong> as an intern on the design
            system — the framework of UI components that every module of the app
            imports. Two of us on iOS: me and the team lead.
          </p>
          <p>
            Then I moved to a contractor team and got a module nobody else would
            take: <strong>17 screens</strong> of seller analytics — charts,
            audience portraits, ABC analysis — owned end to end, alone.
          </p>
          <p>
            Now I’m back at the bank as the <strong>only iOS developer</strong>{' '}
            on the notifications team, setting up the mobile process from
            scratch.
          </p>
        </div>

        <div data-reveal style={{ transitionDelay: '120ms' }}>
          <HoloCard />
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="section__head" data-reveal>
          <p className="eyebrow">Experience</p>
          <h2 className="h2">One product, three roles</h2>
        </div>

        <div className="exp">
          {jobs.map((job) => (
            <div
              className="exp__row"
              key={`${job.company}-${job.dates}`}
              data-reveal
            >
              <div>
                <div className="exp__company">
                  <span
                    className={`exp__dot${job.current ? ' exp__dot--live' : ''}`}
                  />
                  {job.company}
                </div>
                <div className="exp__role">{job.role}</div>
                <div className="exp__role">{job.context}</div>
                <div className="exp__dates">{job.dates}</div>
              </div>

              <div>
                <ul className="exp__points">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="exp__stack">
                  <b>Stack:</b> {job.stack}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section__head" data-reveal>
          <p className="eyebrow">Toolkit</p>
          <h2 className="h2">What I work with</h2>
        </div>

        <div className="skills" data-reveal>
          {skillGroups.map((group) => (
            <div className="skill" key={group.title}>
              <div className="skill__title">{group.title}</div>
              <div className="skill__items">
                {group.items.map((item) => (
                  <span className="chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function More() {
  return (
    <section className="section" id="more">
      <div className="container">
        <div className="section__head" data-reveal>
          <p className="eyebrow">Beyond the app</p>
          <h2 className="h2">Education &amp; the rest</h2>
        </div>

        <div className="more__grid">
          <div className="more-card" data-reveal>
            <h3>Education</h3>
            <div className="more-list">
              {education.map((item) => (
                <div className="more-item" key={item.title}>
                  <b>{item.title}</b>
                  <span>{item.meta}</span>
                  {item.note ? <span>{item.note}</span> : null}
                </div>
              ))}
            </div>
          </div>

          <div className="more-card" data-reveal style={{ transitionDelay: '80ms' }}>
            <h3>Courses</h3>
            <div className="more-list">
              {courses.map((item) => (
                <div className="more-item" key={item.title}>
                  <b>{item.title}</b>
                  <span>{item.year}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="more-card" data-reveal style={{ transitionDelay: '160ms' }}>
            <h3>Hackathons</h3>
            <div className="more-list">
              {hackathons.map((item) => (
                <div className="more-item" key={item.title}>
                  <b>{item.title}</b>
                  <span>
                    {item.year}
                    {item.result ? (
                      <>
                        {' · '}
                        <span className="prize">{item.result}</span>
                      </>
                    ) : null}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact__glow" aria-hidden="true" />
      <div className="container">
        <p className="eyebrow" style={{ justifyContent: 'center' }}>
          Contact
        </p>
        <h2 className="contact__title">
          Let’s build something <em>worth using.</em>
        </h2>
        <p className="contact__sub">
          Open to iOS roles and interesting side projects. The fastest way to
          reach me is Telegram — I usually answer within a day.
        </p>

        <div className="contact__actions">
          <a className="btn btn--primary" href={`mailto:${contacts.email}`}>
            {contacts.email}
          </a>
          <a
            className="btn btn--ghost"
            href={contacts.telegram}
            target="_blank"
            rel="noreferrer"
          >
            Telegram
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>© 2026 Savva Ponomarev</span>
        <div className="footer__links">
          <a href={contacts.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={contacts.telegram} target="_blank" rel="noreferrer">
            Telegram
          </a>
          <a href={`mailto:${contacts.email}`}>Email</a>
        </div>
      </div>
    </footer>
  );
}
