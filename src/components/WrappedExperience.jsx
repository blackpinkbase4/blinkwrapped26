import React, { useEffect, useRef, useState } from 'react';
import { Download } from 'lucide-react';
import { AudioBar } from './AudioBar';
import { audioManager } from '../music/audioManager';
import { exportElementToPng } from '../utils/exportSlide';
import { ALL_TRACKS, BLACKPINK_SONGS, SOLO_SONGS_BY_MEMBER } from '../data/discography';
import { Slide01Intro, Slide02Era, Slide03TopSong } from '../slides/IntroAndEraSlides';
import {
  Slide04Top5Blackpink,
  Slide05SoloObsession,
  Slide06Top5Solo,
  Slide07Top5Albums,
} from '../slides/RankingsSlides';
import {
  Slide08BiasReveal,
  Slide09LoyaltyScore,
  Slide10Personality,
} from '../slides/BiasAndLoyaltySlides';
import {
  SlideTop5Artists,
  SlideSpaceshipTicket,
  SlideThrowback,
  SlidePhotocardPull,
  SlideSoundAura,
  SlideBlinkAge,
} from '../slides/SpotifyExtrasSlides';
import { Slide11Energy, Slide12Share } from '../slides/FinaleAndShareSlides';

export function WrappedExperience({ wrapped, pfpDataUrl, onReplay, onRegenerate }) {
  const containerRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(1);
  const [visibleSlides, setVisibleSlides] = useState(() => new Set([1]));
  const [savingSlide, setSavingSlide] = useState(false);

  useEffect(() => {
    const rootEl = containerRef.current;
    if (!rootEl) return;

    const slideNodes = rootEl.querySelectorAll('[data-slide]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const slideNum = Number(entry.target.getAttribute('data-slide'));
          if (entry.isIntersecting) {
            setVisibleSlides((prev) => {
              if (prev.has(slideNum)) return prev;
              const next = new Set(prev);
              next.add(slideNum);
              return next;
            });
            setActiveSlide(slideNum);
          }
        });
      },
      { threshold: 0.45 }
    );

    slideNodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [wrapped]);

  useEffect(() => {
    const biasCatalog = SOLO_SONGS_BY_MEMBER[wrapped.bias.name] || [];

    switch (activeSlide) {
      case 1:
        audioManager.playRandomFromPool(BLACKPINK_SONGS);
        break;
      case 2:
        audioManager.playTrack(wrapped.era.track, { fallbackPool: BLACKPINK_SONGS });
        break;
      case 3:
        audioManager.playTrack(wrapped.topBlackpinkSong, { fallbackPool: BLACKPINK_SONGS });
        break;
      case 4:
        if (!audioManager.currentTrack) {
          audioManager.playTrack(wrapped.top5BlackpinkSongs[0], { fallbackPool: BLACKPINK_SONGS });
        }
        break;
      case 5:
        audioManager.playRandomFromPool(ALL_TRACKS, { force: true });
        break;
      case 6:
        audioManager.playRandomFromPool(biasCatalog, { force: true });
        break;
      case 7:
        audioManager.playTrack(wrapped.top5SoloSongs[0], { fallbackPool: biasCatalog });
        break;
      case 8:
        audioManager.playTrack(wrapped.topAlbum.featuredTrack, { fallbackPool: BLACKPINK_SONGS });
        break;
      case 9:
        audioManager.playTrack(wrapped.ticketLeftTrack, { fallbackPool: BLACKPINK_SONGS });
        break;
      case 10:
        audioManager.playTrack(wrapped.throwbackSong, { fallbackPool: ALL_TRACKS });
        break;
      case 11:
        audioManager.playRandomFromPool(biasCatalog, { force: true });
        break;
      case 12:
        audioManager.playRandomFromPool(biasCatalog, { force: true });
        break;
      case 13:
        audioManager.playRandomFromPool(ALL_TRACKS, { force: true });
        break;
      case 14:
        audioManager.playRandomFromPool(BLACKPINK_SONGS, { force: true });
        break;
      case 15:
        audioManager.playRandomFromPool(BLACKPINK_SONGS, { force: true });
        break;
      case 16:
        audioManager.playRandomFromPool(ALL_TRACKS, { force: true });
        break;
      case 17:
        audioManager.playTrack(wrapped.superlatives.walkSong, { fallbackPool: ALL_TRACKS });
        break;
      default:
        break;
    }
  }, [activeSlide, wrapped]);

  const handleSelectSlide = (slideNum) => {
    const target = containerRef.current?.querySelector(`[data-slide="${slideNum}"]`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSaveCurrentSlide = async () => {
    if (savingSlide) return;
    const target = containerRef.current?.querySelector(`[data-slide="${activeSlide}"]`);
    if (!target) return;
    setSavingSlide(true);
    try {
      await exportElementToPng(
        target,
        `blink-wrapped-2026-${wrapped.username}-slide-${activeSlide}.png`
      );
    } finally {
      setSavingSlide(false);
    }
  };

  const handleReplayClick = () => {
    audioManager.resetSessionPool();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSlide(1);
    onReplay();
  };

  const handleRegenerateClick = () => {
    audioManager.resetSessionPool();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSlide(1);
    onRegenerate();
  };

  return (
    <div ref={containerRef} className="story-feed">
      <AudioBar activeSlide={activeSlide} totalSlides={18} onSelectSlide={handleSelectSlide} />

      <Slide01Intro wrapped={wrapped} pfpDataUrl={pfpDataUrl} isVisible={visibleSlides.has(1)} />
      <Slide02Era wrapped={wrapped} isVisible={visibleSlides.has(2)} />
      <Slide03TopSong wrapped={wrapped} isVisible={visibleSlides.has(3)} slideNum={3} />
      <Slide04Top5Blackpink wrapped={wrapped} isVisible={visibleSlides.has(4)} />
      <SlideTop5Artists wrapped={wrapped} isVisible={visibleSlides.has(5)} />
      <Slide05SoloObsession wrapped={wrapped} isVisible={visibleSlides.has(6)} />
      <Slide06Top5Solo wrapped={wrapped} isVisible={visibleSlides.has(7)} />
      <Slide07Top5Albums wrapped={wrapped} isVisible={visibleSlides.has(8)} />
      <SlideSpaceshipTicket wrapped={wrapped} isVisible={visibleSlides.has(9)} />
      <SlideThrowback wrapped={wrapped} isVisible={visibleSlides.has(10)} />
      <SlidePhotocardPull wrapped={wrapped} isVisible={visibleSlides.has(11)} />
      <Slide08BiasReveal wrapped={wrapped} isVisible={visibleSlides.has(12)} />
      <SlideSoundAura wrapped={wrapped} isVisible={visibleSlides.has(13)} />
      <SlideBlinkAge wrapped={wrapped} isVisible={visibleSlides.has(14)} />
      <Slide09LoyaltyScore wrapped={wrapped} isVisible={visibleSlides.has(15)} />
      <Slide10Personality wrapped={wrapped} isVisible={visibleSlides.has(16)} />
      <Slide11Energy wrapped={wrapped} isVisible={visibleSlides.has(17)} />
      <Slide12Share
        wrapped={wrapped}
        pfpDataUrl={pfpDataUrl}
        isVisible={visibleSlides.has(18)}
        onReplay={handleReplayClick}
        onRegenerate={handleRegenerateClick}
      />

      {activeSlide < 18 && (
        <button
          type="button"
          className="save-slide-fab"
          data-no-export="true"
          onClick={handleSaveCurrentSlide}
          disabled={savingSlide}
          title="Download this slide as PNG"
        >
          <Download size={15} />
          <span>{savingSlide ? 'Saving...' : 'Save Slide'}</span>
        </button>
      )}
    </div>
  );
}
