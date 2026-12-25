import React, { useRef, useState } from 'react';
import { Download, Share2, RotateCcw, Shuffle } from 'lucide-react';
import { CARD_THEMES, ShareCard } from '../components/ShareCard';
import { exportElementToPng } from '../utils/exportSlide';

export function Slide11Energy({ wrapped, isVisible }) {
  const { superlatives } = wrapped;
  return (
    <section
      className={`story-slide slide-11 ${isVisible ? 'is-visible' : ''}`}
      data-slide="17"
    >
      <div className="slide-inner">
        <div className="mono-label reveal-item d1">YOUR 2026 FANDOM SUPERLATIVES</div>

        <h2
          className="mega-headline pink-glow-text reveal-item d2"
          style={{ fontSize: 'clamp(1.9rem, 6.2vw, 3.3rem)' }}
        >
          {wrapped.captions.energyHeadline.top}
          <span style={{ display: 'block', color: '#ff66b8', marginTop: '0.25rem' }}>
            {wrapped.captions.energyHeadline.bottom}
          </span>
        </h2>

        <div className="energy-grid reveal-item d3">
          <div className="energy-stat">
            <div className="mono-label" style={{ fontSize: '0.62rem' }}>3 AM CRY SONG</div>
            <div style={{ fontWeight: 800, fontSize: '1.05rem', marginTop: '0.2rem' }}>
              {superlatives.crySong.title}
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              {superlatives.crySong.artist}
            </div>
          </div>

          <div className="energy-stat">
            <div className="mono-label" style={{ fontSize: '0.62rem' }}>MAIN CHARACTER WALK</div>
            <div style={{ fontWeight: 800, fontSize: '1.05rem', marginTop: '0.2rem', color: '#ff66b8' }}>
              {superlatives.walkSong.title}
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              {superlatives.walkSong.artist}
            </div>
          </div>

          <div className="energy-stat">
            <div className="mono-label" style={{ fontSize: '0.62rem' }}>MOST REPLAYED BRIDGE</div>
            <div style={{ fontWeight: 800, fontSize: '1.05rem', marginTop: '0.2rem' }}>
              {superlatives.bridgeSong.title}
            </div>
          </div>

          <div className="energy-stat">
            <div className="mono-label" style={{ fontSize: '0.62rem' }}>CHAOS HOURS</div>
            <div style={{ fontWeight: 800, fontSize: '1.15rem', marginTop: '0.2rem', color: '#ff66b8' }}>
              {wrapped.fictionalHours} hrs
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Slide12Share({ wrapped, pfpDataUrl, isVisible, onReplay, onRegenerate }) {
  const cardRef = useRef(null);
  const [selectedTheme, setSelectedTheme] = useState(CARD_THEMES[0]);
  const [downloading, setDownloading] = useState(false);
  const [downloadNote, setDownloadNote] = useState('');

  const handleDownload = async () => {
    if (!cardRef.current || downloading) return;
    setDownloading(true);
    setDownloadNote('');
    try {
      await exportElementToPng(
        cardRef.current,
        `blink-wrapped-2026-${wrapped.username}.png`
      );
      setDownloadNote('Saved PNG!');
    } catch {
      setDownloadNote('Could not export image in this browser.');
    } finally {
      setDownloading(false);
    }
  };

  const handleShareX = () => {
    const shareText = `my BLINK WRAPPED 2026 just exposed me 😭🖤💗\n\nBias: ${wrapped.bias.displayName}\n#1 Song: ${wrapped.topBlackpinkSong.title}\nPersonality: ${wrapped.personality.name}\n\n#BLINKWRAPPED2026`;
    const url = 'https://blinkwrapped26.pages.dev';
    const intentUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}`;
    window.open(intentUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      className={`story-slide slide-12 ${isVisible ? 'is-visible' : ''}`}
      data-slide="18"
    >
      <div className="slide-inner">
        <div className="mono-label reveal-item d1">YOUR BLINK WRAPPED CARD</div>

        <div className="theme-swatches reveal-item d1" role="group" aria-label="Choose card color theme">
          {CARD_THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`theme-swatch-btn ${selectedTheme.id === t.id ? 'is-selected' : ''}`}
              onClick={() => setSelectedTheme(t)}
              title={t.label}
            >
              <span className="swatch-dot" style={{ background: t.accent }} />
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        <div className="reveal-item d2" style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
          <ShareCard ref={cardRef} wrapped={wrapped} pfpDataUrl={pfpDataUrl} theme={selectedTheme} />
        </div>

        <div className="share-actions reveal-item d3">
          <button
            type="button"
            className="action-btn primary"
            onClick={handleDownload}
            disabled={downloading}
          >
            <Download size={18} />
            <span>{downloading ? 'EXPORTING PNG...' : 'DOWNLOAD MY WRAPPED'}</span>
          </button>

          {downloadNote && (
            <div style={{ fontSize: '0.8rem', color: '#ffb3db', fontWeight: 600 }}>
              {downloadNote}
            </div>
          )}

          <button type="button" className="action-btn secondary" onClick={handleShareX}>
            <Share2 size={17} />
            <span>SHARE ON X</span>
          </button>

          <div className="action-btn-row">
            <button type="button" className="action-btn secondary" onClick={onReplay}>
              <RotateCcw size={16} />
              <span>REPLAY MY WRAPPED</span>
            </button>
            <button type="button" className="action-btn secondary" onClick={onRegenerate}>
              <Shuffle size={16} />
              <span>REGENERATE</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
