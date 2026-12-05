import { Volume2, VolumeX } from 'lucide-react';

/** Floating gold music toggle. Never plays on its own – see useMusic(). */
export default function BackgroundMusic({ playing, onToggle }) {
  return (
    <button
      type="button"
      className={`music-btn ${playing ? 'is-playing' : ''}`}
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      aria-pressed={playing}
      aria-label={playing ? 'Pause background music' : 'Play background music'}
      title={playing ? 'Pause music' : 'Play music'}
    >
      <span className="music-ring" aria-hidden="true" />
      {playing ? <Volume2 size={20} strokeWidth={1.8} /> : <VolumeX size={20} strokeWidth={1.8} />}
      {playing && (
        <span className="music-bars" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      )}
    </button>
  );
}
