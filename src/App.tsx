import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Flame, 
  ArrowRight, 
  Sparkles, 
  ShieldAlert, 
  HelpCircle, 
  Disc, 
  Music, 
  Waves,
  CornerRightDown,
  Terminal,
  Radio
} from 'lucide-react';
import * as Icons from 'lucide-react';

import { ARTISTS_DATA, SERVICES_DATA } from './data';
import { Track } from './types';
import AudioPlayer from './components/AudioPlayer';
import ArtistShowcase from './components/ArtistShowcase';
import DemoSubmissionPortal from './components/DemoSubmission';

// Compile all tracks globally for player controls index
const ALL_TRACKS: Track[] = ARTISTS_DATA.flatMap((artist) => artist.tracks);

// Simulate floating wood embers for high-end aesthetic depth
interface Ember {
  id: number;
  size: number;
  left: string;
  delay: string;
  duration: string;
}

export default function App() {
  const [activeTrack, setActiveTrack] = useState<Track>(ALL_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [selectedArtistId, setSelectedArtistId] = useState<string>(ARTISTS_DATA[0].id);
  const [embers, setEmbers] = useState<Ember[]>([]);

  // Seed ember positions on load
  useEffect(() => {
    const list: Ember[] = Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      size: Math.random() * 4 + 2,
      left: `${Math.random() * 95}%`,
      delay: `${Math.random() * 6}s`,
      duration: `${4 + Math.random() * 5}s`
    }));
    setEmbers(list);
  }, []);

  const handlePlayPauseToggle = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNextTrack = () => {
    const currentIndex = ALL_TRACKS.findIndex((t) => t.id === activeTrack.id);
    const nextTrack = ALL_TRACKS[(currentIndex + 1) % ALL_TRACKS.length];
    handleSelectTrack(nextTrack);
  };

  const handlePrevTrack = () => {
    const currentIndex = ALL_TRACKS.findIndex((t) => t.id === activeTrack.id);
    const prevTrack = ALL_TRACKS[(currentIndex - 1 + ALL_TRACKS.length) % ALL_TRACKS.length];
    handleSelectTrack(prevTrack);
  };

  const handleSelectTrack = (track: Track) => {
    setActiveTrack(track);
    // Find owning artist and focus bio showcase automatically to link elements
    const parentArtist = ARTISTS_DATA.find((a) => a.tracks.some((t) => t.id === track.id));
    if (parentArtist) {
      setSelectedArtistId(parentArtist.id);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen mesh-bg text-neutral-200 selection:bg-brand selection:text-black ash-overlay relative pb-12">
      
      {/* BACKGROUND PARTICLES: Floating Ember Charcoal Overlay */}
      <div className="absolute inset-x-0 top-0 h-[750px] overflow-hidden pointer-events-none z-10 select-none">
        {embers.map((emb) => (
          <span
            key={emb.id}
            style={{
              width: `${emb.size}px`,
              height: `${emb.size}px`,
              left: emb.left,
              animationDelay: emb.delay,
              animationDuration: emb.duration,
            }}
            className="absolute bottom-0 bg-linear-to-t from-brand to-amber-400 rounded-full opacity-30 animate-[float-up_infinite_linear]"
          />
        ))}
      </div>

      <style>{`
        @keyframes float-up {
          0% {
            transform: translateY(0) scale(1) rotate(0deg);
            opacity: 0;
          }
          10.5% {
            opacity: 0.45;
          }
          90% {
            opacity: 0.45;
          }
          100% {
            transform: translateY(-750px) scale(0.6) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>

      {/* HEADER HERO AREA */}
      <header className="relative h-[480px] md:h-[580px] w-full flex flex-col justify-between overflow-hidden border-b border-neutral-800">
        
        {/* Banner Image backing loaded with our custom high contrast AI generated theme */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/src/assets/images/ashwood_hero_banner_1782157224087.jpg" 
            alt="Ashwood Records Header backing" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35 scale-102 filter blur-[1px]"
          />
          {/* Subtle vignette masking elements */}
          <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-neutral-950/70 to-neutral-950/20" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-neutral-950 to-transparent" />
        </div>

        {/* Top bar controls */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center glass-panel rounded-2xl mt-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('about-us')}>
            <div className="bg-brand text-black p-1.5 rounded-lg font-bold shadow-lg shadow-brand/20">
              <Flame size={18} fill="currentColor" />
            </div>
            <span className="font-display font-black tracking-widest text-sm text-white uppercase accent-glow">ASHWOOD</span>
          </div>
          
          <nav className="hidden sm:flex items-center gap-6 font-mono text-xs tracking-wider uppercase text-neutral-400">
            <button onClick={() => scrollToSection('about-us')} className="hover:text-white cursor-pointer transition">ABOUT</button>
            <button onClick={() => scrollToSection('roster-headline')} className="hover:text-white cursor-pointer transition">ROSTER</button>
            <button onClick={() => scrollToSection('services-headline')} className="hover:text-white cursor-pointer transition">SERVICES</button>
            <button onClick={() => scrollToSection('join-headline')} className="hover:text-white cursor-pointer transition text-brand">JOIN LABEL</button>
          </nav>
        </div>

        {/* Central hero statement exactly matching html layout instructions */}
        <div className="relative z-20 w-full max-w-4xl mx-auto px-6 text-center space-y-6 select-none my-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <div className="inline-flex items-center gap-1.5 border border-brand/30 bg-brand/10 text-brand px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase font-bold">
              <Radio size={12} className="animate-pulse" /> INDEPENDENT • UNFILTERED • UNSTOPPABLE
            </div>

            <h1 className="text-5xl md:text-7xl font-display font-black tracking-tight text-white uppercase pt-1 accent-glow">
              ASHWOOD RECORDS
            </h1>
            
            <p className="text-sm md:text-lg tracking-wide text-neutral-300 font-sans max-w-2xl mx-auto leading-relaxed">
              Where raw sound grows into something unstoppable.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="pt-2 flex justify-center gap-4"
          >
            <button 
              onClick={() => scrollToSection('player-anchor')} 
              className="cursor-pointer bg-brand hover:bg-brand-hover text-black font-display font-bold text-xs tracking-wider uppercase px-6 py-3 rounded-lg flex items-center gap-1 transition shadow-lg shadow-brand/20"
            >
              LAUNCH MONITOR PLAYER <ArrowRight size={14} />
            </button>
            <button 
              onClick={() => scrollToSection('join-headline')} 
              className="cursor-pointer border border-white/10 hover:border-white/20 text-neutral-300 hover:text-white font-display font-bold text-xs tracking-wider uppercase px-6 py-3 rounded-lg transition-all"
            >
              SUBMIT DEMO
            </button>
          </motion.div>
        </div>

        {/* Bottom micro metadata info overlay */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 py-4 flex justify-between text-[11px] font-mono text-neutral-500 items-end">
          <div className="flex gap-4">
            <span>DESIGN: // INDIE_PULSE_CRAFT</span>
            <span>EDITION: // 2026_COLLECTIVE</span>
          </div>
          <div className="animate-bounce">
            <CornerRightDown size={14} className="text-brand" />
          </div>
        </div>
      </header>

      {/* CORE FRAMEWORK WRAPPER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 space-y-24 mt-16 md:mt-24">
        
        {/* INTRO GRID: ABOUT US & OUR MISSION */}
        <section id="about-us" className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch relative">
          <div className="absolute -top-16" id="player-anchor" /> {/* Anchor adjustment */}
          
          {/* About us frame */}
          <div className="glass-panel p-8 rounded-2xl flex flex-col justify-between space-y-6 hover:border-white/10 hover:shadow-orange-500/5 shadow-2xl transition duration-300">
            <div className="space-y-4">
              <span className="font-mono text-xs text-brand font-bold block">{`// OUR CONTEXT`}</span>
              <h2 className="text-3xl font-display font-bold tracking-tight text-white accent-glow">About Us</h2>
              <p className="text-sm text-neutral-350 leading-relaxed font-sans">
                Ashwood Records is an independent label built for artists who refuse to be boxed in. 
                We focus on raw emotion, heavy sound, and authentic storytelling. 
                From nu‑metal to dark rap to grunge‑inspired alternative, we grow music that hits hard and stays real.
              </p>
            </div>
            <div className="border-t border-white/5 pt-4 flex justify-between font-mono text-[10px] text-neutral-500 font-bold">
              <span>RAW STORIES ONLY</span>
              <span>EST. 2026 // ESTABLISHING</span>
            </div>
          </div>

          {/* Mission Statement Frame */}
          <div className="glass-panel p-8 rounded-2xl flex flex-col justify-between space-y-6 hover:border-white/10 hover:shadow-orange-500/5 shadow-2xl transition duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand/5 blur-3xl rounded-full" />
            <div className="space-y-4">
              <span className="font-mono text-xs text-brand font-bold block">{`// OUR COMMITMENT`}</span>
              <h2 className="text-3xl font-display font-bold tracking-tight text-white accent-glow">Our Mission</h2>
              <p className="text-sm text-neutral-350 leading-relaxed font-sans">
                We don’t chase trends. We build artists. 
                Ashwood Records stands for creative freedom, zero gatekeeping, and a community where every voice matters. 
                If it’s loud, honest, and unforgettable — it belongs here.
              </p>
            </div>
            <div className="border-t border-white/5 pt-4 flex justify-between font-mono text-[10px] text-neutral-500 font-bold">
              <span>ZERO GATEKEEPING</span>
              <span>100% ARTIST PRIVILEGES</span>
            </div>
          </div>
        </section>

        {/* AUDIO HUD WORKSPACE: Synthesized Sound Player and Active Wave */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-brand uppercase tracking-widest block font-bold">SONIC STREAM</span>
              <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight text-white uppercase mt-1 accent-glow">MIXER MONITOR DESK</h2>
            </div>
            <p className="text-xs font-mono text-neutral-500 max-w-sm md:text-right leading-normal">
              Click play below to synthesize real, lo-fi atmospheric genre soundscapes via physical osc/gain oscillators.
            </p>
          </div>

          <AudioPlayer
            activeTrack={activeTrack}
            isPlaying={isPlaying}
            onPlayPauseToggle={handlePlayPauseToggle}
            onNextTrack={handleNextTrack}
            onPrevTrack={handlePrevTrack}
            tracks={ALL_TRACKS}
            onSelectTrack={handleSelectTrack}
          />
        </section>

        {/* ARTIST DECK SHOWCASE */}
        <section className="space-y-6">
          <span className="absolute -top-16" id="roster-headline" />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-4">
            <div>
              <span className="font-mono text-xs text-brand uppercase tracking-widest block font-bold">ROSTER GROUPS</span>
              <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight text-white uppercase mt-1 accent-glow">THE SIGNED CREATIVE VOICES</h2>
            </div>
            <p className="text-xs text-neutral-400 font-sans max-w-xs md:text-right">
              Explore custom discographies of our roster. Select an artist to review details and load items directly into our master mixer player.
            </p>
          </div>

          <ArtistShowcase
            selectedArtistId={selectedArtistId}
            onSelectArtist={setSelectedArtistId}
            activeTrack={activeTrack}
            isPlaying={isPlaying}
            onSelectTrack={handleSelectTrack}
            onPlayPauseToggle={handlePlayPauseToggle}
          />
        </section>

        {/* SERVICES DISCOVERY GRID */}
        <section className="space-y-8">
          <span className="absolute -top-16" id="services-headline" />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-brand uppercase tracking-widest block font-bold">OUR UTILITIES</span>
              <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight text-white uppercase mt-1 accent-glow">SERVICES & DEVELOPMENTS</h2>
            </div>
            <p className="text-xs font-mono text-neutral-500 max-w-xs md:text-right">
              We operate as a dynamic operational utility house. From raw recordings to distributed masters.
            </p>
          </div>

          {/* Interactive hover cards mapping the 6 requested services details */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service) => {
              // Extract icon dynamically
              const IconComponent = (Icons as any)[service.iconName] || Icons.HelpCircle;
              
              return (
                <div
                  key={service.id}
                  className="glass-panel p-6 rounded-xl hover:border-brand/40 hover:bg-white/[0.05] hover:shadow-brand/5 shadow-xl transition-all duration-300 space-y-4 group flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 bg-brand/10 border border-brand/20 text-brand rounded-lg flex items-center justify-center group-hover:scale-105 group-hover:bg-brand group-hover:text-black transition duration-300">
                      <IconComponent size={20} />
                    </div>
                    <h3 className="text-lg font-display font-bold text-white tracking-tight">{service.name}</h3>
                    <p className="text-xs text-neutral-400 font-sans leading-relaxed">{service.shortDesc}</p>
                  </div>

                  <div className="space-y-2.5 pt-4 border-t border-white/5">
                    <span className="text-[9px] font-mono text-neutral-500 block uppercase font-bold tracking-wider">UTILITIES PACKAGE DETAILS</span>
                    <ul className="space-y-1.5 text-[11px] text-neutral-400 font-sans">
                      {service.details.map((det, index) => (
                        <li key={index} className="flex gap-2 items-start">
                          <span className="text-brand font-mono select-none mt-0.5">•</span>
                          <span>{det}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* JOIN ASHWOOD: Contact & interactive DEMO SUBMISSION BOX */}
        <section className="space-y-8">
          <span className="absolute -top-16" id="join-headline" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Context Left Panel (Col 1-5) */}
            <div className="lg:col-span-5 glass-panel rounded-2xl p-8 flex flex-col justify-between space-y-8 hover:border-white/10 shadow-2xl transition duration-350 relative overflow-hidden">
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-brand/5 blur-3xl rounded-full" />
              
              <div className="space-y-4">
                <span className="font-mono text-xs text-brand uppercase tracking-widest block font-bold">JOIN ASHWOOD</span>
                <h2 className="text-3xl font-display font-black tracking-tight text-white uppercase accent-glow">SUBMIT YOUR DEMO</h2>
                <div className="h-0.5 w-12 bg-brand rounded" />
                
                <p className="text-sm text-neutral-350 leading-relaxed font-sans pt-2">
                  Whether you're a solo artist, producer, or band, Ashwood Records is open to creators who want to grow. 
                  Send demos, links, or project ideas to our contact page.
                </p>
                <p className="text-xs text-neutral-400 font-sans leading-relaxed">
                  We review every deposition within 7 business days. Submit via audio files or include cloud streaming URLs directly through our spectral monitor box on the right.
                </p>
              </div>

              <div className="border-t border-white/5 pt-6 space-y-4 text-xs font-mono">
                <div className="flex justify-between items-center bg-black/35 p-3 rounded-lg border border-white/5">
                  <span className="text-neutral-500 font-semibold">GENERAL INFO:</span>
                  <span className="text-neutral-350">info@ashwoodrecords.com</span>
                </div>
                <div className="flex justify-between items-center bg-black/35 p-3 rounded-lg border border-white/5">
                  <span className="text-neutral-500 font-semibold">A&R OFFICE:</span>
                  <span className="text-neutral-350 font-bold text-brand">DEMO_DEPOSITION_BOX</span>
                </div>
              </div>
            </div>

            {/* Interactive Demo Portal (Col 6-12) */}
            <div className="lg:col-span-7">
              <DemoSubmissionPortal />
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER - EXACTLY CONFORMING TO HTML SPECIFICATIONS */}
      <footer className="mt-32 max-w-7xl mx-auto px-6 pt-12 border-t border-white/5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 text-xs text-neutral-500 font-mono uppercase tracking-wider select-none text-center md:text-left">
          <div className="flex items-center gap-2">
            <Flame size={14} className="text-brand" />
            <span className="text-neutral-400 font-bold">ASHWOOD RECORDS © 2026</span>
          </div>
          <p>
            Ashwood Records © 2026 — Independent. Unfiltered. Unstoppable.
          </p>
          <div className="flex gap-4">
            <span className="text-neutral-600 block sm:inline">PREVIEW CONTAINER ID // 3000</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
