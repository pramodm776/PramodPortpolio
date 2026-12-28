import { useCallback, useEffect, useRef, useState } from 'react';

const AUDIO_SRC = '/assets/aistudio/apalonbeats-intro-566591_5050cf98.mp3';
const DEFAULT_VOLUME = 0.35;

export function BackgroundAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userMutedRef = useRef(false);

  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const attemptPlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || userMutedRef.current) return;

    audio.muted = false;
    audio.volume = DEFAULT_VOLUME;

    try {
      await audio.play();
      setIsPlaying(true);
      setIsMuted(false);
    } catch {
      // Browser autoplay policy blocked unmuted playback until user interacts.
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = DEFAULT_VOLUME;
    audio.muted = false;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    // Attempt immediate autoplay on open.
    void attemptPlay();

    // If blocked by browser autoplay policy, resume automatically on first interaction.
    const unlockOnGesture = (event: Event) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('#bg-audio-toggle')) return;
      if (userMutedRef.current) return;
      if (audioRef.current && !audioRef.current.paused) {
        removeGestureListeners();
        return;
      }
      void attemptPlay().then(() => {
        if (audioRef.current && !audioRef.current.paused) {
          removeGestureListeners();
        }
      });
    };

    const removeGestureListeners = () => {
      window.removeEventListener('pointerdown', unlockOnGesture, true);
      window.removeEventListener('keydown', unlockOnGesture, true);
      window.removeEventListener('touchstart', unlockOnGesture, true);
    };

    window.addEventListener('pointerdown', unlockOnGesture, true);
    window.addEventListener('keydown', unlockOnGesture, true);
    window.addEventListener('touchstart', unlockOnGesture, true);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      removeGestureListeners();
    };
  }, [attemptPlay]);

  const handleToggle = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    const audible = isPlaying && !isMuted;

    if (audible) {
      userMutedRef.current = true;
      audio.muted = true;
      setIsMuted(true);
      return;
    }

    userMutedRef.current = false;
    audio.muted = false;
    audio.volume = DEFAULT_VOLUME;

    try {
      await audio.play();
      setIsPlaying(true);
      setIsMuted(false);
    } catch {
      setIsPlaying(false);
    }
  }, [isMuted, isPlaying]);

  const audible = isPlaying && !isMuted;

  return (
    <>
      <audio
        ref={audioRef}
        src={AUDIO_SRC}
        autoPlay
        loop
        preload="auto"
        playsInline
        aria-hidden="true"
      />

      <button
        id="bg-audio-toggle"
        type="button"
        onClick={handleToggle}
        aria-label={audible ? 'Mute background audio' : 'Unmute background audio'}
        aria-pressed={!audible}
        title={audible ? 'Mute background audio' : 'Unmute background audio'}
        className={`fixed bottom-5 right-5 z-[60] inline-flex items-center gap-xs px-md py-sm rounded-full backdrop-blur-md border transition duration-interactive-hover cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan shadow-lg ${
          audible
            ? 'bg-surface-container/90 border-cyan/55 text-cyan hover:border-cyan hover:bg-surface-container-high'
            : 'bg-surface-container/85 border-outline text-on-surface-variant hover:border-cyan hover:text-cyan'
        }`}
      >
        <span className="material-symbols-outlined text-title-md leading-none" aria-hidden="true">
          {audible ? 'volume_up' : 'volume_off'}
        </span>

        {audible && (
          <span className="inline-flex items-end gap-[2px] h-3.5" aria-hidden="true">
            <span className="w-[2.5px] h-1.5 rounded-full bg-cyan animate-pulse" />
            <span className="w-[2.5px] h-3 rounded-full bg-cyan animate-pulse [animation-delay:150ms]" />
            <span className="w-[2.5px] h-2 rounded-full bg-cyan animate-pulse [animation-delay:300ms]" />
          </span>
        )}

        <span className="font-label text-label-sm tracking-wider uppercase whitespace-nowrap">
          {audible ? 'Sound On' : 'Muted'}
        </span>
      </button>
    </>
  );
}
