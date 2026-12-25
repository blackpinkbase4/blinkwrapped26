import React, { useEffect, useState } from 'react';
import { Crown, ShieldCheck } from 'lucide-react';

export function Slide08BiasReveal({ wrapped, isVisible }) {
  const { bias } = wrapped;
  return (
    <section
      className={`story-slide slide-08 ${isVisible ? 'is-visible' : ''}`}
      data-slide="12"
      style={{ background: bias.gradient }}
    >
      <div className="slide-inner">
        <div className="mono-label reveal-item d1">YOUR BIAS REVEAL</div>

        <div
          className="member-spotlight-ring reveal-item d2"
          style={{
            boxShadow: `0 0 80px ${bias.glow}`,
          }}
        >
          <img src={bias.artworkUrl} alt={bias.displayName} />
        </div>

        <h2
          className="mega-headline pink-glow-text reveal-item d3"
          style={{ fontSize: 'clamp(2.6rem, 9vw, 4.6rem)' }}
        >
          {bias.displayName}
        </h2>

        <p
          className="reveal-item d4"
          style={{ maxWidth: '500px', color: '#fff', fontSize: '1.1rem', fontWeight: 600, lineHeight: 1.55 }}
        >
          {bias.biasLine}
        </p>

        <div className="obsession-pill reveal-item d5">
          <span>DANGEROUS BIAS WRECKER:</span>
          <span style={{ color: '#ff66b8' }}>{bias.biasWrecker}</span>
        </div>
      </div>
    </section>
  );
}

export function Slide09LoyaltyScore({ wrapped, isVisible }) {
  const [displayScore, setDisplayScore] = useState(0);
  const target = wrapped.loyaltyScore;
  const radius = 92;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = isVisible
    ? circumference - (target / 100) * circumference
    : circumference;

  useEffect(() => {
    if (!isVisible) return;
    let frame;
    const duration = 2000;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayScore(Math.round(eased * target));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isVisible, target]);

  return (
    <section
      className={`story-slide slide-09 ${isVisible ? 'is-visible' : ''}`}
      data-slide="15"
    >
      <div className="slide-inner">
        <div className="mono-label reveal-item d1">OT4 LOYALTY SCORE</div>

        <div className="loyalty-meter-wrap reveal-item d2">
          <svg className="loyalty-svg" viewBox="0 0 220 220">
            <circle
              cx="110"
              cy="110"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="12"
            />
            <circle
              cx="110"
              cy="110"
              r={radius}
              fill="none"
              stroke="#ff2e93"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.22, 1, 0.36, 1)' }}
            />
          </svg>
          <div className="loyalty-score-text">
            <span className="loyalty-number pink-glow-text">{displayScore}%</span>
            <span className="mono-label" style={{ fontSize: '0.62rem', marginTop: '0.2rem' }}>
              OT4 LOYALTY
            </span>
          </div>
        </div>

        <div className="reveal-item d3" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#ffb3db', fontWeight: 700 }}>
          <ShieldCheck size={18} color="#ff2e93" />
          <span>{wrapped.loyaltyCategory}</span>
        </div>

        <p
          className="reveal-item d4"
          style={{ maxWidth: '460px', color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.55 }}
        >
          {wrapped.loyaltyDescription}
        </p>

        <span className="reveal-item d5" style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>
          Fictional entertainment score · For BLINK bragging rights only
        </span>
      </div>
    </section>
  );
}

export function Slide10Personality({ wrapped, isVisible }) {
  const { personality } = wrapped;
  return (
    <section
      className={`story-slide slide-10 ${isVisible ? 'is-visible' : ''}`}
      data-slide="16"
    >
      <div className="slide-inner">
        <div className="mono-label reveal-item d1">YOUR BLINK PERSONALITY</div>

        <div className="personality-emblem reveal-item d2">
          <div className="landing-badge" style={{ marginBottom: '1rem' }}>
            <Crown size={13} />
            <span>{personality.badge}</span>
          </div>

          <h2
            className="mega-headline pink-glow-text"
            style={{ fontSize: 'clamp(2rem, 6.5vw, 3.3rem)', marginBottom: '0.9rem' }}
          >
            {personality.name}
          </h2>

          <p style={{ color: 'var(--text-muted)', fontSize: '1.04rem', lineHeight: 1.6 }}>
            {personality.description}
          </p>
        </div>
      </div>
    </section>
  );
}
