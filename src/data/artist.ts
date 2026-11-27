export interface Track {
  number: string;
  title: string;
  plays: string;
  url: string;
  accentColor: string;
}

export const ARTIST = {
  name: 'ZAEESKIII',
  location: 'Dallas, TX, USA',
  shortLocation: 'DALLAS, TX',
  genre: 'Hip hop / trap',
  totalPlaysLabel: '98.3K total plays',
  navPlaysLabel: '98.3K PLAYS',
  followersLabel: '683 followers',
  navFollowersLabel: '683 FOLLOWERS',
  bioVerbatim: 'T0PSKiii IG: Zaeeskiii_ SoundCloud: Zaeeskiii',
  soundDescription:
    'melodic rage/plugg hip hop with rock crossover, rockstar/geeker, moshpit energy.',
  catalogNote: 'No albums, no playlists.',
  influences: ['Lucki', 'Ken Carson', 'Lil Uzi Vert', 'Drake'] as const,
} as const;

export const FEATURED_TRACK: Track = {
  number: '01',
  title: 'in my zone',
  plays: '84.3K plays',
  url: 'https://www.bandlab.com/track/b35f92d0-3373-4fb7-9880-1b468cdbc793',
  accentColor: '#00FF66',
};

export const TRACKS: Track[] = [
  {
    number: '01',
    title: 'in my zone',
    plays: '84.3K plays',
    url: 'https://www.bandlab.com/track/b35f92d0-3373-4fb7-9880-1b468cdbc793',
    accentColor: '#00FF66',
  },
  {
    number: '02',
    title: 'trap spot',
    plays: '3.34K plays',
    url: 'https://www.bandlab.com/track/50f16196-08dd-4ae4-a5dd-ebb58678570a',
    accentColor: '#8B5CF6',
  },
  {
    number: '03',
    title: 'Anti-Hater',
    plays: '3.3K plays',
    url: 'https://www.bandlab.com/track/d1f58c79-d005-4806-bae9-5d5a34d7b840',
    accentColor: '#EC4899',
  },
  {
    number: '04',
    title: 'going on',
    plays: '2.25K plays',
    url: 'https://www.bandlab.com/track/2e8dfc95-d544-46e0-9983-9e10490143f7',
    accentColor: '#EF4444',
  },
  {
    number: '05',
    title: 'freaky bih',
    plays: '1.6K plays',
    url: 'https://www.bandlab.com/track/f4fe7e7c-b5b7-4898-a699-6b34e2358364',
    accentColor: '#8B5CF6',
  },
  {
    number: '06',
    title: 'superstar',
    plays: '1.33K plays',
    url: 'https://www.bandlab.com/track/7cf6cb97-58c1-43f6-a12e-4f44d268075a',
    accentColor: '#00FF66',
  },
];

export const CONNECT_LINKS = [
  {
    platform: 'Instagram',
    verified: true,
    handle: '@zaeetoven_',
    url: 'https://www.instagram.com/zaeetoven_',
    accent: '#EC4899',
  },
  {
    platform: 'SoundCloud',
    verified: false,
    handle: 'Zaeeskiii',
    url: 'https://on.soundcloud.com/7BzBIDgV9DiKR5wsY2',
    accent: '#00FF66',
  },
] as const;

export const VISUAL_ASSETS = {
  heroWaveform: '/src/assets/images/hero_abstract_waveform_1795805119537.jpg',
  featuredTrackArt: '/src/assets/images/featured_track_visual_1795805119564.jpg',
  frequencyBackdrop: '/src/assets/images/moshpit_frequency_backdrop_1795805120440.jpg',
} as const;
