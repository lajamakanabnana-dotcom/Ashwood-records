import { Artist, Service, Track } from './types';

// Helper to generate a random or realistic audio waveform sequence
const makeWaveform = (count: number, seed: number): number[] => {
  const result: number[] = [];
  let current = 40 + (seed % 30);
  for (let i = 0; i < count; i++) {
    const change = Math.sin(i * 0.2 + seed) * 25 + (Math.cos(i * 0.5) * 15);
    const val = Math.max(15, Math.min(95, Math.round(current + change)));
    result.push(val);
  }
  return result;
};

export const ARTISTS_DATA: Artist[] = [
  {
    id: 'vektor-state',
    name: 'Vektor State',
    genre: 'Nu-Metal / Industrial',
    bio: 'Vektor State marries industrial synths, punishing drop-tuned guitar rumbles, and raw vocal vulnerability. Hailing from rusted industrial heartlands, they explore the boundary lines where steel clashes with human bone.',
    albumTitle: 'Mechanical Crow',
    albumArt: '/src/assets/images/album_mechanical_crow_1782157238052.jpg',
    instagram: 'https://instagram.com/vektorstate.music',
    spotify: 'https://spotify.com/artist/vektorstate',
    tracks: [
      {
        id: 'vektor-1',
        title: 'Terminal Feed',
        artist: 'Vektor State',
        duration: '3:45',
        genre: 'Nu-Metal / Industrial',
        waveform: makeWaveform(40, 12),
        tempo: '142 BPM',
        key: 'D# Minor',
      },
      {
        id: 'vektor-2',
        title: 'Scraping Nails',
        artist: 'Vektor State',
        duration: '4:12',
        genre: 'Nu-Metal / Industrial',
        waveform: makeWaveform(40, 4),
        tempo: '135 BPM',
        key: 'C Minor',
      },
      {
        id: 'vektor-3',
        title: 'Heavy Signal',
        artist: 'Vektor State',
        duration: '3:18',
        genre: 'Nu-Metal / Industrial',
        waveform: makeWaveform(40, 29),
        tempo: '150 BPM',
        key: 'F# Minor',
      }
    ]
  },
  {
    id: 'silt-ash',
    name: 'Silt & Ash',
    genre: 'Dark Rap / Phonk',
    bio: 'Fusing subterranean sub-bass with eerie lo-fi horrorcore, Silt & Ash delivers concrete poetry and bone-chilling flows. Recorded in dark basements, their style is a smokey, intense ritual made of sub-zero frequency and sharp-edged wordplay.',
    albumTitle: 'Phantasmagoria',
    albumArt: '/src/assets/images/album_phantasmagoria_1782157251134.jpg',
    instagram: 'https://instagram.com/siltandash',
    spotify: 'https://spotify.com/artist/siltandash',
    tracks: [
      {
        id: 'silt-1',
        title: 'Midnight Drift',
        artist: 'Silt & Ash',
        duration: '2:58',
        genre: 'Dark Rap / Phonk',
        waveform: makeWaveform(40, 8),
        tempo: '128 BPM',
        key: 'A Minor',
      },
      {
        id: 'silt-2',
        title: 'Shadow Ledger',
        artist: 'Silt & Ash',
        duration: '3:15',
        genre: 'Dark Rap / Phonk',
        waveform: makeWaveform(40, 21),
        tempo: '132 BPM',
        key: 'E Minor',
      },
      {
        id: 'silt-3',
        title: 'Broken Compass',
        artist: 'Silt & Ash',
        duration: '2:40',
        genre: 'Dark Rap / Phonk',
        waveform: makeWaveform(40, 52),
        tempo: '140 BPM',
        key: 'G# Minor',
      }
    ]
  },
  {
    id: 'grit-gravity',
    name: 'Grit & Gravity',
    genre: 'Grunge-inspired Alternative',
    bio: 'Rooted in damp soil and grey coastal rain, Grit & Gravity is a three-piece alternative outfit carrying the torch of 90s alternative rock. Driven by analog tape warmth, screaming feedback, and haunting, spacious melodies.',
    albumTitle: 'Overgrowth',
    albumArt: '/src/assets/images/album_overgrowth_1782157265998.jpg',
    instagram: 'https://instagram.com/gritandgravity.band',
    spotify: 'https://spotify.com/artist/gritandgravity',
    tracks: [
      {
        id: 'grit-1',
        title: 'Damp Earth',
        artist: 'Grit & Gravity',
        duration: '4:10',
        genre: 'Grunge Alternative',
        waveform: makeWaveform(40, 15),
        tempo: '98 BPM',
        key: 'A Major',
      },
      {
        id: 'grit-2',
        title: 'Silt Bloom',
        artist: 'Grit & Gravity',
        duration: '3:35',
        genre: 'Grunge Alternative',
        waveform: makeWaveform(40, 99),
        tempo: '112 BPM',
        key: 'D Major',
      },
      {
        id: 'grit-3',
        title: 'Hollow Trunk',
        artist: 'Grit & Gravity',
        duration: '4:45',
        genre: 'Grunge Alternative',
        waveform: makeWaveform(40, 7),
        tempo: '88 BPM',
        key: 'F Minor',
      }
    ]
  }
];

export const SERVICES_DATA: Service[] = [
  {
    id: 'distro',
    name: 'Digital Music Distribution',
    iconName: 'Globe',
    shortDesc: 'Deliver your music directly to Spotify, Apple Music, Deezer, and global platforms with zero friction.',
    details: [
      'Worldwide distribution with 100% rights ownership retained.',
      'Comprehensive, easy-to-read analytics dashboard.',
      'Pre-save campaigns and automated smart link delivery.',
      'Split-pay setups for easy producer and collaborator cuts.'
    ]
  },
  {
    id: 'artist-dev',
    name: 'Artist Development',
    iconName: 'TrendingUp',
    shortDesc: 'Refine your craft. We offer tailored feedback on composition, vocal coaching, and hybrid sound design.',
    details: [
      'Studio mentoring, song structural analysis, and mastering consultations.',
      'Custom branding kits and portfolio feedback sessions.',
      'Live arrangement design and pedalboard/synth config advice.',
      'Co-writing connections with notable indie producers.'
    ]
  },
  {
    id: 'cover-art',
    name: 'Branding & Cover Art',
    iconName: 'Palette',
    shortDesc: 'Visual identity is as critical as sound. Team up with curators and designers to craft premium aesthetics.',
    details: [
      'Physical vinyl templates and digital jacket design concepts.',
      'Full typography, custom color palette systems, and asset packs.',
      'Merchandise mockup creation: from shirts to stickers.',
      'Creative direction mood boards for print and digital socials.'
    ]
  },
  {
    id: 'social-strat',
    name: 'Social Media Strategy',
    iconName: 'Share2',
    shortDesc: 'Share your sonic story with the world without cringing. Build digital spaces that reflect your raw nature.',
    details: [
      'Release schedule pacing guides and content outline systems.',
      'TikTok and Instagram Reels audio hook selection and optimization.',
      'Press release generation and independent blog coordination.',
      'Structured community setup strategies for Discord and newsletter systems.'
    ]
  },
  {
    id: 'video-concepts',
    name: 'Music Video Concepts',
    iconName: 'Video',
    shortDesc: 'Translate audio friction into high-impact visuals. Script and coordinate concepts for videography.',
    details: [
      'Original conceptual treatment drafting for cinematic music videos.',
      'Location styling and aesthetic color grading presets.',
      'Teaser shorts formatting designed specifically for viral vertical feeds.',
      'Connections with local, hand-selected videographers and drone flyers.'
    ]
  },
  {
    id: 'community-supp',
    name: 'Community Support',
    iconName: 'Users',
    shortDesc: 'Gatekeepers are a relic of the past. Gather inside a collective of creators who share contacts and beats.',
    details: [
      'Access to a private Ashwood discord and live producer cipher streams.',
      'Quarterly label mixers and collaborative beat challenges.',
      'Joint playlist pitching and cross-marketing loops.',
      'Exclusive royalty-free drum packs and industrial synth-patch libraries.'
    ]
  }
];
