export interface Track {
  id: string;
  title: string;
  artist: string;
  duration: string; // e.g., "3:42"
  genre: string;
  waveform: number[]; // numbers between 10 and 100 for visualizer rendering
  tempo: string; // e.g., "140 BPM"
  key: string;  // e.g., "C# Minor"
}

export interface Artist {
  id: string;
  name: string;
  genre: string;
  bio: string;
  albumTitle: string;
  albumArt: string;
  tracks: Track[];
  instagram?: string;
  spotify?: string;
}

export interface DemoSubmission {
  id: string;
  artistName: string;
  trackName: string;
  genre: string;
  email: string;
  pitch: string;
  demoLink?: string; // Streaming link
  fileName?: string; // Simulated file upload name
  fileSize?: string; // Simulated file size
  submittedAt: string;
  status: 'A&R Review' | 'Analyzing Beats' | 'Review Completed' | 'Action Required';
  comments?: string;
}

export interface Service {
  id: string;
  name: string;
  iconName: string; // name of Lucide icon
  shortDesc: string;
  details: string[];
}
