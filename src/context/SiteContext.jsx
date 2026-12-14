import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { DEFAULT_CONTENT } from '../data/defaultContent';
import {
  clearAllStoredData,
  loadMusicPrefs,
  loadMusicTrack,
  loadSavedContent,
  removeMusicTrack,
  saveContent,
  saveMusicPrefs,
  saveMusicTrack,
} from '../utils/storage';

const SiteContext = createContext(null);

function mergeContent(saved) {
  if (!saved || typeof saved !== 'object') return structuredClone(DEFAULT_CONTENT);
  return {
    general: { ...DEFAULT_CONTENT.general, ...(saved.general || {}) },
    photos: Array.isArray(saved.photos) ? saved.photos : structuredClone(DEFAULT_CONTENT.photos),
    reasonsHeading: saved.reasonsHeading || DEFAULT_CONTENT.reasonsHeading,
    reasons: Array.isArray(saved.reasons) ? saved.reasons : structuredClone(DEFAULT_CONTENT.reasons),
    storyHeading: saved.storyHeading || DEFAULT_CONTENT.storyHeading,
    story: Array.isArray(saved.story) ? saved.story : structuredClone(DEFAULT_CONTENT.story),
    letter: { ...DEFAULT_CONTENT.letter, ...(saved.letter || {}) },
    finalSurprise: { ...DEFAULT_CONTENT.finalSurprise, ...(saved.finalSurprise || {}) },
  };
}

// Gentle original copyright-free romantic music-box loop using Web Audio API
function createMusicBoxEngine() {
  let ctx = null;
  let gainNode = null;
  let timer = null;
  let step = 0;
  // Romantic Fmaj7 -> Dm7 -> Bbmaj7 -> Csus4 arpeggio frequencies (Hz)
  const notes = [
    349.23, 440.0, 523.25, 659.25, 523.25, 440.0,
    293.66, 349.23, 440.0, 523.25, 440.0, 349.23,
    233.08, 293.66, 349.23, 440.0, 349.23, 293.66,
    261.63, 349.23, 392.0, 523.25, 392.0, 329.63,
  ];

  const triggerNote = (freq) => {
    if (!ctx || !gainNode) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const noteGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.14, now + 0.03);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);

    osc.connect(noteGain);
    noteGain.connect(gainNode);
    osc.start(now);
    osc.stop(now + 1.4);
  };

  return {
    start(volume = 0.7, muted = false) {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;
        ctx = new AudioCtx();
        gainNode = ctx.createGain();
        gainNode.connect(ctx.destination);
      }
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      gainNode.gain.setValueAtTime(muted ? 0 : volume, ctx.currentTime);
      if (timer) clearInterval(timer);
      triggerNote(notes[step % notes.length]);
      step += 1;
      timer = setInterval(() => {
        triggerNote(notes[step % notes.length]);
        step += 1;
      }, 620);
      return true;
    },
    stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    },
    setVolume(volume, muted) {
      if (gainNode && ctx) {
        gainNode.gain.setValueAtTime(muted ? 0 : volume, ctx.currentTime);
      }
    },
    getStepProgress() {
      return (step % notes.length) / notes.length;
    },
    destroy() {
      this.stop();
      if (ctx) {
        ctx.close().catch(() => {});
        ctx = null;
        gainNode = null;
      }
    },
  };
}

export function SiteProvider({ children }) {
  const [content, setContent] = useState(() => structuredClone(DEFAULT_CONTENT));
  const [isLoaded, setIsLoaded] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [adminInitialTab, setAdminInitialTab] = useState('general');
  const [isUnlocked, setIsUnlocked] = useState(true);
  const [toast, setToast] = useState(null);

  // Music state
  const initialPrefs = useMemo(() => loadMusicPrefs(), []);
  const [musicTrack, setMusicTrack] = useState(null); // { name, url }
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(initialPrefs.muted);
  const [volume, setVolume] = useState(initialPrefs.volume);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  const audioRef = useRef(null);
  const musicBoxRef = useRef(null);
  const toastTimerRef = useRef(null);
  const trackUrlRef = useRef(null);

  const showToast = useCallback((message, tone = 'info') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), message, tone });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3400);
  }, []);

  // Load persisted content & music on mount
  useEffect(() => {
    let active = true;
    (async () => {
      const [savedContent, savedTrack] = await Promise.all([
        loadSavedContent(),
        loadMusicTrack(),
      ]);
      if (!active) return;

      const merged = mergeContent(savedContent);
      setContent(merged);

      // Password unlock state
      if (merged.general.passwordEnabled) {
        const sessionUnlocked = sessionStorage.getItem('bs_unlocked') === 'true';
        setIsUnlocked(sessionUnlocked);
      } else {
        setIsUnlocked(true);
      }

      if (savedTrack && savedTrack.blob) {
        const objectUrl = URL.createObjectURL(savedTrack.blob);
        trackUrlRef.current = objectUrl;
        setMusicTrack({ name: savedTrack.name, url: objectUrl });
      }
      setIsLoaded(true);
    })();

    return () => {
      active = false;
      if (trackUrlRef.current) {
        URL.revokeObjectURL(trackUrlRef.current);
      }
      if (musicBoxRef.current) {
        musicBoxRef.current.destroy();
      }
    };
  }, []);

  // Sync document title
  useEffect(() => {
    if (content?.general?.siteTitle) {
      document.title = content.general.siteTitle;
    }
  }, [content?.general?.siteTitle]);

  // Persist music preferences
  useEffect(() => {
    saveMusicPrefs({ volume, muted: isMuted });
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = isMuted;
    }
    if (musicBoxRef.current) {
      musicBoxRef.current.setVolume(volume, isMuted);
    }
  }, [volume, isMuted]);

  // Update music-box progress gently while playing built-in melody
  useEffect(() => {
    if (!isPlaying || musicTrack) return undefined;
    const id = setInterval(() => {
      if (musicBoxRef.current) {
        setProgress(musicBoxRef.current.getStepProgress() * 100);
      }
    }, 500);
    return () => clearInterval(id);
  }, [isPlaying, musicTrack]);

  const updateContent = useCallback(
    async (updater, { silent = false, toastMessage = 'Changes saved to this browser ❤️' } = {}) => {
      setContent((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        saveContent(next).catch((err) => {
          console.error('Failed to save to IndexedDB:', err);
          showToast('Storage full or unavailable in this browser.', 'error');
        });
        return next;
      });
      if (!silent) {
        showToast(toastMessage);
      }
    },
    [showToast]
  );

  const unlockSite = useCallback(
    (attempt) => {
      const expected = (content.general.password || '').trim().toLowerCase();
      const input = (attempt || '').trim().toLowerCase();
      if (!content.general.passwordEnabled || input === expected) {
        setIsUnlocked(true);
        sessionStorage.setItem('bs_unlocked', 'true');
        return true;
      }
      return false;
    },
    [content.general.password, content.general.passwordEnabled]
  );

  // Sync unlock requirement if toggled in admin
  useEffect(() => {
    if (!content.general.passwordEnabled) {
      setIsUnlocked(true);
    }
  }, [content.general.passwordEnabled]);

  const playMusic = useCallback(async () => {
    try {
      if (musicTrack && audioRef.current) {
        if (musicBoxRef.current) musicBoxRef.current.stop();
        audioRef.current.volume = volume;
        audioRef.current.muted = isMuted;
        await audioRef.current.play();
        setIsPlaying(true);
      } else {
        if (!musicBoxRef.current) {
          musicBoxRef.current = createMusicBoxEngine();
        }
        const ok = musicBoxRef.current.start(volume, isMuted);
        if (ok) setIsPlaying(true);
      }
    } catch (err) {
      console.warn('Music play interrupted:', err);
      setIsPlaying(false);
    }
  }, [isMuted, musicTrack, volume]);

  const pauseMusic = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (musicBoxRef.current) {
      musicBoxRef.current.stop();
    }
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  }, [isPlaying, pauseMusic, playMusic]);

  const toggleMute = useCallback(() => {
    setIsMuted((m) => !m);
  }, []);

  const seekMusic = useCallback((percent) => {
    if (audioRef.current && duration > 0) {
      const target = (percent / 100) * duration;
      audioRef.current.currentTime = target;
      setCurrentTime(target);
      setProgress(percent);
    }
  }, [duration]);

  const uploadMusicFile = useCallback(
    async (file) => {
      if (!file) return false;
      const isAudio =
        file.type.startsWith('audio/') || /\.(mp3|wav|ogg|m4a|aac)$/i.test(file.name);
      if (!isAudio) {
        showToast('Please select an MP3 or audio file.', 'error');
        return false;
      }
      if (file.size > 30 * 1024 * 1024) {
        showToast('Audio file is too large (max 30 MB).', 'error');
        return false;
      }
      pauseMusic();
      const trackRecord = {
        name: file.name.replace(/\.[^/.]+$/, ''),
        type: file.type || 'audio/mpeg',
        blob: file,
        updatedAt: Date.now(),
      };
      await saveMusicTrack(trackRecord);
      if (trackUrlRef.current) URL.revokeObjectURL(trackUrlRef.current);
      const url = URL.createObjectURL(file);
      trackUrlRef.current = url;
      setMusicTrack({ name: trackRecord.name, url });
      setProgress(0);
      setCurrentTime(0);
      setDuration(0);
      showToast(`Uploaded "${trackRecord.name}" ❤️`);
      return true;
    },
    [pauseMusic, showToast]
  );

  const deleteMusicFile = useCallback(async () => {
    pauseMusic();
    await removeMusicTrack();
    if (trackUrlRef.current) {
      URL.revokeObjectURL(trackUrlRef.current);
      trackUrlRef.current = null;
    }
    setMusicTrack(null);
    setProgress(0);
    setCurrentTime(0);
    setDuration(0);
    showToast('Custom music removed.');
  }, [pauseMusic, showToast]);

  const resetAllContent = useCallback(async () => {
    pauseMusic();
    await clearAllStoredData();
    if (trackUrlRef.current) {
      URL.revokeObjectURL(trackUrlRef.current);
      trackUrlRef.current = null;
    }
    setMusicTrack(null);
    setProgress(0);
    setCurrentTime(0);
    setDuration(0);
    setContent(structuredClone(DEFAULT_CONTENT));
    sessionStorage.removeItem('bs_unlocked');
    setIsUnlocked(true);
    showToast('Restored default content and cleared local browser storage.');
  }, [pauseMusic, showToast]);

  const exportConfig = useCallback(() => {
    const payload = {
      exportedAt: new Date().toISOString(),
      app: 'birthday-surprise',
      content,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'birthday-surprise-config.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast('Configuration exported!');
  }, [content, showToast]);

  const importConfig = useCallback(
    async (file) => {
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        const importedContent = parsed?.content || parsed;
        if (!importedContent || typeof importedContent !== 'object' || !importedContent.general) {
          throw new Error('Invalid configuration file.');
        }
        const merged = mergeContent(importedContent);
        await saveContent(merged);
        setContent(merged);
        showToast('Configuration imported successfully ❤️');
        return true;
      } catch (err) {
        showToast(err.message || 'Could not import configuration file.', 'error');
        return false;
      }
    },
    [showToast]
  );

  const openAdmin = useCallback((tab = 'general') => {
    setAdminInitialTab(tab);
    setIsAdminOpen(true);
  }, []);

  const closeAdmin = useCallback(() => {
    setIsAdminOpen(false);
  }, []);

  const value = {
    content,
    isLoaded,
    updateContent,
    isAdminOpen,
    adminInitialTab,
    openAdmin,
    closeAdmin,
    isUnlocked,
    unlockSite,
    toast,
    showToast,
    resetAllContent,
    exportConfig,
    importConfig,
    music: {
      track: musicTrack,
      isPlaying,
      isMuted,
      volume,
      progress,
      duration,
      currentTime,
      playMusic,
      pauseMusic,
      togglePlay,
      toggleMute,
      setVolume,
      seekMusic,
      uploadMusicFile,
      deleteMusicFile,
    },
  };

  return (
    <SiteContext.Provider value={value}>
      <audio
        ref={audioRef}
        src={musicTrack?.url || undefined}
        loop
        preload="metadata"
        onTimeUpdate={() => {
          const el = audioRef.current;
          if (!el || !el.duration) return;
          setCurrentTime(el.currentTime);
          setDuration(el.duration);
          setProgress((el.currentTime / el.duration) * 100);
        }}
        onLoadedMetadata={() => {
          const el = audioRef.current;
          if (el && el.duration) setDuration(el.duration);
        }}
        onEnded={() => setIsPlaying(false)}
      />
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite must be used inside SiteProvider');
  }
  return ctx;
}
