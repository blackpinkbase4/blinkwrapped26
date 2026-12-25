import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Volume2, ChevronLeft, ChevronRight } from 'lucide-react';
import { audioManager } from '../music/audioManager';

export function SlideTop5Artists({ wrapped, isVisible }) {
  return (
    <section
      className={`story-slide slide-07 ${isVisible ? 'is-visible' : ''}`}
      data-slide="5"
    >
      <div className="sw-geometric-bg" aria-hidden="true">
        <div className="sw-stripe-bar" style={{ left: '10%', top: '-20%' }} />
        <div className="sw-stripe-bar" style={{ right: '14%', top: '-10%', animationDelay: '-3s' }} />
      </div>

      <div className="slide-inner">
        <div className="mono-label reveal-item d1">YOUR TOP 5 ARTISTS</div>
        <h2
          className="mega-headline reveal-item d1"
          style={{ fontSize: 'clamp(1.85rem, 6vw, 3.1rem)' }}
        >
          WHO RAN YOUR 2026
        </h2>

        <div className="albums-grid">
          {wrapped.top5Artists.map((artist, idx) => {
            const isHero = idx === 0;
            return (
              <div
                key={artist.name}
                className={`album-card reveal-item ${isHero ? 'is-hero-album' : ''}`}
                style={{
                  transitionDelay: isVisible ? `${0.42 + idx * 0.42}s` : '0s',
                }}
              >
                <img src={artist.artworkUrl} alt={artist.name} />
                <div className="album-card-body">
                  <div className="mono-label" style={{ fontSize: '0.78rem' }}>
                    #{artist.rank}
                  </div>
                  <div style={{ fontWeight: 800, fontSize: isHero ? '1.25rem' : '0.98rem', marginTop: '0.15rem' }}>
                    {artist.name}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                    {artist.tagline}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function SlideSpaceshipTicket({ wrapped, isVisible }) {
  const { destination, ticketLeftTrack, ticketRightTrack } = wrapped;
  const [audioState, setAudioState] = useState(audioManager.getState());
  const [activeDeck, setActiveDeck] = useState('left');
  const scrollerRef = useRef(null);

  const warpStars = useMemo(() => {
    return Array.from({ length: 22 }, (_, i) => ({
      id: i,
      top: `${(i * 17 + 5) % 94}%`,
      delay: `${-((i * 0.43) % 2.4).toFixed(2)}s`,
      duration: `${(0.9 + (i % 5) * 0.25).toFixed(2)}s`,
      width: `${35 + (i % 4) * 28}px`,
      isPink: i % 2 === 0,
    }));
  }, []);

  useEffect(() => {
    return audioManager.subscribe(setAudioState);
  }, []);

  const selectDeck = (deck) => {
    setActiveDeck(deck);
    const track = deck === 'left' ? ticketLeftTrack : ticketRightTrack;
    audioManager.playTrack(track, { forceRestart: true });

    if (scrollerRef.current) {
      const targetX = deck === 'left' ? 0 : scrollerRef.current.scrollWidth;
      scrollerRef.current.scrollTo({ left: targetX, behavior: 'smooth' });
    }
  };

  const handleHorizontalScroll = () => {
    const el = scrollerRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    const mid = (el.scrollWidth - el.clientWidth) / 2;
    const nextDeck = el.scrollLeft > mid ? 'right' : 'left';
    if (nextDeck !== activeDeck) {
      setActiveDeck(nextDeck);
      const track = nextDeck === 'left' ? ticketLeftTrack : ticketRightTrack;
      audioManager.playTrack(track, { forceRestart: true });
    }
  };

  const leftActive = audioState.currentTrack?.id === ticketLeftTrack.id && audioState.isPlaying;
  const rightActive = audioState.currentTrack?.id === ticketRightTrack.id && audioState.isPlaying;

  return (
    <section
      className={`story-slide slide-spaceship ${isVisible ? 'is-visible' : ''}`}
      data-slide="9"
    >
      <div className="warp-field" aria-hidden="true">
        {warpStars.map((s) => (
          <span
            key={s.id}
            className={`warp-streak ${s.isPink ? 'pink' : ''}`}
            style={{
              top: s.top,
              width: s.width,
              animationDelay: s.delay,
              animationDuration: s.duration,
            }}
          />
        ))}
      </div>

      <div className="slide-inner">
        <div className="mono-label reveal-item d1">ONE-WAY TICKET</div>

        <div className="spaceship-stage reveal-item d2" aria-hidden="true">
          <div className="spaceship-thruster" />
          <svg
            className="neon-spaceship-svg"
            viewBox="0 0 120 72"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M22 36 L44 18 L92 28 L112 36 L92 44 L44 54 Z"
              fill="rgba(255, 46, 147, 0.2)"
              stroke="#ff2e93"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M44 18 L30 6 L56 22 M44 54 L30 66 L56 50"
              stroke="#ff7ec2"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <ellipse cx="74" cy="36" rx="12" ry="6" fill="#38bdf8" fillOpacity="0.85" stroke="#ffffff" strokeWidth="1.5" />
          </svg>
        </div>

        <h2
          className="mega-headline pink-glow-text reveal-item d2"
          style={{ fontSize: 'clamp(1.6rem, 5.2vw, 2.7rem)' }}
        >
          WE BOOKED YOU A ONE-WAY TICKET TO {destination.city}
        </h2>

        <div className="boarding-pass reveal-item d3">
          <div className="boarding-pass-top">
            <div>
              <div className="mono-label" style={{ fontSize: '0.72rem' }}>PASSENGER</div>
              <div style={{ fontWeight: 800, fontSize: '1rem' }}>@{wrapped.username}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="mono-label" style={{ fontSize: '0.72rem' }}>FLIGHT / GATE</div>
              <div style={{ fontWeight: 800, fontSize: '1rem', color: '#ff66b8' }}>
                {destination.code} · {destination.gate}
              </div>
            </div>
          </div>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
            {destination.desc}
          </p>
        </div>

        <div className="deck-switch-header reveal-item d4">
          <button
            type="button"
            className={`deck-nav-btn ${activeDeck === 'left' ? 'is-active' : ''}`}
            onClick={() => selectDeck('left')}
            aria-label="Play Left Deck"
          >
            <ChevronLeft size={16} />
            <span>LEFT</span>
          </button>
          <span className="mono-label" style={{ fontSize: '0.76rem' }}>
            SWIPE LEFT / RIGHT
          </span>
          <button
            type="button"
            className={`deck-nav-btn ${activeDeck === 'right' ? 'is-active' : ''}`}
            onClick={() => selectDeck('right')}
            aria-label="Play Right Deck"
          >
            <span>RIGHT</span>
            <ChevronRight size={16} />
          </button>
        </div>

        <div
          ref={scrollerRef}
          className="dual-player-scroller reveal-item d4"
          onScroll={handleHorizontalScroll}
        >
          <button
            type="button"
            className={`dual-player-card ${leftActive ? 'is-playing-card' : ''}`}
            onClick={() => selectDeck('left')}
          >
            <img src={ticketLeftTrack.artworkUrl} alt={ticketLeftTrack.title} />
            <div style={{ minWidth: 0, flex: 1 }}>
              <div className="mono-label" style={{ fontSize: '0.68rem' }}>← LEFT DECK</div>
              <div style={{ fontWeight: 800, fontSize: '0.94rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {ticketLeftTrack.title}
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                {ticketLeftTrack.artist}
              </div>
            </div>
            {leftActive ? <Volume2 size={18} color="#ff2e93" /> : <Play size={16} />}
          </button>

          <button
            type="button"
            className={`dual-player-card ${rightActive ? 'is-playing-card' : ''}`}
            onClick={() => selectDeck('right')}
          >
            <img src={ticketRightTrack.artworkUrl} alt={ticketRightTrack.title} />
            <div style={{ minWidth: 0, flex: 1 }}>
              <div className="mono-label" style={{ fontSize: '0.68rem' }}>RIGHT DECK →</div>
              <div style={{ fontWeight: 800, fontSize: '0.94rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {ticketRightTrack.title}
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                {ticketRightTrack.artist}
              </div>
            </div>
            {rightActive ? <Volume2 size={18} color="#ff2e93" /> : <Play size={16} />}
          </button>
        </div>
      </div>
    </section>
  );
}

export function SlideThrowback({ wrapped, isVisible }) {
  const { throwbackYear, throwbackSong } = wrapped;
  return (
    <section
      className={`story-slide slide-throwback ${isVisible ? 'is-visible' : ''}`}
      data-slide="10"
    >
      <div className="slide-inner">
        <div className="mono-label reveal-item d1">
          YOUR {throwbackYear} THROWBACK ANTHEM
        </div>

        <div className="vinyl-art-frame reveal-item d2" style={{ width: 'min(240px, 64vw)' }}>
          <img src={throwbackSong.artworkUrl} alt={throwbackSong.title} />
        </div>

        <div className="reveal-item d3">
          <h2 className="mega-headline pink-glow-text" style={{ fontSize: 'clamp(1.9rem, 6.2vw, 3.2rem)' }}>
            {throwbackSong.title}
          </h2>
          <p style={{ color: '#ffb3db', fontWeight: 600, marginTop: '0.3rem' }}>
            {throwbackSong.artist} · {throwbackSong.album}
          </p>
        </div>

        <p
          className="reveal-item d4"
          style={{ maxWidth: '460px', color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.55 }}
        >
          Even in 2026, your {throwbackYear} self refused to let this track leave your rotation.
        </p>
      </div>
    </section>
  );
}

export function SlidePhotocardPull({ wrapped, isVisible }) {
  const { photocard } = wrapped;
  const [pulled, setPulled] = useState(false);

  return (
    <section
      className={`story-slide slide-photocard ${isVisible ? 'is-visible' : ''}`}
      data-slide="11"
    >
      <div className="slide-inner">
        <div className="mono-label reveal-item d1">MYSTERY PHOTOCARD PULL</div>
        <h2
          className="mega-headline reveal-item d1"
          style={{ fontSize: 'clamp(1.75rem, 5.8vw, 2.9rem)' }}
        >
          {pulled ? `YOU PULLED ${photocard.member}!` : 'RIP OPEN YOUR FOIL PACK'}
        </h2>

        <div
          className="photocard-stage reveal-item d2"
          role="button"
          tabIndex={0}
          onClick={() => setPulled((p) => !p)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setPulled((p) => !p);
            }
          }}
        >
          <div className={`photocard-3d ${pulled ? 'is-pulled' : ''}`}>
            <div className="photocard-face foil-pack-front">
              <div className="foil-shimmer" />
              <div className="mono-label" style={{ color: '#ffffff', fontSize: '0.78rem' }}>
                BLINK WRAPPED 2026
              </div>
              <div
                className="display-font"
                style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ff7ec2' }}
              >
                MYSTERY FOIL PACK
              </div>
              <div className="packet-tap-hint" style={{ fontSize: '0.78rem', padding: '0.45rem 1rem' }}>
                TAP TO RIP OPEN
              </div>
            </div>

            <div className="photocard-face photocard-back">
              <img src={photocard.artworkUrl} alt={photocard.member} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SlideSoundAura({ wrapped, isVisible }) {
  const { aura } = wrapped;
  return (
    <section
      className={`story-slide slide-aura ${isVisible ? 'is-visible' : ''}`}
      data-slide="13"
    >
      <div className="slide-inner">
        <div className="mono-label reveal-item d1">YOUR 2026 SOUND AURA</div>

        <div className="aura-orb-wrap reveal-item d2">
          <div
            className="aura-orb"
            style={{
              background: `radial-gradient(circle at 35% 35%, ${aura.colors[0]}, ${aura.colors[1]} 68%, transparent 100%)`,
              boxShadow: `0 0 85px ${aura.colors[0]}66`,
            }}
          />
        </div>

        <h2
          className="mega-headline pink-glow-text reveal-item d3"
          style={{ fontSize: 'clamp(1.9rem, 6.2vw, 3.2rem)' }}
        >
          {aura.name}
        </h2>

        <div className="aura-mood-pills reveal-item d4">
          {aura.moods.map((m) => (
            <span key={m} className="aura-mood-pill">
              {m}
            </span>
          ))}
        </div>

        <p
          className="reveal-item d5"
          style={{ maxWidth: '460px', color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.55 }}
        >
          {aura.desc}
        </p>
      </div>
    </section>
  );
}

export function SlideBlinkAge({ wrapped, isVisible }) {
  const { blinkAge } = wrapped;
  return (
    <section
      className={`story-slide slide-blink-age ${isVisible ? 'is-visible' : ''}`}
      data-slide="14"
    >
      <div className="slide-inner">
        <div className="mono-label reveal-item d1">YOUR BLINK ERA AGE</div>

        <div className="mega-age-year reveal-item d2">
          {blinkAge.year}
        </div>

        <h2
          className="mega-headline pink-glow-text reveal-item d3"
          style={{ fontSize: 'clamp(1.85rem, 6vw, 3rem)' }}
        >
          {blinkAge.title}
        </h2>

        <p
          className="reveal-item d4"
          style={{ maxWidth: '450px', color: 'var(--text-muted)', fontSize: '1.02rem', lineHeight: 1.6 }}
        >
          {blinkAge.desc}
        </p>
      </div>
    </section>
  );
}
