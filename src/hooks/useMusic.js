import { useCallback, useEffect, useRef, useState } from 'react';
import { createMusicEngine } from '../utils/musicEngine.js';

/**
 * Background music controller.
 * The audio engine is created lazily, inside a user gesture, so nothing ever
 * plays (or even loads) before the visitor taps something.
 */
export function useMusic() {
  const engine = useRef(null);
  const wasPlaying = useRef(false);
  const [playing, setPlaying] = useState(false);

  const get = () => {
    if (!engine.current) engine.current = createMusicEngine();
    return engine.current;
  };

  const start = useCallback(async () => {
    const ok = await get().play();
    setPlaying(ok);
  }, []);

  const stop = useCallback(() => {
    if (engine.current) engine.current.pause();
    setPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    if (engine.current && engine.current.isPlaying()) stop();
    else start();
  }, [start, stop]);

  // Be polite: silence the music when the tab/app goes to the background.
  useEffect(() => {
    const onVisibility = () => {
      if (!engine.current) return;
      if (document.hidden) {
        wasPlaying.current = engine.current.isPlaying();
        if (wasPlaying.current) stop();
      } else if (wasPlaying.current) {
        wasPlaying.current = false;
        start();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [start, stop]);

  useEffect(
    () => () => {
      if (engine.current) engine.current.destroy();
      engine.current = null;
    },
    []
  );

  return { playing, start, stop, toggle };
}
