import React, { useEffect, useRef, useState } from 'react';
import { Disc3, Upload, RefreshCw } from 'lucide-react';
import { cleanUsername } from '../utils/personalization';
import { audioManager } from '../music/audioManager';
import { BLACKPINK_SONGS } from '../data/discography';

const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

export function LandingPage({ onGenerate }) {
  const [usernameInput, setUsernameInput] = useState('');
  const [pfpDataUrl, setPfpDataUrl] = useState('');
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    // Try immediate playback; if browser blocks autoplay before interaction,
    // start automatically on the very first click, tap, or keypress anywhere.
    const startIntroAudio = () => {
      if (!audioManager.isPlaying && !audioManager.isMuted) {
        audioManager.playRandomFromPool(BLACKPINK_SONGS);
      }
    };

    startIntroAudio();

    const handleFirstInteraction = () => {
      startIntroAudio();
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { once: true });
    window.addEventListener('keydown', handleFirstInteraction, { once: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type.toLowerCase())) {
      setError('Please upload a JPG, JPEG, PNG, or WEBP image.');
      return;
    }

    setError('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPfpDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = cleanUsername(usernameInput);
    if (!cleaned) {
      setError('Please enter your X username to generate your Wrapped.');
      return;
    }
    if (!pfpDataUrl) {
      setError('Please upload your profile picture to continue.');
      return;
    }
    setError('');
    onGenerate(cleaned, pfpDataUrl);
  };

  return (
    <main className="landing-shell">
      <div className="landing-inner">
        <div className="landing-badge">
          <Disc3 size={13} />
          <span>Fan-Made Interactive Recap</span>
        </div>

        <h1 className="landing-title">
          BLINK WRAPPED
          <span className="landing-year">2026</span>
        </h1>

        <p className="landing-subtitle">
          Your year. Your obsession. Your BLACKPINK era.
        </p>
        <p className="landing-subcopy">
          A year of BLACKPINK, the Pinks, and your personal fandom chaos.
        </p>

        <form className="landing-form" onSubmit={handleSubmit} noValidate>
          <div className="field-group">
            <label className="field-label" htmlFor="x-username">
              YOUR X USERNAME
            </label>
            <input
              id="x-username"
              type="text"
              className="username-input"
              placeholder="@yourusername"
              value={usernameInput}
              onChange={(e) => {
                setUsernameInput(e.target.value);
                if (error) setError('');
              }}
              autoComplete="off"
              maxLength={40}
            />
          </div>

          <div className="field-group">
            <span className="field-label">YOUR PROFILE PICTURE</span>
            <input
              ref={fileInputRef}
              type="file"
              accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              style={{ display: 'none' }}
              id="pfp-upload-input"
            />
            <div
              className="pfp-dropzone"
              role="button"
              tabIndex={0}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
            >
              <div className="pfp-ring">
                {pfpDataUrl ? (
                  <img src={pfpDataUrl} alt="Uploaded profile preview" />
                ) : (
                  <div className="pfp-placeholder-icon">
                    <Upload size={28} />
                  </div>
                )}
              </div>
              <div className="pfp-btn-row">
                {pfpDataUrl ? (
                  <>
                    <RefreshCw size={15} />
                    <span>Change Profile Picture</span>
                  </>
                ) : (
                  <>
                    <Upload size={15} />
                    <span>Upload JPG, PNG, or WEBP</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {error && <div className="form-error" role="alert">{error}</div>}

          <button type="submit" className="generate-btn">
            GENERATE MY WRAPPED
          </button>
        </form>

        <div className="landing-microcopy">
          <span>Your username. Your PFP. Your BLACKPINK year.</span>
          <span>No Spotify login. No X login. Just BLINK Wrapped.</span>
        </div>

        <p className="landing-disclaimer">
          Entertainment experience only — rankings and stats are playfully generated from your username, not real Spotify or X listening data.
        </p>
      </div>
    </main>
  );
}
