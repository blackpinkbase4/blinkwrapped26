import React, { useEffect, useState } from 'react';
import { Play, Volume2, RotateCcw, ArrowRight } from 'lucide-react';
import { audioManager } from '../music/audioManager';

function Top5List({ tracks, isVisible, showArtist = false }) {
  const [audioState, setAudioState] = useState(audioManager.getState());

  useEffect(() => {
    return audioManager.subscribe(setAudioState);
  }, []);

  // Correct 1 to 5 order (#1 -> #2 -> #3 -> #4 -> #5)
  return (
    <div className="top5-stack">
      {tracks.map((track, idx) => {
        const rank = idx + 1;
        const isTop1 = rank === 1;
        const isActive = audioState.currentTrack?.id === track.id && audioState.isPlaying;
        const delayClass = `d${Math.min(6, idx + 2)}`;

        return (
          <button
            key={track.id}
            type="button"
            className={`rank-row rank-anim-${rank} ${isVisible ? 'is-row-visible' : ''} ${isTop1 ? 'is-top1' : ''} ${isActive ? 'is-active-track' : ''}`}
            style={{
              transitionDelay: isVisible ? `${0.35 + idx * 0.5}s` : '0s',
            }}
            onClick={() => audioManager.playTrack(track, { forceRestart: true })}
          >
            <span className="rank-num">#{rank}</span>
            <img className="rank-art" src={track.artworkUrl} alt={track.album} />
            <div className="rank-meta">
              <div className="rank-title">{track.title}</div>
              <div className="rank-sub">
                {showArtist ? `${track.artist} · ` : ''}
                {track.album}
              </div>
            </div>
            <span className="rank-play-btn" aria-hidden="true">
              {isActive ? <Volume2 size={15} color="#ff66b8" /> : <Play size={14} />}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function Slide04Top5Blackpink({ wrapped, isVisible }) {
  return (
    <section
      className={`story-slide slide-04 ${isVisible ? 'is-visible' : ''}`}
      data-slide="4"
    >
      <div className="slide-inner">
        <div className="mono-label reveal-item d1">YOUR TOP 5 BLACKPINK SONGS</div>
        <h2
          className="mega-headline reveal-item d1"
          style={{ fontSize: 'clamp(1.85rem, 6vw, 3rem)' }}
        >
          {wrapped.captions.top5GroupTitle}
        </h2>
        <p className="reveal-item d1" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Tap any track to hear its preview.
        </p>

        <Top5List tracks={wrapped.top5BlackpinkSongs} isVisible={isVisible} />
      </div>
    </section>
  );
}

export function Slide05SoloObsession({ wrapped, isVisible }) {
  const { bias, top5SoloSongs } = wrapped;
  const topSolo = top5SoloSongs[0];
  return (
    <section
      className={`story-slide slide-05 ${isVisible ? 'is-visible' : ''}`}
      data-slide="6"
      style={{ background: bias.gradient }}
    >
      <div className="slide-inner">
        <div className="mono-label reveal-item d1">YOUR SOLO ARTIST OBSESSION</div>

        <div className="era-split">
          <div className="vinyl-art-frame reveal-item d2">
            <img src={topSolo?.artworkUrl || bias.artworkUrl} alt={topSolo?.title || bias.displayName} />
          </div>

          <div className="era-copy" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <h2
              className="mega-headline pink-glow-text reveal-item d3"
              style={{ fontSize: 'clamp(2.2rem, 7vw, 3.8rem)' }}
            >
              {bias.displayName}
            </h2>
            <div className="obsession-pill reveal-item d4" style={{ alignSelf: 'flex-start' }}>
              <span>MOST PLAYED SOLO:</span>
              <span style={{ color: '#ff66b8' }}>{topSolo?.title}</span>
            </div>
            <p
              className="reveal-item d5"
              style={{ color: 'var(--text-muted)', fontSize: '1.02rem', lineHeight: 1.55 }}
            >
              {bias.obsessionLine} ({bias.soloReplays} fictional solo replays.)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Slide06Top5Solo({ wrapped, isVisible }) {
  return (
    <section
      className={`story-slide slide-06 ${isVisible ? 'is-visible' : ''}`}
      data-slide="7"
    >
      <div className="slide-inner">
        <div className="mono-label reveal-item d1">YOUR TOP 5 SOLO SONGS</div>
        <h2
          className="mega-headline reveal-item d1"
          style={{ fontSize: 'clamp(1.85rem, 6vw, 3rem)' }}
        >
          {wrapped.captions.top5SoloTitle}
        </h2>
        <p className="reveal-item d1" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Jennie, Jisoo, Rosé, and Lisa—tap any song to preview.
        </p>

        <Top5List tracks={wrapped.top5SoloSongs} isVisible={isVisible} showArtist />
      </div>
    </section>
  );
}

export function Slide07Top5Albums({ wrapped, isVisible }) {
  // Interactive packet: peel off #5 -> #4 -> #3 -> #2 to reveal #1!
  const [peeledCount, setPeeledCount] = useState(0);

  // Current top rank visible: 5 - peeledCount (from #5 down to #1)
  const currentRank = 5 - peeledCount;

  const playAlbumTrack = (rank) => {
    const album = wrapped.top5Albums[rank - 1];
    if (!album) return;
    const pool = album.tracks && album.tracks.length > 0 ? album.tracks : [album.featuredTrack];
    const chosen = pool[Math.floor(Math.random() * pool.length)] || album.featuredTrack;
    if (chosen) {
      audioManager.playTrack(chosen, { forceRestart: true });
    }
  };

  useEffect(() => {
    if (isVisible) {
      playAlbumTrack(currentRank);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVisible]);

  const handleCardTap = () => {
    if (peeledCount < 4) {
      const nextPeeled = peeledCount + 1;
      const nextRank = 5 - nextPeeled;
      setPeeledCount(nextPeeled);
      playAlbumTrack(nextRank);
    } else {
      playAlbumTrack(1);
    }
  };

  return (
    <section
      className={`story-slide slide-07 ${isVisible ? 'is-visible' : ''}`}
      data-slide="8"
    >
      <div className="slide-inner">
        <div className="mono-label reveal-item d1">YOUR TOP 5 ALBUMS</div>
        <h2
          className="mega-headline reveal-item d1"
          style={{ fontSize: 'clamp(1.85rem, 6vw, 3rem)' }}
        >
          {wrapped.captions.top5AlbumsTitle}
        </h2>

        <div className="album-packet-wrap reveal-item d2">
          <div className="album-packet-stage">
            {wrapped.top5Albums.map((album, idx) => {
              const rank = idx + 1;
              // rank 1 at bottom (zIndex 1), rank 5 on top (zIndex 5)
              const isPeeled = rank > currentRank;
              const isTop1Final = rank === 1 && currentRank === 1;
              const offset = (rank - 1) * 3;
              const tilt = idx === 0 ? 0 : idx % 2 === 0 ? -2.5 : 2.5;

              return (
                <div
                  key={album.id}
                  role="button"
                  tabIndex={0}
                  className={`packet-card ${isPeeled ? 'is-peeled' : ''} ${isTop1Final ? 'is-sealed-1' : ''}`}
                  style={{
                    zIndex: rank,
                    transform: isPeeled
                      ? undefined
                      : `translateY(${offset}px) rotate(${isTop1Final ? 0 : tilt}deg)`,
                  }}
                  onClick={handleCardTap}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardTap();
                    }
                  }}
                >
                  <img src={album.artworkUrl} alt={album.name} />
                  <div className="packet-card-meta">
                    <div className="mono-label" style={{ fontSize: '0.8rem' }}>
                      #{rank} ALBUM · {album.artist}
                    </div>
                    <div style={{ fontWeight: 800, fontSize: '1.2rem', marginTop: '0.2rem' }}>
                      {album.name}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                      Featured: {album.featuredTrack.title}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {currentRank > 1 ? (
            <button
              type="button"
              className="packet-tap-hint"
              onClick={handleCardTap}
            >
              <span>{currentRank === 2 ? 'Reveal #1 Album' : `Unwrap #${currentRank - 1}`}</span>
              <ArrowRight size={15} />
            </button>
          ) : (
            <button
              type="button"
              className="theme-swatch-btn"
              onClick={() => {
                setPeeledCount(0);
                playAlbumTrack(5);
              }}
            >
              <RotateCcw size={13} />
              <span>Re-wrap Album Packet</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
