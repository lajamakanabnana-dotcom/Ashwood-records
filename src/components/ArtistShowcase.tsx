import React from 'react';
import { Artist, Track } from '../types';
import { ARTISTS_DATA } from '../data';
import { Disc, Play, Instagram, Music, ChevronDown, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ArtistShowcaseProps {
  selectedArtistId: string;
  onSelectArtist: (artistId: string) => void;
  activeTrack: Track;
  isPlaying: boolean;
  onSelectTrack: (track: Track) => void;
  onPlayPauseToggle: () => void;
}

export default function ArtistShowcase({
  selectedArtistId,
  onSelectArtist,
  activeTrack,
  isPlaying,
  onSelectTrack,
  onPlayPauseToggle
}: ArtistShowcaseProps) {
  const currentArtist = ARTISTS_DATA.find((a) => a.id === selectedArtistId) || ARTISTS_DATA[0];

  return (
    <div id="artist-roster-section" className="space-y-8">
      {/* Three Columns Artist Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ARTISTS_DATA.map((artist) => {
          const isSelected = artist.id === selectedArtistId;
          const containsActive = artist.tracks.some((t) => t.id === activeTrack.id);
          
          return (
            <div
              key={artist.id}
              onClick={() => onSelectArtist(artist.id)}
              className={`group relative overflow-hidden rounded-2xl border text-left cursor-pointer transition-all duration-300 ${
                isSelected
                  ? 'border-brand bg-white/[0.06] shadow-xl shadow-brand/10'
                  : 'glass-panel hover:border-white/15 hover:bg-white/[0.05]'
              }`}
            >
              {/* Outer background gradient texture for extreme high-fidelity aesthetic depth */}
              <div className="absolute inset-0 bg-linear-to-t from-black via-black/80 to-transparent z-10" />
              
              {/* Spinning vinyl record behind cover art in hover wrapper */}
              <div className="h-64 sm:h-72 overflow-hidden relative">
                <img
                  src={artist.albumArt}
                  alt={artist.albumTitle}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Animated visualizer overlay when group has playing track */}
                {containsActive && isPlaying && (
                  <div className="absolute top-4 right-4 z-20 bg-brand text-black px-2.5 py-1 rounded-full text-[9px] font-mono tracking-widest font-bold uppercase flex items-center gap-1.5 shadow-lg">
                    <span className="flex gap-[2px] items-end h-2 w-2.5">
                      <span className="w-[2px] bg-black animate-[pulse_0.6s_infinite_alternate]" style={{ height: '70%' }} />
                      <span className="w-[2px] bg-black animate-[pulse_0.8s_infinite_alternate_0.2s]" style={{ height: '100%' }} />
                      <span className="w-[2px] bg-black animate-[pulse_0.4s_infinite_alternate_0.4s]" style={{ height: '40%' }} />
                    </span>
                    PLAYING
                  </div>
                )}
              </div>

              {/* Title / Description */}
              <div className="p-5 relative z-20 space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-brand font-semibold bg-brand/10 px-2 py-0.5 rounded-sm">
                  {artist.genre}
                </span>
                
                <div>
                  <h3 className="text-xl font-display font-black text-white tracking-tight group-hover:text-brand-hover transition accent-glow">
                    {artist.name}
                  </h3>
                  <p className="text-xs text-neutral-400 mt-1 line-clamp-2">
                    {artist.bio}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/5 flex justify-between items-center text-xs text-neutral-500 group-hover:text-neutral-400 transition">
                  <span className="font-mono text-[10px]">{artist.albumTitle} releases</span>
                  <span className="font-semibold flex items-center gap-1 text-[10px] uppercase font-mono tracking-wider">
                    EXPLORE <ChevronDown size={12} className={`transition-transform duration-300 ${isSelected ? 'rotate-180 text-brand' : ''}`} />
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Expandable bio & release tracklists with physics layout springs */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentArtist.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="glass-panel shadow-2xl rounded-2xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative overflow-hidden"
        >
          {/* Subtle warm ember flare background */}
          <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-brand/25 to-transparent" />

          {/* Left Column: Huge Vinyl Artwork showcase (Col 1-5) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative group mx-auto max-w-[280px] lg:max-w-none">
              {/* Realistic vinyl slide visual overlay under cover art */}
              <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-48 h-48 bg-black/90 rounded-full border border-white/5 flex items-center justify-center -z-10 group-hover:translate-x-6 transition-transform duration-500 ease-out shadow-2xl">
                <div className="w-16 h-16 rounded-full border-2 border-neutral-800 flex items-center justify-center">
                  <div className="w-6 h-6 rounded-full bg-neutral-900 border border-neutral-800" />
                </div>
              </div>

              <div className="rounded-xl overflow-hidden shadow-2xl relative border border-white/10">
                <img
                  src={currentArtist.albumArt}
                  alt={currentArtist.albumTitle}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-square object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <p className="text-[10px] font-mono text-brand uppercase font-bold tracking-widest mb-0.5">EXCLUSIVE LP COVER</p>
                  <h4 className="text-lg font-display font-bold text-white leading-tight">{currentArtist.albumTitle}</h4>
                </div>
              </div>
            </div>

            {/* Social linkages */}
            <div className="flex items-center gap-3 justify-center lg:justify-start">
              {currentArtist.instagram && (
                <a
                  href={currentArtist.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/[0.02] border border-white/5 text-xs text-neutral-400 hover:text-white hover:border-white/15 hover:bg-white/[0.08] transition"
                >
                  <Instagram size={14} />
                  <span>Instagram</span>
                </a>
              )}
              {currentArtist.spotify && (
                <a
                  href={currentArtist.spotify}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/[0.02] border border-white/5 text-xs text-neutral-400 hover:text-white hover:border-white/15 hover:bg-white/[0.08] transition"
                >
                  <Music size={14} className="text-emerald-500" />
                  <span>Spotify Artist Page</span>
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Bio details & interactive Tracklist (Col 6-12) */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-[10px] font-mono text-brand uppercase tracking-widest font-bold">LABEL ARTIST PROFILE</span>
              <h2 className="text-3xl font-display font-black text-white tracking-tight mt-1 accent-glow">{currentArtist.name}</h2>
              <div className="h-0.5 w-12 bg-brand mt-2.5 rounded" />
            </div>

            <p className="text-sm text-neutral-300 leading-relaxed font-sans">
              {currentArtist.bio}
            </p>

            {/* Structured track table */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-400 flex items-center gap-1.5 border-b border-white/5 pb-2">
                <Disc size={13} className="text-brand" /> OFFICIAL AUDIO ROSTER STEMS
              </h4>

              <div className="space-y-2">
                {currentArtist.tracks.map((track, index) => {
                  const isActive = track.id === activeTrack.id;
                  
                  return (
                    <div
                      key={track.id}
                      onClick={() => onSelectTrack(track)}
                      className={`flex flex-wrap items-center justify-between p-3.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-brand/10 border-brand/35 text-white'
                          : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.06] hover:border-white/[0.12]'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-xs text-neutral-500 w-4">0{index + 1}</span>
                        <div>
                          <p className={`text-sm font-bold tracking-tight ${isActive ? 'text-brand' : 'text-neutral-200'}`}>
                            {track.title}
                          </p>
                          <div className="flex gap-x-3 text-[10px] font-mono text-neutral-500 mt-1">
                            <span>{track.tempo}</span>
                            <span>•</span>
                            <span>KEY: <strong className="text-neutral-400">{track.key}</strong></span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 mt-2 sm:mt-0">
                        <span className="font-mono text-xs text-neutral-500">{track.duration}</span>
                        
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectTrack(track);
                            if (!isActive) {
                              // If loading a new track, let's auto transition play
                              setTimeout(() => {
                                if (!isPlaying) onPlayPauseToggle();
                              }, 100);
                            } else {
                              onPlayPauseToggle();
                            }
                          }}
                          className={`p-2 rounded-full cursor-pointer transition ${
                            isActive
                              ? 'bg-brand text-black shadow-lg shadow-brand/10'
                              : 'bg-white/[0.04] text-neutral-400 hover:text-white border border-white/5'
                          }`}
                        >
                          {isActive && isPlaying ? (
                            <span className="flex gap-[1.5px] items-end h-3 w-3 px-0.5">
                              <span className="w-0.5 h-full bg-black animate-[pulse_0.5s_infinite_alternate]" />
                              <span className="w-0.5 h-full bg-black animate-[pulse_0.7s_infinite_alternate_0.1s]" style={{ height: '60%' }} />
                              <span className="w-0.5 h-full bg-black animate-[pulse_0.4s_infinite_alternate_0.2s]" style={{ height: '30%' }} />
                            </span>
                          ) : (
                            <Play size={12} fill="currentColor" className="ml-0.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <div className="pt-2 flex items-center gap-2 text-neutral-500 text-[11px] font-mono">
              <Sparkles size={12} className="text-brand animate-pulse" />
              <span>Loaded profile synchronized directly to main mixer desk uploader.</span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
