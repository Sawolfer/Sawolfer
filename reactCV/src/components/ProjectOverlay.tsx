import { useEffect, useRef } from 'react';
import type { Project } from '../data/content';

type Props = {
  project: Project | null;
  onClose: () => void;
};

export function ProjectOverlay({ project, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    closeRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = previous;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="panel">
        <button
          ref={closeRef}
          type="button"
          className="panel__close"
          onClick={onClose}
          aria-label="Close"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {project.cover ? (
          <div className="panel__hero">
            <img src={project.cover} alt="" />
          </div>
        ) : (
          <div
            className="panel__hero panel__hero--gradient"
            style={{ background: project.gradient }}
          >
            <span>{project.initial}</span>
          </div>
        )}

        <div className="panel__body">
          <div className="panel__year">{project.year}</div>
          <h2 className="panel__title">{project.title}</h2>
          <p className="panel__tagline">{project.tagline}</p>
          <p className="panel__summary">{project.summary}</p>

          <ul className="panel__points">
            {project.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>

          <div className="chips">
            {project.stack.map((item) => (
              <span className="chip" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
