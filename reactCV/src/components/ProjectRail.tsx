import { useCallback, useEffect, useRef, useState } from 'react';
import type { Project } from '../data/content';

type Props = {
  items: Project[];
  onOpen: (project: Project) => void;
};

export function ProjectRail({ items, onOpen }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const [progress, setProgress] = useState(0);
  const [current, setCurrent] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const p = max > 0 ? Math.min(Math.max(el.scrollLeft / max, 0), 1) : 0;

    setProgress(p);
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft > max - 8);
    setCurrent(Math.round(p * (items.length - 1)));
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => sync();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', sync);
    window.addEventListener('load', sync);
    sync();
    return () => {
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', sync);
      window.removeEventListener('load', sync);
    };
  }, [sync]);

  const step = () => {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>('.card');
    return (card?.offsetWidth ?? 420) + 20;
  };

  const scrollByDir = (dir: number) => {
    track.current?.scrollBy({ left: dir * step(), behavior: 'smooth' });
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    const el = track.current;
    if (!el) return;
    drag.current = {
      active: true,
      startX: event.clientX,
      startScroll: el.scrollLeft,
      moved: false,
    };
    el.classList.add('is-dragging');
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = track.current;
    if (!el || !drag.current.active) return;
    const dx = event.clientX - drag.current.startX;
    if (Math.abs(dx) > 5) drag.current.moved = true;
    el.scrollLeft = drag.current.startScroll - dx;
  };

  const endDrag = () => {
    drag.current.active = false;
    track.current?.classList.remove('is-dragging');
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollByDir(1);
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollByDir(-1);
    }
  };

  return (
    <div className="rail">
      <div className="rail__fade rail__fade--l" aria-hidden="true" />
      <div className="rail__fade rail__fade--r" aria-hidden="true" />

      <div
        ref={track}
        className="rail__track"
        role="list"
        tabIndex={0}
        aria-label="Selected projects"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onKeyDown={onKeyDown}
      >
        {items.map((project, index) => (
          <article
            key={project.id}
            className="card"
            role="listitem"
            data-reveal
            style={{ transitionDelay: `${index * 70}ms` }}
          >
            <button
              type="button"
              className="card__hit"
              onClick={() => {
                if (drag.current.moved) return;
                onOpen(project);
              }}
              aria-label={`Open ${project.title}`}
            >
              <span className="card__cover" aria-hidden="true">
                {project.cover ? (
                  <img src={project.cover} alt="" draggable={false} />
                ) : (
                  <span
                    style={{ background: project.gradient }}
                    className="card__fill"
                  >
                    <span className="card__initial">{project.initial}</span>
                  </span>
                )}
                <span className="card__shade" />
              </span>

              <span className="card__open" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M7 17L17 7M17 7H9M17 7V15"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>

              <span className="card__body">
                <span className="card__year">{project.year}</span>
                <span className="card__title">{project.title}</span>
                <span className="card__tagline">{project.tagline}</span>
              </span>
            </button>
          </article>
        ))}
      </div>

      <div className="rail__nav">
        <div className="glass">
          <button
            type="button"
            className="glass__arrow"
            onClick={() => scrollByDir(-1)}
            disabled={atStart}
            aria-label="Previous projects"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M15 18l-6-6 6-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="glass__mid">
            <div className="glass__progress" aria-hidden="true">
              <div className="glass__bar" style={{ ['--p' as string]: progress }} />
            </div>
            <div className="glass__count" aria-hidden="true">
              {String(current + 1).padStart(2, '0')}
              <span>/</span>
              {String(items.length).padStart(2, '0')}
            </div>
          </div>

          <button
            type="button"
            className="glass__arrow"
            onClick={() => scrollByDir(1)}
            disabled={atEnd}
            aria-label="Next projects"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
