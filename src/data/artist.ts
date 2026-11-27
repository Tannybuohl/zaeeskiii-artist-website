export type RoutePath = '/' | '/music' | '/about' | '/connect';

export interface Track {
  number: string;
  title: string;
  genre: string;
  plays: string;
  playsLabel: string;
  date: string;
  duration: string;
  url: string;
  accentColor: string;
  description?: string;
}

export const ARTIST = {
  name: 'ZAEESKIII',
  location: 'Dallas, TX, USA',
  shortLocation: 'DALLAS, TX',
  genre: 'Hip hop / trap',
  totalPlays: '98.3K',
  totalPlaysLabel: '98.3K plays',
  navPlaysLabel: '98.3K PLAYS',
  followers: '687',
  followersLabel: '687 followers',
  navFollowersLabel: '687 FOLLOWERS',
  following: '92',
  followingLabel: '92 following',
  trackCount: '20',
  trackCountLabel: '20 tracks',
  catalogNote: 'No albums, no playlists.',
  bioVerbatim: 'T0PSKiii IG: Zaeeskiii_ SoundCloud: Zaeeskiii',
  soundDescription:
    'melodic rage/plugg hip hop with rock crossover, rockstar/geeker, moshpit energy.',
  influences: ['Lucki', 'Ken Carson', 'Lil Uzi Vert', 'Drake'] as const,
  favouriteGenres: ['Rock', 'Pop', 'Hip Hop', 'R&B & Soul'] as const,
  talents: ['Vocalist', 'Songwriter', 'DJ/Beatmaker', 'Other'] as const,
  recentPost: {
    date: '24 Nov 2026',
    quote: 'Follow me on SoundCloud my fellow geekers',
  },
} as const;

export const FEATURED_TRACK = {
  number: '01',
  title: 'in my zone',
  genre: 'Hip Hop',
  plays: '85.2K',
  playsLabel: '85.2K plays',
  date: '29 Sept 2026',
  duration: '2:33',
  reactions: '1.72K reactions',
  comments: '217 comments',
  description: 'Rock out with me',
  url: 'https://www.bandlab.com/track/b35f92d0-3373-4fb7-9880-1b468cdbc793',
  accentColor: '#00FF66',
} as const;

export const TRACK_NOTES = [
  {
    number: '01',
    title: 'in my zone',
    genre: 'Hip Hop',
    plays: '85.2K plays',
    date: '29 Sept 2026',
    duration: '2:33',
    description: 'Rock out with me',
    reactions: '1.72K reactions',
    comments: '217 comments',
    url: 'https://www.bandlab.com/track/b35f92d0-3373-4fb7-9880-1b468cdbc793',
    accentColor: '#00FF66',
  },
  {
    number: '02',
    title: 'trap spot',
    genre: 'Trap',
    plays: '3.35K plays',
    date: '27 Sept 2026',
    duration: '2:05',
    description: 'Moshpit vibes',
    url: 'https://www.bandlab.com/track/50f16196-08dd-4ae4-a5dd-ebb58678570a',
    accentColor: '#8B5CF6',
  },
] as const;

export const TRACKS: Track[] = [
  {
    number: '01',
    title: 'in my zone',
    genre: 'Hip Hop',
    plays: '85.2K',
    playsLabel: '85.2K plays',
    date: '29 Sept 2026',
    duration: '2:33',
    url: 'https://www.bandlab.com/track/b35f92d0-3373-4fb7-9880-1b468cdbc793',
    accentColor: '#00FF66',
    description: 'Rock out with me',
  },
  {
    number: '02',
    title: 'trap spot',
    genre: 'Trap',
    plays: '3.35K',
    playsLabel: '3.35K plays',
    date: '27 Sept 2026',
    duration: '2:05',
    url: 'https://www.bandlab.com/track/50f16196-08dd-4ae4-a5dd-ebb58678570a',
    accentColor: '#8B5CF6',
    description: 'Moshpit vibes',
  },
  {
    number: '03',
    title: 'Anti-Hater',
    genre: 'Hip Hop',
    plays: '3.3K',
    playsLabel: '3.3K plays',
    date: '01 Oct 2026',
    duration: '1:55',
    url: 'https://www.bandlab.com/track/d1f58c79-d005-4806-bae9-5d5a34d7b840',
    accentColor: '#EC4899',
  },
  {
    number: '04',
    title: 'going on',
    genre: 'Hip Hop',
    plays: '2.25K',
    playsLabel: '2.25K plays',
    date: '27 Sept 2026',
    duration: '2:10',
    url: 'https://www.bandlab.com/track/2e8dfc95-d544-46e0-9983-9e10490143f7',
    accentColor: '#EF4444',
  },
  {
    number: '05',
    title: 'freaky bih',
    genre: 'Hip Hop',
    plays: '1.6K',
    playsLabel: '1.6K plays',
    date: '01 Nov 2026',
    duration: '2:29',
    url: 'https://www.bandlab.com/track/f4fe7e7c-b5b7-4898-a699-6b34e2358364',
    accentColor: '#8B5CF6',
  },
  {
    number: '06',
    title: 'superstar',
    genre: 'Hip Hop',
    plays: '1.33K',
    playsLabel: '1.33K plays',
    date: '03 Oct 2026',
    duration: '3:04',
    url: 'https://www.bandlab.com/track/7cf6cb97-58c1-43f6-a12e-4f44d268075a',
    accentColor: '#00FF66',
  },
  {
    number: '07',
    title: 'Flashy',
    genre: 'Hip Hop',
    plays: '1.21K',
    playsLabel: '1.21K plays',
    date: '26 Sept 2026',
    duration: '2:05',
    url: 'https://www.bandlab.com/track/a6e1b1a5-2950-4f36-a69d-763a53fff24e',
    accentColor: '#EC4899',
  },
  {
    number: '08',
    title: 'leaninn',
    genre: 'Hip Hop',
    plays: '979',
    playsLabel: '979 plays',
    date: '20 Nov 2026',
    duration: '2:33',
    url: 'https://www.bandlab.com/track/bb3b79fb-b5e4-4f95-b5a2-b87f0f3fd8fc',
    accentColor: '#00FF66',
  },
  {
    number: '09',
    title: 'throw in the towel',
    genre: 'Hip Hop',
    plays: '775',
    playsLabel: '775 plays',
    date: '24 Sept 2026',
    duration: '2:35',
    url: 'https://www.bandlab.com/track/603a57ac-c1b4-4cbb-8ac2-86f1b88e197a',
    accentColor: '#8B5CF6',
  },
  {
    number: '10',
    title: 'activeee',
    genre: 'Other',
    plays: '198',
    playsLabel: '198 plays',
    date: '30 Oct 2026',
    duration: '2:01',
    url: 'https://www.bandlab.com/track/bfce3987-691b-43b4-8eb1-f9776bd8fb4e',
    accentColor: '#EF4444',
  },
  {
    number: '11',
    title: 'so geeked',
    genre: 'Hip Hop',
    plays: '99',
    playsLabel: '99 plays',
    date: '13 Oct 2026',
    duration: '2:45',
    url: 'https://www.bandlab.com/track/b6191ac4-eb36-429f-a6eb-55a2a21fe25f',
    accentColor: '#EC4899',
  },
  {
    number: '12',
    title: 'nascar',
    genre: 'Other',
    plays: '94',
    playsLabel: '94 plays',
    date: '21 Nov 2026',
    duration: '2:32',
    url: 'https://www.bandlab.com/track/b902ffeb-bda3-4bdc-9483-559d6d343980',
    accentColor: '#00FF66',
  },
  {
    number: '13',
    title: 'Swerve',
    genre: 'Hip Hop',
    plays: '88',
    playsLabel: '88 plays',
    date: '16 Oct 2026',
    duration: '2:58',
    url: 'https://www.bandlab.com/track/1b5a63cc-a229-49a7-b431-b3ae3ba15995',
    accentColor: '#8B5CF6',
  },
  {
    number: '14',
    title: 'she wanna',
    genre: 'Hip Hop',
    plays: '81',
    playsLabel: '81 plays',
    date: '10 Nov 2026',
    duration: '2:10',
    url: 'https://www.bandlab.com/track/a8b5fd5f-238a-4beb-a803-6d23830082d6',
    accentColor: '#EC4899',
  },
  {
    number: '15',
    title: 'Game on',
    genre: 'Rock',
    plays: '73',
    playsLabel: '73 plays',
    date: '15 Nov 2026',
    duration: '2:50',
    url: 'https://www.bandlab.com/track/4749ac7f-5a6a-4f10-a11a-5c545f14ca41',
    accentColor: '#EF4444',
  },
  {
    number: '16',
    title: 'bossed up',
    genre: 'Hip Hop',
    plays: '68',
    playsLabel: '68 plays',
    date: '06 Nov 2026',
    duration: '2:34',
    url: 'https://www.bandlab.com/track/77da108b-f08d-4253-9fad-7a1d4f1996ce',
    accentColor: '#00FF66',
  },
  {
    number: '17',
    title: 'private location',
    genre: 'R&B & Soul',
    plays: '65',
    playsLabel: '65 plays',
    date: '29 Sept 2026',
    duration: '2:14',
    url: 'https://www.bandlab.com/track/491dde3f-7cef-4eab-9f09-fc2a650b838d',
    accentColor: '#8B5CF6',
  },
  {
    number: '18',
    title: 'popper',
    genre: 'Hip Hop',
    plays: '59',
    playsLabel: '59 plays',
    date: '01 Nov 2026',
    duration: '1:48',
    url: 'https://www.bandlab.com/track/e1d86ff4-a3aa-4c5e-91f0-14dbc68e9780',
    accentColor: '#EC4899',
  },
  {
    number: '19',
    title: 'working me',
    genre: 'Hip Hop',
    plays: '59',
    playsLabel: '59 plays',
    date: '01 Nov 2026',
    duration: '2:06',
    url: 'https://www.bandlab.com/track/9766bcdf-b6cc-4c08-aaa3-1916f4dfea69',
    accentColor: '#EF4444',
  },
  {
    number: '20',
    title: 'nia long',
    genre: 'Hip Hop',
    plays: '36',
    playsLabel: '36 plays',
    date: '22 Nov 2026',
    duration: '2:55',
    url: 'https://www.bandlab.com/track/0c5022d2-16d9-49b6-91ba-a77f22202867',
    accentColor: '#00FF66',
  },
];

export const LATEST_NOV_TRACKS: Track[] = [
  'leaninn',
  'nascar',
  'nia long',
  'she wanna',
  'bossed up',
  'Game on',
].map((title) => TRACKS.find((t) => t.title === title)!);

export interface ConnectCard {
  number: string;
  platform: string;
  verified: boolean;
  handle: string;
  url: string;
  accent: string;
  stats: string[];
  bio?: string;
  spotlight?: string[];
  single?: string;
}

export const CONNECT_LINKS: ConnectCard[] = [
  {
    number: '01',
    platform: 'Instagram',
    verified: true,
    handle: '@zaeetoven_',
    url: 'https://www.instagram.com/zaeetoven_',
    accent: '#EC4899',
    stats: ['Verified'],
  },
  {
    number: '02',
    platform: 'SoundCloud',
    verified: false,
    handle: 'Zaeeskiii',
    url: 'https://soundcloud.com/zaee10k',
    accent: '#00FF66',
    stats: ['26 followers', '14 tracks'],
    bio: 'IG: Zaeeskiii_ #geeker',
    spotlight: ['leaninn', 'Too Flashy', 'YSP', 'Working Me', 'Throw in the towel'],
  },
  {
    number: '03',
    platform: 'Spotify',
    verified: false,
    handle: 'Zaeeskiii',
    url: 'https://open.spotify.com/artist/2ZGsssEwYkfaut3zA0iOYd',
    accent: '#8B5CF6',
    stats: ['1 monthly listener'],
    single: 'Single: "activeee" (2:01)',
  },
  {
    number: '04',
    platform: 'TikTok',
    verified: false,
    handle: '@zaeskiii2',
    url: 'https://www.tiktok.com/@zaeskiii2',
    accent: '#EF4444',
    stats: ['2,726 followers', '22.1K likes'],
    bio: '#3 / 205 17 / ig-zaeskii_',
  },
];

export const PLATFORMS = [
  {
    name: 'BandLab',
    detail: '20 tracks / 98.3K plays',
    accent: '#00FF66',
    internalRoute: '/music' as RoutePath,
  },
  {
    name: 'Instagram',
    detail: '@zaeetoven_ (Verified)',
    accent: '#EC4899',
    externalUrl: 'https://www.instagram.com/zaeetoven_',
  },
  {
    name: 'SoundCloud',
    detail: 'Zaeeskiii / 26 followers / 14 tracks',
    accent: '#00FF66',
    externalUrl: 'https://soundcloud.com/zaee10k',
  },
  {
    name: 'Spotify',
    detail: '1 monthly listener / activeee',
    accent: '#8B5CF6',
    externalUrl: 'https://open.spotify.com/artist/2ZGsssEwYkfaut3zA0iOYd',
  },
  {
    name: 'TikTok',
    detail: '@zaeskiii2 / 2,726 followers / 22.1K likes',
    accent: '#EF4444',
    externalUrl: 'https://www.tiktok.com/@zaeskiii2',
  },
] as const;

export const VISUAL_ASSETS = {
  heroWaveform: '/src/assets/images/hero_abstract_waveform_1795805119537.jpg',
} as const;
