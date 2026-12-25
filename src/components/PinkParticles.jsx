import React, { useMemo } from 'react';

export function PinkParticles() {
  const dots = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => {
      const size = 4 + ((i * 7) % 10);
      const left = ((i * 19 + 7) % 96) + '%';
      const duration = 11 + ((i * 5) % 14);
      const delay = -((i * 3.7) % 15);
      return { id: i, size, left, duration, delay };
    });
  }, []);

  return (
    <div className="ambient-layer" aria-hidden="true">
      <div className="light-streak" style={{ top: '14%' }} />
      <div className="light-streak s2" />
      <div className="light-streak s3" />
      {dots.map((d) => (
        <span
          key={d.id}
          className="particle-dot"
          style={{
            width: `${d.size}px`,
            height: `${d.size}px`,
            left: d.left,
            animationDuration: `${d.duration}s`,
            animationDelay: `${d.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
