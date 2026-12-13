import { useRef } from 'react';

export function HoloCard() {
  const inner = useRef<HTMLDivElement>(null);
  const rainbow = useRef<HTMLDivElement>(null);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;
    const el = inner.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
    const py = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1);

    el.style.transform = `rotateX(${(0.5 - py) * 14}deg) rotateY(${
      (px - 0.5) * 18
    }deg)`;
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);

    if (rainbow.current) {
      rainbow.current.style.backgroundPosition = `${px * 100}% ${py * 100}%`;
    }
  };

  const handleLeave = () => {
    const el = inner.current;
    if (!el) return;
    el.style.transform = '';
    el.style.setProperty('--mx', '50%');
    el.style.setProperty('--my', '50%');
  };

  return (
    <div className="holo">
      <div
        ref={inner}
        className="holo__inner"
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
      >
        <img className="holo__photo" src="/portrait.jpg" alt="Savva Ponomarev" />
        <div className="holo__rainbow" ref={rainbow} aria-hidden="true" />
        <div className="holo__shade" aria-hidden="true" />
        <div className="holo__glare" aria-hidden="true" />

        <div className="holo__content">
          <span className="holo__name">Savva Ponomarev</span>
          <span className="holo__role">iOS Developer · Innopolis University</span>
          <div className="holo__row">
            <span className="holo__chip">Swift</span>
            <span className="holo__chip">SwiftUI</span>
            <span className="holo__chip">1+ year</span>
          </div>
        </div>
      </div>
    </div>
  );
}
