import React, { forwardRef } from 'react';

export const CARD_THEMES = [
  {
    id: 'born-pink',
    label: 'Born Pink',
    waveBg:
      'repeating-radial-gradient(circle at 20% 20%, rgba(255,46,147,0.75) 0 18px, rgba(168,85,247,0.65) 18px 36px, rgba(56,189,248,0.45) 36px 54px, rgba(18,8,20,0.95) 54px 72px)',
    accent: '#ff66b8',
  },
  {
    id: 'noir',
    label: 'Noir Pink',
    waveBg:
      'repeating-radial-gradient(circle at 80% 20%, rgba(255,46,147,0.65) 0 18px, rgba(24,24,28,0.92) 18px 36px, rgba(255,179,219,0.38) 36px 54px)',
    accent: '#ff4da6',
  },
  {
    id: 'magenta',
    label: 'Hot Magenta',
    waveBg:
      'repeating-radial-gradient(circle at 50% 10%, rgba(255,46,147,0.85) 0 16px, rgba(244,63,94,0.72) 16px 32px, rgba(88,28,135,0.85) 32px 48px)',
    accent: '#ff85c4',
  },
  {
    id: 'velvet',
    label: 'Velvet Aura',
    waveBg:
      'repeating-radial-gradient(circle at 30% 30%, rgba(232,121,249,0.7) 0 18px, rgba(124,58,237,0.7) 18px 36px, rgba(255,46,147,0.55) 36px 54px)',
    accent: '#e879f9',
  },
];

export const ShareCard = forwardRef(function ShareCard(
  { wrapped, pfpDataUrl, theme = CARD_THEMES[0] },
  ref
) {
  return (
    <div
      ref={ref}
      id="blink-share-card"
      className="sw-poster-card"
    >
      {/* Top Full-Bleed Portrait Panel */}
      <div className="sw-poster-top">
        <div className="sw-poster-portrait">
          <img src={pfpDataUrl} alt={`@${wrapped.username}`} />
        </div>
        <div className="sw-poster-user-tag">@{wrapped.username}</div>
      </div>

      {/* Bottom Matte Dark Panel */}
      <div className="sw-poster-bottom">
        <div className="sw-poster-cols">
          <div>
            <div className="sw-poster-label" style={{ color: theme.accent }}>
              Top Artists
            </div>
            <ol className="sw-poster-list">
              {wrapped.top5Artists.map((artist, i) => (
                <li key={artist.name}>
                  <span className="sw-poster-idx">{i + 1}</span>
                  <span className="sw-poster-val">{artist.name}</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <div className="sw-poster-label" style={{ color: theme.accent }}>
              Top Songs
            </div>
            <ol className="sw-poster-list">
              {wrapped.top5BlackpinkSongs.map((song, i) => (
                <li key={song.id}>
                  <span className="sw-poster-idx">{i + 1}</span>
                  <span className="sw-poster-val">{song.title}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="sw-poster-stats">
          <div>
            <div className="sw-poster-label" style={{ color: theme.accent }}>
              Guessed Bias
            </div>
            <div className="sw-poster-big" style={{ color: theme.accent }}>
              {wrapped.bias.displayName}
            </div>
          </div>

          <div>
            <div className="sw-poster-label" style={{ color: theme.accent }}>
              BLINK Personality
            </div>
            <div className="sw-poster-big" style={{ color: theme.accent }}>
              {wrapped.personality.name}
            </div>
          </div>
        </div>

        <div className="sw-poster-footer" style={{ justifyContent: 'flex-end' }}>
          <div className="sw-poster-url" style={{ color: theme.accent }}>
            BLINKWRAPPED26
          </div>
        </div>
      </div>
    </div>
  );
});
