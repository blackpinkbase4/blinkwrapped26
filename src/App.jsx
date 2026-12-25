import React, { Suspense, lazy, useState } from 'react';
import { PinkParticles } from './components/PinkParticles';
import { LandingPage } from './components/LandingPage';
import { generateBlinkWrapped } from './utils/personalization';
import { audioManager } from './music/audioManager';
import { BLACKPINK_SONGS } from './data/discography';

const WrappedExperience = lazy(() =>
  import('./components/WrappedExperience').then((m) => ({ default: m.WrappedExperience }))
);

export function App() {
  const [session, setSession] = useState(null);

  const handleGenerate = (username, pfpDataUrl) => {
    audioManager.resetSessionPool();
    const wrapped = generateBlinkWrapped(username, 0);
    setSession({ username, pfpDataUrl, regenCount: 0, wrapped });
    window.scrollTo({ top: 0, behavior: 'instant' });
    audioManager.playRandomFromPool(BLACKPINK_SONGS, { force: true });
  };

  const handleReplay = () => {
    if (!session) return;
    audioManager.playRandomFromPool(BLACKPINK_SONGS, { force: true });
  };

  const handleRegenerate = () => {
    if (!session) return;
    const nextCount = session.regenCount + 1;
    const wrapped = generateBlinkWrapped(session.username, nextCount);
    setSession({ ...session, regenCount: nextCount, wrapped });
    audioManager.playRandomFromPool(BLACKPINK_SONGS, { force: true });
  };

  return (
    <>
      <PinkParticles />
      {session ? (
        <Suspense fallback={<div className="landing-shell" />}>
          <WrappedExperience
            wrapped={session.wrapped}
            pfpDataUrl={session.pfpDataUrl}
            onReplay={handleReplay}
            onRegenerate={handleRegenerate}
          />
        </Suspense>
      ) : (
        <LandingPage onGenerate={handleGenerate} />
      )}
      <div className="creator-credit" data-no-export="true">
        made by @pinknoir_4
      </div>
    </>
  );
}

export default App;
