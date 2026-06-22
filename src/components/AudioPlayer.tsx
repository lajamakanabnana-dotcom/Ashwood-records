import React, { useEffect, useState, useRef } from 'react';
import { Track } from '../types';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Eye, Radio, Sparkles } from 'lucide-react';

interface AudioPlayerProps {
  activeTrack: Track;
  isPlaying: boolean;
  onPlayPauseToggle: () => void;
  onNextTrack: () => void;
  onPrevTrack: () => void;
  tracks: Track[];
  onSelectTrack: (track: Track) => void;
}

export default function AudioPlayer({
  activeTrack,
  isPlaying,
  onPlayPauseToggle,
  onNextTrack,
  onPrevTrack,
  tracks,
  onSelectTrack
}: AudioPlayerProps) {
  const [volume, setVolume] = useState<number>(0.6);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [elapsed, setElapsed] = useState<number>(0);
  const [animatedHeights, setAnimatedHeights] = useState<number[]>(activeTrack.waveform);
  
  const timerRef = useRef<number | null>(null);
  const visualizerIntervalRef = useRef<number | null>(null);

  // Sync internal volume parameter to synth
  useEffect(() => {
    const gainNode = (window as any).__ashwood_gain;
    if (gainNode) {
      gainNode.gain.setValueAtTime(isMuted ? 0 : volume * 0.12, (window as any).__ashwood_audio_ctx?.currentTime || 0);
    }
  }, [volume, isMuted]);

  // Audio synthisizer triggers
  useEffect(() => {
    if (isPlaying) {
      // Trigger Web Audio synth
      playSynthTone(activeTrack, isMuted ? 0 : volume);
      
      // Start timeline counter
      setElapsed((prev) => (prev >= parseDuration(activeTrack.duration) ? 0 : prev));
      timerRef.current = window.setInterval(() => {
        setElapsed((prev) => {
          const maxSec = parseDuration(activeTrack.duration);
          if (prev >= maxSec) {
            onNextTrack();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);

      // Bounce the visualizer waveform
      visualizerIntervalRef.current = window.setInterval(() => {
        setAnimatedHeights(() => 
          activeTrack.waveform.map(val => {
            const jitter = (Math.random() - 0.5) * 35;
            return Math.max(15, Math.min(100, Math.round(val + jitter)));
          })
        );
      }, 120);

    } else {
      stopSynthTone();
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (visualizerIntervalRef.current) {
        clearInterval(visualizerIntervalRef.current);
        visualizerIntervalRef.current = null;
      }
      // Reset waveform to default static values
      setAnimatedHeights(activeTrack.waveform);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (visualizerIntervalRef.current) clearInterval(visualizerIntervalRef.current);
    };
  }, [isPlaying, activeTrack.id]);

  // Handle activeTrack change reset
  useEffect(() => {
    setElapsed(0);
    setAnimatedHeights(activeTrack.waveform);
  }, [activeTrack.id]);

  const parseDuration = (dur: string): number => {
    const parts = dur.split(':');
    return parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
  };

  const formatTime = (secs: number): string => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const playSynthTone = (track: Track, vol: number) => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      
      stopSynthTone();

      const context = new AudioContextClass();
      const osc1 = context.createOscillator();
      const osc2 = context.createOscillator();
      const filter = context.createBiquadFilter();
      const gain = context.createGain();

      // Synthesize specific waves depending on genre
      if (track.genre.includes('Industrial') || track.genre.includes('Metal')) {
        // Deep raw distorted rumble
        osc1.type = 'sawtooth';
        osc2.type = 'triangle';
        osc1.frequency.value = 65.41; // C2 (low sub heavy)
        osc2.frequency.value = 65.99; // slightly detuned
        filter.type = 'lowpass';
        filter.frequency.value = 350;
      } else if (track.genre.includes('Rap') || track.genre.includes('Phonk')) {
        // Sub-bass heavy 808 with sliding sine waves
        osc1.type = 'sine';
        osc2.type = 'triangle';
        osc1.frequency.value = 55.00; // A1
        osc2.frequency.value = 110.00; // A2 (fifth harmonics)
        filter.type = 'lowpass';
        filter.frequency.value = 180;
      } else {
        // Alternative retro warm fuzzy feedback
        osc1.type = 'triangle';
        osc2.type = 'sawtooth';
        osc1.frequency.value = 73.42; // D2
        osc2.frequency.value = 146.83; // D3 octave
        filter.type = 'lowpass';
        filter.frequency.value = 500;
      }

      gain.gain.value = vol * 0.12;

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(context.destination);

      osc1.start();
      osc2.start();

      (window as any).__ashwood_audio_ctx = context;
      (window as any).__ashwood_oscillators = [osc1, osc2];
      (window as any).__ashwood_gain = gain;
    } catch (e) {
      console.warn('Web Audio failure:', e);
    }
  };

  const stopSynthTone = () => {
    try {
      if ((window as any).__ashwood_oscillators) {
        (window as any).__ashwood_oscillators.forEach((osc: any) => {
          try { osc.stop(); } catch (err) {}
        });
        (window as any).__ashwood_oscillators = null;
      }
      if ((window as any).__ashwood_audio_ctx) {
        const ctx = (window as any).__ashwood_audio_ctx;
        if (ctx.state !== 'closed') {
          ctx.close();
        }
        (window as any)._ashwood_audio_ctx = null;
      }
    } catch (e) {
      console.error(e);
    }
  };

  const progressPercent = (elapsed / parseDuration(activeTrack.duration)) * 100;

  const handleProgressBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const ratio = Math.min(1, Math.max(0, clickX / width));
    const totalSecs = parseDuration(activeTrack.duration);
    setElapsed(Math.round(ratio * totalSecs));
  };

  return (
    <div 
      id="ashwood-player-wrapper"
      className="glass-panel rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden"
    >
      {/* Background neon vibe glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand/5 blur-3xl rounded-full" />
      <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-brand/5 blur-3xl rounded-full" />

      {/* Header status bar */}
      <div className="flex flex-wrap items-center justify-between border-b border-white/5 pb-4 mb-6 text-xs font-mono text-neutral-400 gap-2">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-brand animate-pulse' : 'bg-neutral-700'}`} />
          <span className="uppercase tracking-wider">{isPlaying ? 'MONITORING: OUTPUT_STREAM' : 'MONITORING: IDLE'}</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-neutral-500">FORMAT: <strong className="text-neutral-300">RAW_TS_ANALOG</strong></span>
          <span className="hidden sm:block text-neutral-500">SAMPLE FREQ: <strong className="text-neutral-300">44.1 KHZ</strong></span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Playback specifications details (Col 1-3) */}
        <div className="lg:col-span-4 border border-white/5 bg-white/[0.02] p-4 rounded-xl font-mono text-xs text-neutral-400 relative h-full flex flex-col justify-between min-h-[160px]">
          <div className="space-y-2">
            <div className="flex justify-between border-b border-neutral-900 pb-1.5">
              <span>ARTIST:</span>
              <span className="text-neutral-200 font-semibold">{activeTrack.artist}</span>
            </div>
            <div className="flex justify-between border-b border-neutral-900 pb-1.5">
              <span>RELEASE:</span>
              <span className="text-neutral-400 italic">{activeTrack.genre} spec.</span>
            </div>
            <div className="flex justify-between border-b border-neutral-900 pb-1.5">
              <span>GENRE:</span>
              <span className="text-brand font-semibold uppercase text-[10px]">{activeTrack.genre}</span>
            </div>
            <div className="flex justify-between border-b border-neutral-900 pb-1.5">
              <span>TEMPO:</span>
              <span className="text-neutral-200">{activeTrack.tempo}</span>
            </div>
            <div className="flex justify-between">
              <span>SONIC KEY:</span>
              <span className="text-amber-500 tracking-wider font-bold">{activeTrack.key}</span>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-neutral-500">
            <span className="flex items-center gap-1"><Radio size={12} className="text-brand animate-pulse" /> SYNTH ENGINE ACTIVE</span>
            <span className="flex items-center gap-1 text-[10px]"><Sparkles size={11} className="text-neutral-400" /> WebAudio API</span>
          </div>
        </div>

        {/* Dynamic Display, wave, and controls (Col 4-12) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-widest text-brand font-semibold mb-1">
                CURRENT SELECTION
              </p>
              <h3 className="text-2xl font-display font-bold text-white tracking-tight accent-glow">
                {activeTrack.title}
              </h3>
              <p className="text-sm text-neutral-400 font-sans">
                by {activeTrack.artist}
              </p>
            </div>

            <div className="font-mono text-3xl font-black text-neutral-400 bg-black/40 px-3 py-1.5 rounded-lg border border-white/5">
              <span className="text-brand accent-glow">{formatTime(elapsed)}</span>
              <span className="text-neutral-600"> / {activeTrack.duration}</span>
            </div>
          </div>

          {/* Interactive animated Soundwave Visualizer */}
          <div className="bg-black/30 border border-white/5 p-4 rounded-xl relative">
            <div className="absolute inset-x-0 top-1/2 h-px bg-white/5 z-0" />
            <div className="flex items-end justify-between h-20 gap-[2px] md:gap-[3px] relative z-10">
              {animatedHeights.map((height, idx) => {
                const active = progressPercent > (idx / animatedHeights.length) * 100;
                return (
                  <div
                    key={idx}
                    style={{ height: `${height}%` }}
                    className={`w-full rounded-t-[1px] transition-all duration-150 ${
                      active 
                        ? (isPlaying ? 'bg-brand shadow-[0_0_12px_rgba(242,125,38,0.6)]' : 'bg-brand/80') 
                        : 'bg-neutral-800 hover:bg-neutral-700'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Dynamic Progress Timeline Bar */}
          <div 
            className="h-2 rounded-full bg-black/40 border border-white/5 cursor-pointer overflow-hidden relative"
            onClick={handleProgressBarClick}
          >
            <div 
              style={{ width: `${progressPercent}%` }}
              className="h-full bg-linear-to-r from-brand to-amber-500 transition-all duration-150 relative"
            >
              <div className="absolute right-0 top-0 w-2 h-full bg-white shadow-xl animate-ping" />
            </div>
          </div>

          {/* Player controls */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button 
                onClick={onPrevTrack}
                title="Previous Track"
                className="p-2.5 rounded-full bg-black/40 border border-white/5 hover:border-white/15 hover:text-white transition duration-200 cursor-pointer"
              >
                <SkipBack size={18} />
              </button>

              <button 
                onClick={onPlayPauseToggle}
                title={isPlaying ? 'Pause' : 'Play Synthesized Demonstration'}
                className="p-4 rounded-full bg-brand text-black hover:bg-brand-hover font-bold transition duration-200 cursor-pointer shadow-lg shadow-brand/20 active:scale-95"
              >
                {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-0.5" />}
              </button>

              <button 
                onClick={onNextTrack}
                title="Next Track"
                className="p-2.5 rounded-full bg-black/40 border border-white/5 hover:border-white/15 hover:text-white transition duration-200 cursor-pointer"
              >
                <SkipForward size={18} />
              </button>
            </div>

            {/* Volume feedback loop */}
            <div className="flex items-center gap-2 border border-white/5 bg-black/40 px-4 py-2.5 rounded-xl text-neutral-400">
              <button 
                onClick={() => setIsMuted(!isMuted)}
                className="hover:text-white transition cursor-pointer"
              >
                {isMuted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
              <input 
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  setVolume(parseFloat(e.target.value));
                  if (isMuted) setIsMuted(false);
                }}
                className="w-20 md:w-24 h-1 bg-neutral-850 rounded-lg appearance-none cursor-pointer accent-brand"
              />
              <span className="font-mono text-[10px] w-6">{isMuted ? 'MUTE' : `${Math.round(volume * 100)}%`}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Playlist selections tab inside audio hub */}
      <div className="mt-8 pt-6 border-t border-white/5">
        <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-3 flex items-center gap-1.5">
          <Eye size={12} className="text-brand" /> CURATED ROSTER STREAMS
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {tracks.map((t) => {
            const isSelf = t.id === activeTrack.id;
            return (
              <button
                key={t.id}
                onClick={() => onSelectTrack(t)}
                className={`flex items-center justify-between p-3 rounded-lg border text-left text-xs transition duration-200 cursor-pointer ${
                  isSelf 
                    ? 'bg-brand/10 border-brand/30 text-white' 
                    : 'bg-black/35 border-white/5 text-neutral-400 hover:border-white/10 hover:bg-white/[0.04]'
                }`}
              >
                <div>
                  <p className={`font-semibold ${isSelf ? 'text-brand' : 'text-neutral-300'}`}>{t.title}</p>
                  <p className="text-[10px] text-neutral-500 font-mono italic">{t.artist}</p>
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] text-neutral-500">
                  <span>{t.duration}</span>
                  {isSelf && isPlaying && <span className="w-1.5 h-1.5 rounded-full bg-brand animate-ping" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
