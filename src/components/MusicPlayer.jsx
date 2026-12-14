import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  ChevronUp,
  Music,
  Pause,
  Play,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';

function formatTime(sec) {
  if (!sec || !Number.isFinite(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function MusicPlayer() {
  const { music } = useSite();
  const [expanded, setExpanded] = useState(false);
  const fileInputRef = useRef(null);

  const trackLabel = music.track?.name || 'Romantic Music Box';

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      await music.uploadMusicFile(file);
    }
    e.target.value = '';
  };

  return (
    <aside className="music-dock" aria-label="Background music player">
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*,.mp3,.wav,.ogg,.m4a"
        onChange={handleFileChange}
        className="visually-hidden"
        aria-label="Upload background MP3 song"
      />

      <AnimatePresence mode="wait">
        {!expanded ? (
          <motion.div
            key="pill"
            className="music-pill"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
          >
            <button
              type="button"
              className="icon-btn"
              style={{ width: 34, height: 34 }}
              onClick={music.togglePlay}
              aria-label={music.isPlaying ? 'Pause music' : 'Play music'}
              title={music.isPlaying ? 'Pause' : 'Play'}
            >
              {music.isPlaying ? <Pause size={15} /> : <Play size={15} />}
            </button>

            <button
              type="button"
              onClick={() => setExpanded(true)}
              aria-label="Expand music player controls"
              style={{
                background: 'none',
                border: 0,
                padding: '2px 4px',
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                textAlign: 'left',
              }}
            >
              <Music size={15} color="#C58B83" aria-hidden="true" />
              <span
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  maxWidth: 130,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {trackLabel}
              </span>
              <ChevronUp size={15} color="#6D5266" aria-hidden="true" />
            </button>

            <button
              type="button"
              className="icon-btn"
              style={{ width: 32, height: 32 }}
              onClick={music.toggleMute}
              aria-label={music.isMuted ? 'Unmute music' : 'Mute music'}
              title={music.isMuted ? 'Unmute' : 'Mute'}
            >
              {music.isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="panel"
            className="music-expanded"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                marginBottom: 10,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                <span
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #F8DDE5, #EFA9BC)',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Music size={16} color="#493344" aria-hidden="true" />
                </span>
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: '0.86rem',
                      fontWeight: 600,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {trackLabel}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--plum-soft)' }}>
                    {music.track ? 'Saved in this browser' : 'Built-in soft melody · Upload MP3'}
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="icon-btn"
                style={{ width: 30, height: 30 }}
                onClick={() => setExpanded(false)}
                aria-label="Minimize music player"
              >
                <ChevronDown size={15} />
              </button>
            </div>

            {/* Progress bar */}
            <div style={{ marginBottom: 10 }}>
              <input
                type="range"
                min={0}
                max={100}
                value={Number.isFinite(music.progress) ? music.progress : 0}
                onChange={(e) => music.seekMusic(Number(e.target.value))}
                disabled={!music.track || !music.duration}
                aria-label="Music playback progress"
                style={{ width: '100%', accentColor: '#C58B83' }}
              />
              {music.track && (
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.72rem',
                    color: 'var(--plum-soft)',
                  }}
                >
                  <span>{formatTime(music.currentTime)}</span>
                  <span>{formatTime(music.duration)}</span>
                </div>
              )}
            </div>

            {/* Playback & Volume Controls */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                marginBottom: 12,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={music.togglePlay}
                  aria-label={music.isPlaying ? 'Pause music' : 'Play music'}
                >
                  {music.isPlaying ? <Pause size={15} /> : <Play size={15} />}
                  <span>{music.isPlaying ? 'Pause' : 'Play'}</span>
                </button>

                <button
                  type="button"
                  className="icon-btn"
                  style={{ width: 36, height: 36 }}
                  onClick={music.toggleMute}
                  aria-label={music.isMuted ? 'Unmute' : 'Mute'}
                >
                  {music.isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                </button>
              </div>

              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={music.volume}
                onChange={(e) => music.setVolume(Number(e.target.value))}
                aria-label="Music volume"
                style={{ width: 82, accentColor: '#493344' }}
              />
            </div>

            {/* Upload / Remove Custom MP3 */}
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ flex: 1 }}
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={14} aria-hidden="true" />
                <span>{music.track ? 'Change MP3' : 'Upload MP3'}</span>
              </button>

              {music.track && (
                <button
                  type="button"
                  className="icon-btn"
                  style={{ width: 38, height: 38 }}
                  onClick={music.deleteMusicFile}
                  aria-label="Remove uploaded MP3"
                  title="Remove MP3"
                >
                  <Trash2 size={15} color="#a4283b" />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
}
