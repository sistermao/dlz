'use client';

import {useCallback, useEffect, useRef, useState} from 'react';

const MUSIC_PREFERENCE_KEY = 'lanqing-music-enabled';

export function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [wantsPlayback, setWantsPlayback] = useState(true);

  const startPlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return false;

    audio.volume = 0.35;
    try {
      await audio.play();
      return true;
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    const storedPreference = window.localStorage.getItem(MUSIC_PREFERENCE_KEY);
    const shouldPlay = storedPreference !== 'false';
    setWantsPlayback(shouldPlay);

    if (!shouldPlay) return;

    void startPlayback();

    const resumeAfterInteraction = () => {
      void startPlayback().then((started) => {
        if (started) {
          document.removeEventListener('pointerdown', resumeAfterInteraction, true);
          document.removeEventListener('keydown', resumeAfterInteraction, true);
        }
      });
    };

    document.addEventListener('pointerdown', resumeAfterInteraction, true);
    document.addEventListener('keydown', resumeAfterInteraction, true);

    return () => {
      document.removeEventListener('pointerdown', resumeAfterInteraction, true);
      document.removeEventListener('keydown', resumeAfterInteraction, true);
    };
  }, [startPlayback]);

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setWantsPlayback(false);
      window.localStorage.setItem(MUSIC_PREFERENCE_KEY, 'false');
      return;
    }

    setWantsPlayback(true);
    window.localStorage.setItem(MUSIC_PREFERENCE_KEY, 'true');
    await startPlayback();
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/lanqing-lullaby.mp3"
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        aria-hidden="true"
      />
      <button
        type="button"
        className={`music-toggle ${isPlaying ? 'is-playing' : ''}`}
        onClick={togglePlayback}
        aria-label={isPlaying ? 'Pause background music 暂停背景音乐' : 'Play background music 播放背景音乐'}
        aria-pressed={wantsPlayback}
        title={isPlaying ? 'Pause music · 暂停音乐' : 'Play music · 播放音乐'}
      >
        <span className="music-note" aria-hidden="true">♪</span>
        <span className="music-state" aria-hidden="true">{isPlaying ? 'ON' : 'OFF'}</span>
      </button>
    </>
  );
}
