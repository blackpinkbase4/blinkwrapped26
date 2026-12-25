import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, Disc3 } from 'lucide-react';
import { ALL_TRACKS } from '../data/discography';

export function Slide01Intro({ wrapped, pfpDataUrl, isVisible }) {
  return (
    <section
      className={`story-slide slide-01 ${isVisible ? 'is-visible' : ''}`}
      data-slide="1"
    >
      <div className="slide-inner">
        <div className="mono-label reveal-item d1">
          <Disc3 size={16} style={{ verticalAlign: '-2px', marginRight: '8px' }} />
          WELCOME TO BLINK WRAPPED 2026
        </div>

        <div className="intro-pfp-wrap reveal-item d2">
          <img src={pfpDataUrl} alt={`@${wrapped.username}`} />
        </div>

        <div className="reveal-item d3">
          <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffb3db', marginBottom: '0.5rem' }}>
            Welcome, @{wrapped.username}
          </div>
          <h2 className="mega-headline pink-glow-text">
            {wrapped.captions.introHeadline}
          </h2>
        </div>

        <p
          className="reveal-item d4"
          style={{ maxWidth: '460px', color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.55 }}
        >
          {wrapped.captions.introSubcopy}
        </p>

        <div className="scroll-cue reveal-item d5">
          <span>Scroll to begin</span>
          <ChevronDown size={18} />
        </div>
      </div>
    </section>
  );
}

export function Slide02Era({ wrapped, isVisible }) {
  const { era } = wrapped;
  return (
    <section
      className={`story-slide slide-02 ${isVisible ? 'is-visible' : ''}`}
      data-slide="2"
    >
      <div className="slide-inner">
        <div className="mono-label reveal-item d1">YOUR BLACKPINK ERA</div>

        <div className="era-split">
          <div className="vinyl-art-frame reveal-item d2">
            <img src={era.artworkUrl} alt={era.title} />
          </div>

          <div className="era-copy" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h2
              className="mega-headline pink-glow-text reveal-item d3"
              style={{ fontSize: 'clamp(2.1rem, 6.5vw, 3.6rem)' }}
            >
              {era.title}
            </h2>
            <p
              className="reveal-item d4"
              style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.6 }}
            >
              {era.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Slide03TopSong({ wrapped, isVisible, slideNum = 3 }) {
  const song = wrapped.topBlackpinkSong;
  const [countdown, setCountdown] = useState(3);
  const [textStage, setTextStage] = useState(0);

  const wallCovers = useMemo(() => {
    const seen = new Set();
    const list = [];
    for (const t of ALL_TRACKS) {
      if (!seen.has(t.artworkUrl)) {
        seen.add(t.artworkUrl);
        list.push(t.artworkUrl);
      }
      if (list.length >= 20) break;
    }
    return list;
  }, []);

  const glitterParticles = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => {
      const angle = (i / 18) * Math.PI * 2;
      const dist = 115 + (i % 3) * 42;
      return {
        id: i,
        gx: `${Math.round(Math.cos(angle) * dist)}px`,
        gy: `${Math.round(Math.sin(angle) * dist)}px`,
        delay: `${(i % 4) * 0.06}s`,
      };
    });
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    setCountdown(3);
    setTextStage(0);
    const t1 = setTimeout(() => setCountdown(2), 1000);
    const t2 = setTimeout(() => setCountdown(1), 2000);
    const t3 = setTimeout(() => setCountdown(0), 3000);
    const s1 = setTimeout(() => setTextStage(1), 3950);
    const s2 = setTimeout(() => setTextStage(2), 4650);
    const s3 = setTimeout(() => setTextStage(3), 5250);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(s1);
      clearTimeout(s2);
      clearTimeout(s3);
    };
  }, [isVisible]);

  return (
    <section
      className={`story-slide slide-03 ${isVisible ? 'is-visible' : ''}`}
      data-slide={slideNum}
    >
      <div className="cover-wall-bg" aria-hidden="true">
        {wallCovers.map((url, idx) => (
          <img key={`${url}-${idx}`} src={url} alt="" loading="lazy" />
        ))}
      </div>

      <div className="slide-inner">
        <div className="mono-label reveal-item d1">YOUR #1 BLACKPINK SONG</div>

        {countdown > 0 ? (
          <div key={countdown} className="countdown-overlay" style={{ padding: '3.2rem 0' }}>
            {countdown}
          </div>
        ) : (
          <>
            <div className="top-song-spin-stage">
              {glitterParticles.map((g) => (
                <span
                  key={g.id}
                  className="glitter-dot"
                  style={{ '--gx': g.gx, '--gy': g.gy, animationDelay: g.delay }}
                  aria-hidden="true"
                />
              ))}
              <div className="top-song-spin-card">
                <img src={song.artworkUrl} alt={song.album} />
              </div>
            </div>

            <div className={`staged-fade ${textStage >= 1 ? 'is-shown' : ''}`} style={{ maxWidth: '100%', paddingInline: '0.5rem' }}>
              <h2 className="mega-headline pink-glow-text" style={{ fontSize: 'clamp(1.85rem, 6.5vw, 3.5rem)' }}>
                {song.title}
              </h2>
              <p style={{ color: 'var(--pink-soft)', fontWeight: 600, marginTop: '0.35rem' }}>
                {song.artist} · {song.album}
              </p>
            </div>

            <div className={`obsession-pill staged-fade ${textStage >= 2 ? 'is-shown' : ''}`}>
              <span>FICTIONAL OBSESSION INDEX:</span>
              <span style={{ color: '#ff66b8' }}>{wrapped.obsessionPercent}%</span>
            </div>

            <p
              className={`staged-fade ${textStage >= 3 ? 'is-shown' : ''}`}
              style={{ maxWidth: '440px', color: 'var(--text-muted)', fontSize: '0.98rem', lineHeight: 1.55, paddingInline: '0.5rem' }}
            >
              {wrapped.topSongDescription}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
