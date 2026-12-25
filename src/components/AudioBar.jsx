import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { audioManager } from '../music/audioManager';

export function AudioBar({ activeSlide, totalSlides = 15, onSelectSlide }) {
  const [audioState, setAudioState] = useState(audioManager.getState());

  useEffect(() => {
    return audioManager.subscribe(setAudioState);
  }, []);

  const slideLabel = `${String(activeSlide).padStart(2, '0')} / ${String(totalSlides).padStart(2, '0')}`;

  return (
    <header className="wrapped-hud-wrap" data-no-export="true">
      {/* Spotify / Instagram Stories style progress segments */}
      <div className="story-progress-bar" role="navigation" aria-label="Story slide progress">
        {Array.from({ length: totalSlides }, (_, i) => {
          const slideNum = i + 1;
          const isCompleted = slideNum < activeSlide;
          const isCurrent = slideNum === activeSlide;
          return (
            <button
              key={slideNum}
              type="button"
              className={`story-seg ${isCompleted ? 'is-done' : ''} ${isCurrent ? 'is-current' : ''}`}
              onClick={() => onSelectSlide?.(slideNum)}
              aria-label={`Jump to slide ${slideNum}`}
              title={`Slide ${slideNum}`}
            />
          );
        })}
      </div>

      <div className="wrapped-hud">
        <div className="hud-pill hud-progress" aria-label={`Slide ${activeSlide} of ${totalSlides}`}>
          {slideLabel}
        </div>

        <button
          type="button"
          className="hud-pill"
          onClick={() => audioManager.toggleMute()}
          aria-label={audioState.isMuted ? 'Unmute background audio' : 'Mute background audio'}
          title={audioState.isMuted ? 'Unmute' : 'Mute'}
          style={{ cursor: 'pointer', padding: '0.5rem' }}
        >
          {audioState.isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </div>
    </header>
  );
}
