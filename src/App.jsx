import { useCallback, useEffect, useRef, useState } from 'react';
import FloralDefs from './components/FloralDefs.jsx';
import EnvelopeOpening from './components/EnvelopeOpening.jsx';
import Invitation from './components/Invitation.jsx';
import BackgroundMusic from './components/BackgroundMusic.jsx';
import Fireworks from './components/Fireworks.jsx';
import { useMusic } from './hooks/useMusic.js';
import { invitation } from './config/invitation.js';

export default function App() {
  const [run, setRun] = useState(0); // bumps on every replay
  const [envelopeVisible, setEnvelopeVisible] = useState(true);
  const [invitationVisible, setInvitationVisible] = useState(false);
  const fireworks = useRef(null);
  const { playing, toggle, start } = useMusic();

  useEffect(() => {
    document.title = invitation.siteTitle;
  }, []);

  // No scrolling while the envelope is on screen.
  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', envelopeVisible);
    return () => document.documentElement.classList.remove('is-locked');
  }, [envelopeVisible]);

  // The tap on the ribbon is the visitor's first interaction, so music may begin.
  const handleOpenStart = useCallback(() => {
    if (invitation.music.startOnOpen) start();
  }, [start]);

  // Invitation is mounted underneath while the card is still zooming forward.
  const handleZoomStart = useCallback(() => setInvitationVisible(true), []);
  const handleDone = useCallback(() => setEnvelopeVisible(false), []);

  const replay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setInvitationVisible(false);
    setEnvelopeVisible(true);
    setRun((r) => r + 1);
  }, []);

  return (
    <div className="app">
      <FloralDefs />

      {invitationVisible && (
        <Invitation key={`inv-${run}`} fireworks={fireworks} onReplay={replay} />
      )}

      {envelopeVisible && (
        <EnvelopeOpening
          key={`env-${run}`}
          onOpenStart={handleOpenStart}
          onZoomStart={handleZoomStart}
          onDone={handleDone}
        />
      )}

      <Fireworks ref={fireworks} />
      <BackgroundMusic playing={playing} onToggle={toggle} />
    </div>
  );
}
