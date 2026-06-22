import React, { useState, useEffect } from 'react';
import { DemoSubmission } from '../types';
import { Upload, FileAudio, Trash2, Clock, Send, CheckCircle2, AlertCircle, Terminal, HelpCircle, AudioLines } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SEED_SUBMISSIONS: DemoSubmission[] = [
  {
    id: 'demo-seed-1',
    artistName: 'Iron Thorns',
    trackName: 'Rust and Ruin',
    genre: 'Nu-Metal / Industrial',
    email: 'ironthorns.band@gmail.com',
    pitch: 'Heavy industrial nu-metal groove with harsh verses and clean melodic choruses. Inspired by Vektor State!',
    fileName: 'rust_and_ruin_demo_v2.mp3',
    fileSize: '9.4 MB',
    submittedAt: '2026-06-20 18:32',
    status: 'A&R Review',
    comments: 'Superb snare snap! Chief Designer A&R is testing this in standard club monitors now. Dynamic range holds up well.'
  },
  {
    id: 'demo-seed-2',
    artistName: 'Kali Ghost',
    trackName: 'Static Echo',
    genre: 'Dark Rap / Phonk',
    email: 'kghost@phonksound.ca',
    pitch: 'Chill midnight phonk vibe. Heavy analog synth sub-bass layered with distorted cowbells.',
    fileName: 'static_echo_master_mix.wav',
    fileSize: '36.8 MB',
    submittedAt: '2026-06-18 10:15',
    status: 'Action Required',
    comments: 'Sub-bass cuts off a bit too early during the transition. Vocals are incredibly clean. Clean up the outro fade and resubmit!'
  }
];

export default function DemoSubmissionPortal() {
  const [submissions, setSubmissions] = useState<DemoSubmission[]>([]);
  const [artistName, setArtistName] = useState('');
  const [trackName, setTrackName] = useState('');
  const [genre, setGenre] = useState('Nu-Metal / Industrial');
  const [email, setEmail] = useState('');
  const [pitch, setPitch] = useState('');
  const [demoLink, setDemoLink] = useState('');
  
  // Drag and Drop simulation state
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<{ name: string; size: string } | null>(null);
  
  // A&R Analysis sequence simulation state
  const [analysisLogs, setAnalysisLogs] = useState<string[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeTab, setActiveTab ] = useState<'submit' | 'history'>('submit');
  
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Load submissions from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('ashwood_demos');
      if (saved) {
        setSubmissions(JSON.parse(saved));
      } else {
        localStorage.setItem('ashwood_demos', JSON.stringify(SEED_SUBMISSIONS));
        setSubmissions(SEED_SUBMISSIONS);
      }
    } catch (e) {
      setSubmissions(SEED_SUBMISSIONS);
    }
  }, []);

  const saveSubmissions = (updated: DemoSubmission[]) => {
    try {
      localStorage.setItem('ashwood_demos', JSON.stringify(updated));
      setSubmissions(updated);
    } catch (e) {
      console.error('LocalStorage save failed', e);
    }
  };

  // Drag and Drop Event handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('audio/') || file.name.endsWith('.mp3') || file.name.endsWith('.wav') || file.name.endsWith('.ogg') || file.name.endsWith('.flac')) {
        const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
        setUploadedFile({
          name: file.name,
          size: `${sizeMb} MB`
        });
      } else {
        alert('Invalid file format. Please drop audio files (.mp3, .wav, .flac).');
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
      setUploadedFile({
        name: file.name,
        size: `${sizeMb} MB`
      });
    }
  };

  const handleManualUploadSimulate = () => {
    const randomTrackNames = [
      'subterranean_friction_mix.wav',
      'heavier_than_lead_v4.mp3',
      'coastal_decay_rehearsal.flac',
      'smoke_signals_unfinished.wav',
      'broken_reverb_ambient.mp3'
    ];
    const chosenName = randomTrackNames[Math.floor(Math.random() * randomTrackNames.length)];
    const randomSize = (5 + Math.random() * 32).toFixed(1);
    setUploadedFile({
      name: chosenName,
      size: `${randomSize} MB`
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!artistName || !trackName || !email || (!uploadedFile && !demoLink)) {
      return;
    }

    setIsAnalyzing(true);
    setAnalysisLogs([
      'BOOTING AUDIO SPECTRAL PARSER...',
      'ESTABLISHING SAFE CONSOLE UPLOAD BUFFER...',
      'EXTRACTING SPECTRAL WAVEFORM FREQUENCIES...',
      'CALCULATING AVERAGE ROOT-MEAN-SQUARE (RMS) AMPLITUDE...',
      'DETECTING PEAK TRANSIENTS & ESTIMATING GENRE SPECTRUM...'
    ]);

    // Simulate logs running in black uploader box
    let delay = 600;
    const additionalLogs = [
      `DETECTED TEMPO: ${Math.floor(85 + Math.random() * 70)} BPM`,
      `ROOT FREQUENCY KEY ESTIMATION: Minor chord root`,
      'COMPILING AUDIO DATA INTEGRITY METADATA...',
      'GENERATING SECURE DEPOSITION RECEIPT...',
      'DISPATCHING INBOX NOTIFICATION TO ASHWOOD A&R DISPATCH...'
    ];

    additionalLogs.forEach((logText, idx) => {
      setTimeout(() => {
        setAnalysisLogs(prev => [...prev, logText]);
        if (idx === additionalLogs.length - 1) {
          // Finish line
          setTimeout(() => {
            const newDemo: DemoSubmission = {
              id: `demo-${Date.now()}`,
              artistName,
              trackName,
              genre,
              email,
              pitch,
              demoLink: demoLink || undefined,
              fileName: uploadedFile?.name || 'streaming_source_link',
              fileSize: uploadedFile?.size || 'N/A',
              submittedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
              status: 'Analyzing Beats',
              comments: 'Spectrogram analysis completed successfully. Demo categorized and sent to primary playlist evaluation cue.'
            };

            const updated = [newDemo, ...submissions];
            saveSubmissions(updated);
            setIsAnalyzing(false);
            setSubmitSuccess(true);
            
            // Clean fields
            setArtistName('');
            setTrackName('');
            setPitch('');
            setDemoLink('');
            setUploadedFile(null);

            // Turn status to A&R review for animation realism!
            setTimeout(() => {
              setSubmissions(prev => {
                const refreshed = prev.map(sub => {
                  if (sub.id === newDemo.id) {
                    return {
                      ...sub,
                      status: 'A&R Review',
                      comments: 'Beats analyzed. Sub-bass and distortion saturation meets high-quality standard. Assigned to A&R queue.'
                    };
                  }
                  return sub;
                });
                try {
                  localStorage.setItem('ashwood_demos', JSON.stringify(refreshed));
                } catch(e){}
                return refreshed;
              });
            }, 6000);

          }, 800);
        }
      }, delay * (idx + 1));
    });
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to retract your demo submission?')) {
      const filtered = submissions.filter(s => s.id !== id);
      saveSubmissions(filtered);
    }
  };

  return (
    <div className="glass-panel rounded-2xl overflow-hidden relative shadow-2xl">
      {/* Background visual asset overlay */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-linear-to-r from-brand via-brand-hover to-brand" />
      
      {/* Header controls select */}
      <div className="flex border-b border-white/5 bg-white/[0.01]">
        <button
          onClick={() => { setActiveTab('submit'); setSubmitSuccess(false); }}
          className={`cursor-pointer flex-1 py-4.5 px-6 font-display font-bold text-sm tracking-wider text-center uppercase border-r border-white/5 transition duration-200 ${
            activeTab === 'submit' 
              ? 'text-white bg-white/[0.03] border-b-2 border-b-brand' 
              : 'text-neutral-500 hover:text-neutral-300 bg-transparent'
          }`}
        >
          DEMO SUBMISSION
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`cursor-pointer flex-1 py-4.5 px-6 font-display font-bold text-sm tracking-wider text-center uppercase transition duration-200 flex items-center justify-center gap-2 ${
            activeTab === 'history' 
              ? 'text-white bg-white/[0.03] border-b-2 border-b-brand' 
              : 'text-neutral-500 hover:text-neutral-300 bg-transparent'
          }`}
        >
          SUBMISSON BOX ({submissions.length})
          {submissions.some(s => s.status === 'Action Required') && (
            <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping" />
          )}
        </button>
      </div>

      <div className="p-6 md:p-8">
        <AnimatePresence mode="wait">
          {activeTab === 'submit' && (
            <motion.div
              key="submit-form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              {submitSuccess ? (
                <div className="text-center py-10 space-y-5 max-w-md mx-auto">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-brand/10 border border-brand/30 rounded-full text-brand">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white tracking-tight accent-glow">DEMO HANDED OVER</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">
                    Demo received by the Ashwood spectral analyzer engine! We have seeded your submission into our persistent records desk. Click <strong>Submission Box</strong> above to track real-time feedback loops.
                  </p>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="cursor-pointer px-6 py-2.5 rounded-lg border border-white/10 hover:border-white/20 text-xs font-mono text-neutral-300 transition-all"
                  >
                    SUBMIT ANOTHER TRACK
                  </button>
                </div>
              ) : isAnalyzing ? (
                /* Interactive Sound spectral beat analysis console */
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-mono text-brand uppercase flex items-center gap-2">
                      <AudioLines className="animate-pulse" size={16} /> SIGNAL RAW ANALYSIS...
                    </h3>
                    <div className="w-16 h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                      <div className="h-full bg-brand animate-[pulse_1s_infinite] w-2/3" />
                    </div>
                  </div>

                  <div className="bg-black/45 border border-white/5 rounded-xl p-5 font-mono text-xs text-brand h-[240px] overflow-y-auto space-y-2.5 shadow-inner">
                    {analysisLogs.map((log, index) => (
                      <div key={index} className="flex gap-2.5 items-start">
                        <Terminal size={14} className="text-neutral-600 shrink-0 mt-0.5" />
                        <span>{log}</span>
                      </div>
                    ))}
                    <div className="w-2.5 h-4 bg-brand inline-block animate-pulse" />
                  </div>

                  <div className="text-xs text-neutral-500 text-center uppercase tracking-widest font-mono">
                    Do not close browser session. Processing deep frequencies.
                  </div>
                </div>
              ) : (
                /* Submit form */
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2 font-semibold">
                        ARTIST / PROJECT NAME *
                      </label>
                      <input
                        type="text"
                        required
                        value={artistName}
                        onChange={e => setArtistName(e.target.value)}
                        placeholder="e.g. Iron Thorns"
                        className="w-full bg-black/30 border border-white/10 focus:border-brand/40 focus:bg-black/65 rounded-lg px-4 py-3 text-sm text-white focus:outline-hidden font-sans transition"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2 font-semibold">
                        TRACK NAME / TITLE *
                      </label>
                      <input
                        type="text"
                        required
                        value={trackName}
                        onChange={e => setTrackName(e.target.value)}
                        placeholder="e.g. Rust and Ruin"
                        className="w-full bg-black/30 border border-white/10 focus:border-brand/40 focus:bg-black/65 rounded-lg px-4 py-3 text-sm text-white focus:outline-hidden font-sans transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2 font-semibold">
                        MAIN GENRE SPECIFICATION *
                      </label>
                      <select
                        value={genre}
                        onChange={e => setGenre(e.target.value)}
                        className="w-full bg-black/30 border border-white/10 focus:border-brand/40 rounded-lg px-4 py-3 text-sm text-neutral-300 focus:outline-hidden transition cursor-pointer"
                      >
                        <option>Nu-Metal / Industrial</option>
                        <option>Dark Rap / Phonk</option>
                        <option>Grunge-inspired Alternative</option>
                        <option>Post-Metal / Shoegaze</option>
                        <option>Other Raw Noise</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2 font-semibold">
                        A&R RESPONSE CONTACT EMAIL *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="e.g. core@ironthorns.com"
                        className="w-full bg-black/30 border border-white/10 focus:border-brand/40 focus:bg-black/65 rounded-lg px-4 py-3 text-sm text-white focus:outline-hidden font-sans transition"
                      />
                    </div>
                  </div>

                  {/* Drag and Drop Audio uploader with simulated fallback */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2 font-semibold">
                      DEMO DEPOSITION (UPLOAD AUDIO OR ENTER LINK)
                    </label>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                      {/* Drag & Drop Frame */}
                      <div
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        className={`lg:col-span-7 border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition flex flex-col items-center justify-center min-h-[140px] ${
                          isDragging 
                            ? 'border-brand bg-brand/5' 
                            : 'border-white/10 bg-black/20 hover:border-white/20 hover:bg-white/[0.02]'
                        }`}
                      >
                        <input
                          type="file"
                          id="demo-file-uploader"
                          accept=".mp3,.wav,.flac,.ogg"
                          onChange={handleFileSelect}
                          className="hidden"
                        />
                        
                        {uploadedFile ? (
                          <div className="space-y-2">
                            <div className="inline-flex items-center justify-center w-10 h-10 bg-brand/10 text-brand rounded-full border border-brand/20">
                              <FileAudio size={20} />
                            </div>
                            <p className="text-xs text-white font-mono break-all font-semibold max-w-sm px-4">
                              {uploadedFile.name}
                            </p>
                            <div className="flex items-center justify-center gap-3">
                              <span className="text-[10px] font-mono text-neutral-500 bg-neutral-900 px-2 py-0.5 rounded border border-neutral-850">
                                {uploadedFile.size}
                              </span>
                              <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); setUploadedFile(null); }}
                                className="text-[10px] uppercase font-mono text-red-500 hover:text-red-400 border border-red-500/20 hover:bg-red-500/5 px-2 py-0.5 rounded cursor-pointer"
                              >
                                REMOVE
                              </button>
                            </div>
                          </div>
                        ) : (
                          <label htmlFor="demo-file-uploader" className="w-full h-full cursor-pointer flex flex-col items-center justify-center">
                            <Upload size={24} className="text-neutral-500 mb-2.5 hover:text-brand transition duration-150" />
                            <p className="text-xs text-neutral-300 font-semibold mb-1">
                              Drag and drop your audio file here or <span className="text-brand underline">browse</span>
                            </p>
                            <p className="text-[10px] text-neutral-500">
                              Supports high-def MP3, WAV, FLAC, or OGG up to 50MB
                            </p>
                          </label>
                        )}
                      </div>

                      {/* Or division / simulated quick loader */}
                      <div className="lg:col-span-5 flex flex-col justify-between border border-white/10 p-4.5 rounded-xl bg-black/20">
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-[10px] font-mono text-neutral-500 uppercase">STREAMING REFERENCE</span>
                            <button
                              type="button"
                              onClick={handleManualUploadSimulate}
                              className="text-[9px] uppercase font-mono bg-neutral-900 border border-neutral-850 hover:border-neutral-700 text-neutral-400 px-2 py-0.5 rounded transition cursor-pointer"
                            >
                              🚀 SIMULATE AUDIO FILE
                            </button>
                          </div>
                          <input
                            type="url"
                            value={demoLink}
                            onChange={e => setDemoLink(e.target.value)}
                            placeholder="e.g. SoundCloud, Spotify, or Dropbox link"
                            className="w-full bg-black/40 border border-white/5 focus:border-brand/40 rounded-lg px-3.5 py-2 text-xs text-white focus:outline-hidden transition mb-3"
                          />
                        </div>
                        <div className="text-[10px] text-neutral-500 font-sans leading-relaxed border-t border-white/5 pt-3.5 flex gap-2">
                          <HelpCircle size={14} className="text-neutral-600 shrink-0 mt-0.5" />
                          <span>Lack of clean recording? You can simulate a studio master draft using the button helper above to dry-run our audio parser logs!</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2 font-semibold">
                      PROJECT DESCRIPTION / PITCH NOTES (OPTIONAL)
                    </label>
                    <textarea
                      rows={3}
                      value={pitch}
                      onChange={e => setPitch(e.target.value)}
                      placeholder="Outline your background, your setup, or why you expect your sonic direction belongs underneath the Ashwood banner..."
                      className="w-full bg-black/30 border border-white/10 focus:border-brand/40 rounded-lg px-4 py-3 text-sm text-neutral-300 focus:outline-hidden font-sans transition resize-none"
                    />
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      disabled={!artistName || !trackName || !email || (!uploadedFile && !demoLink)}
                      className="cursor-pointer w-full md:w-auto flex items-center justify-center gap-2 bg-brand hover:bg-brand-hover text-black px-8 py-3.5 rounded-xl font-display font-bold text-sm tracking-wide transition shadow-lg shadow-brand/10 disabled:opacity-30 disabled:pointer-events-none"
                    >
                      <Send size={16} /> SUBMIT TO A&R SCRUTINY
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          )}

          {activeTab === 'history' && (
            <motion.div
              key="history-list"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-lg font-display font-medium text-white accent-glow">RECORDS RETRIEVAL DESK</h3>
                <p className="text-xs text-neutral-400 font-sans">
                  Monitor the real-time review queues and evaluations and retracted submission logs below.
                </p>
              </div>

              {submissions.length === 0 ? (
                <div className="text-center py-12 border border-white/5 rounded-xl bg-black/10 max-w-sm mx-auto">
                  <p className="text-neutral-500 text-xs font-mono uppercase font-semibold">DEPOSITION CUE EMPTY</p>
                  <p className="text-neutral-400 text-xs mt-1">Submit your tracks to seed the list!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {submissions.map((sub) => {
                    const statusColors = {
                      'Analyzing Beats': 'bg-blue-500/10 border-blue-500/30 text-blue-400',
                      'A&R Review': 'bg-brand/10 border-brand/30 text-brand',
                      'Review Completed': 'bg-green-500/10 border-green-500/30 text-green-400',
                      'Action Required': 'bg-red-500/10 border-red-500/30 text-red-400'
                    }[sub.status];

                    return (
                      <div 
                        key={sub.id}
                        className="bg-black/35 border border-white/5 rounded-xl p-5 hover:border-white/10 transition duration-150 space-y-4 relative overflow-hidden"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2.5">
                              <h4 className="text-base font-bold text-white tracking-tight">{sub.trackName}</h4>
                              <span className="text-[10px] font-mono text-neutral-500">•</span>
                              <span className="text-xs text-neutral-300 font-mono italic">{sub.artistName}</span>
                            </div>
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-neutral-500 font-mono mt-1.5">
                              <span>GENRE: <strong className="text-neutral-300 uppercase">{sub.genre}</strong></span>
                              <span>FILE: <strong className="text-neutral-400 italic break-all">{sub.fileName}</strong></span>
                              <span className="hidden sm:inline">SIZE: <strong className="text-neutral-400">{sub.fileSize}</strong></span>
                              <span>DEPOSITED: <strong className="text-neutral-400">{sub.submittedAt}</strong></span>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className={`px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider font-semibold rounded-full border ${statusColors}`}>
                              {sub.status}
                            </span>
                            <button
                              onClick={() => handleDelete(sub.id)}
                              title="Retract Submission"
                              className="p-1.5 rounded-lg border border-white/5 hover:border-red-500/30 text-neutral-400 hover:text-red-400 hover:bg-red-500/5 transition cursor-pointer"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>

                        {/* Interactive commentary */}
                        <div className="bg-black/20 rounded-lg p-3.5 border border-white/5 flex gap-3 text-xs leading-relaxed text-neutral-400">
                          <Terminal size={14} className="text-brand shrink-0 mt-0.5 animate-pulse" />
                          <div>
                            <span className="font-mono text-[10px] text-neutral-500 uppercase block mb-1">
                              A&R LOG FEEDBACK
                            </span>
                            <p className="font-sans">{sub.comments || 'Queue allocated. Processing metadata analysis...'}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
