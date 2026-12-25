import verifiedTracks from './verifiedTracks.json';

export const BLACKPINK_SONGS = verifiedTracks.BLACKPINK;

export const SOLO_SONGS_BY_MEMBER = {
  Jennie: verifiedTracks.JENNIE,
  Jisoo: verifiedTracks.JISOO,
  'Rosé': verifiedTracks['ROSÉ'],
  Lisa: verifiedTracks.LISA,
};

export const ALL_SOLO_SONGS = [
  ...SOLO_SONGS_BY_MEMBER.Jennie,
  ...SOLO_SONGS_BY_MEMBER.Jisoo,
  ...SOLO_SONGS_BY_MEMBER['Rosé'],
  ...SOLO_SONGS_BY_MEMBER.Lisa,
];

export const ALL_TRACKS = [...BLACKPINK_SONGS, ...ALL_SOLO_SONGS];

const ALBUM_SPECS = [
  { name: 'THE ALBUM', artist: 'BLACKPINK', matchAlbum: 'THE ALBUM' },
  { name: 'BORN PINK', artist: 'BLACKPINK', matchAlbum: 'BORN PINK' },
  { name: 'SQUARE UP', artist: 'BLACKPINK', matchAlbum: 'SQUARE UP - EP' },
  { name: 'KILL THIS LOVE', artist: 'BLACKPINK', matchAlbum: 'KILL THIS LOVE - EP' },
  { name: 'SQUARE TWO', artist: 'BLACKPINK', matchAlbum: 'SQUARE TWO - EP' },
  { name: 'Ruby', artist: 'JENNIE', matchAlbum: 'Ruby' },
  { name: 'AMORTAGE', artist: 'JISOO', matchAlbum: 'AMORTAGE - EP' },
  { name: 'ME', artist: 'JISOO', matchAlbum: 'ME - Single' },
  { name: 'rosie', artist: 'ROSÉ', matchAlbum: 'rosie' },
  { name: 'R', artist: 'ROSÉ', matchAlbum: 'R - Single' },
  { name: 'Alter Ego', artist: 'LISA', matchAlbum: 'Alter Ego' },
  { name: 'LALISA', artist: 'LISA', matchAlbum: 'LALISA - Single' },
];

export const ALBUMS = ALBUM_SPECS.map((spec) => {
  const tracks = ALL_TRACKS.filter(
    (t) => t.album.toLowerCase() === spec.matchAlbum.toLowerCase()
  );
  const featuredTrack = tracks[0] || BLACKPINK_SONGS[0];
  return {
    id: `album-${spec.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    name: spec.name,
    rawAlbumName: spec.matchAlbum,
    artist: spec.artist,
    artworkUrl: featuredTrack.artworkUrl,
    featuredTrack,
    tracks,
  };
}).filter((a) => a.tracks.length > 0);

export const MEMBERS = {
  Jennie: {
    name: 'Jennie',
    displayName: 'JENNIE',
    accent: '#ff2e93',
    glow: 'rgba(255, 46, 147, 0.45)',
    gradient: 'radial-gradient(circle at 30% 20%, rgba(255, 46, 147, 0.35), rgba(10, 5, 15, 0.96) 70%)',
    artworkUrl: SOLO_SONGS_BY_MEMBER.Jennie[3]?.artworkUrl || SOLO_SONGS_BY_MEMBER.Jennie[0]?.artworkUrl,
    obsessionLines: [
      'You said OT4. Your username says "like JENNIE" on a 24-hour loop.',
      'Every time Jennie drops a teaser, your productivity drops to 0%.',
      'Main character energy, Chanel-coded attitude, zero regrets.',
    ],
    biasLines: [
      'Your bias has been responsible for 100% of your emotional damage and 200% of your confidence.',
      'You defend Jennie on X like it is a full-time salaried position.',
      'One smirk from Jennie and your entire 2026 personality was decided.',
    ],
  },
  Jisoo: {
    name: 'Jisoo',
    displayName: 'JISOO',
    accent: '#d946ef',
    glow: 'rgba(217, 70, 239, 0.45)',
    gradient: 'radial-gradient(circle at 30% 20%, rgba(217, 70, 239, 0.32), rgba(12, 6, 18, 0.96) 70%)',
    artworkUrl: SOLO_SONGS_BY_MEMBER.Jisoo.find((t) => t.title.toLowerCase() === 'earthquake')?.artworkUrl || SOLO_SONGS_BY_MEMBER.Jisoo[0]?.artworkUrl,
    obsessionLines: [
      'You said OT4. Your username says AMORTAGE & FLOWER supremacy.',
      'Your heart literally went earthquake the second Jisoo stepped into frame.',
      'Unbothered, regal, and somehow still the funniest person in the room.',
    ],
    biasLines: [
      'Your bias has been responsible for 100% of your emotional damage—with a serene smile.',
      'You pause every music video just to admire Jisoo’s visuals for 45 minutes.',
      'Turtle Rabbit Kim owns your heart, your timeline, and your lock screen.',
    ],
  },
  'Rosé': {
    name: 'Rosé',
    displayName: 'ROSÉ',
    accent: '#fb7185',
    glow: 'rgba(251, 113, 133, 0.45)',
    gradient: 'radial-gradient(circle at 30% 20%, rgba(251, 113, 133, 0.32), rgba(14, 6, 14, 0.96) 70%)',
    artworkUrl: SOLO_SONGS_BY_MEMBER['Rosé'].find((t) => t.album === 'rosie')?.artworkUrl || SOLO_SONGS_BY_MEMBER['Rosé'][0]?.artworkUrl,
    obsessionLines: [
      'You said OT4. Your username says 2 AM rosie listening sessions.',
      'Between APT. chaos and toxic till the end heartbreak, Rosé ran your entire year.',
      'Golden voice, acoustic heartbreak, and a little bit of chaotic energy.',
    ],
    biasLines: [
      'Your bias has been responsible for 100% of your emotional damage and 90% of your late-night crying.',
      'You know every single ad-lib in Rosé’s bridge by heart.',
      'One note from Park Chaeyoung and you are ready to write a 12-tweet thread.',
    ],
  },
  Lisa: {
    name: 'Lisa',
    displayName: 'LISA',
    accent: '#f43f5e',
    glow: 'rgba(244, 63, 94, 0.48)',
    gradient: 'radial-gradient(circle at 30% 20%, rgba(244, 63, 94, 0.35), rgba(12, 4, 12, 0.96) 70%)',
    artworkUrl: SOLO_SONGS_BY_MEMBER.Lisa.find((t) => t.album === 'Alter Ego')?.artworkUrl || SOLO_SONGS_BY_MEMBER.Lisa[0]?.artworkUrl,
    obsessionLines: [
      'You said OT4. Your username says Alter Ego dance breaks at full volume.',
      'Rockstar energy, Money mindset, and zero skips in your 2026.',
      'Whenever Lisa hits a dance break, your living room becomes a stadium.',
    ],
    biasLines: [
      'Your bias has been responsible for 100% of your emotional damage and every failed attempt at choreography.',
      'Lalisa’s stage presence lives rent-free in your head.',
      'You replay Lisa’s rap verses at least six times before moving to the next track.',
    ],
  },
};

export const ERAS = [
  {
    id: 'born-pink',
    title: 'Born Pink Era',
    albumMatch: 'BORN PINK',
    description: 'You were born to live in the Born Pink era. Your username radiates main-character BLINK energy and zero mercy.',
  },
  {
    id: 'the-album',
    title: 'The Album Era',
    albumMatch: 'THE ALBUM',
    description: 'Pure iconic pop perfection. You still remember where you were when How You Like That dropped.',
  },
  {
    id: 'ot4-forever',
    title: 'OT4 Forever Era',
    albumMatch: 'SQUARE UP - EP',
    description: 'All four Pinks, all the time. You refuse to choose and honestly, we respect the commitment.',
  },
  {
    id: 'solo-era',
    title: 'Solo Era',
    albumMatch: 'KILL THIS LOVE - EP',
    description: 'Four queens, four solo universes, one completely overwhelmed BLINK trying to keep up with every drop.',
  },
  {
    id: 'comeback-survivor',
    title: 'Comeback Survivor Era',
    albumMatch: 'SQUARE TWO - EP',
    description: 'You survived the droughts, the rumors, the midnight teasers, and came out stronger with your lightstick still glowing.',
  },
  {
    id: 'pink-venom',
    title: 'Pink Venom Era',
    albumMatch: 'Pink Venom - Single',
    description: 'Sharp, dramatic, and impossible to ignore. You bring Pink Venom energy to every timeline you enter.',
  },
];

export const PERSONALITIES = [
  {
    id: 'ot4-defender',
    name: 'OT4 Defender',
    badge: 'FOUR QUEENS ONLY',
    description: 'You will write a 15-post thread at 3 AM if anyone tries to leave out even one Pink. Respect.',
  },
  {
    id: 'bias-wrecker-victim',
    name: 'Bias-Wrecker Victim',
    badge: 'LOYALTY IN SHAMBLES',
    description: 'You swore you had one bias. Then the other three breathed in 4K and your whole ranking collapsed.',
  },
  {
    id: 'comeback-survivor',
    name: 'Comeback Survivor',
    badge: 'VETERAN BLINK',
    description: 'Nothing scares you anymore. You have waited through silence, cryptic teasers, and 12 AM KST heart attacks.',
  },
  {
    id: 'solo-era-addict',
    name: 'Solo Era Addict',
    badge: '4X THE CHAOS',
    description: 'Jennie, Jisoo, Rosé, and Lisa all dropped heat and your sleep schedule never stood a chance.',
  },
  {
    id: 'chaotic-stan',
    name: 'Chaotic Stan',
    badge: 'UNFILTERED ENERGY',
    description: 'Your quote-tweets are unhinged, your caps lock is permanently broken, and your timeline loves you for it.',
  },
  {
    id: 'born-pink-forever',
    name: 'Born Pink Forever',
    badge: 'WORLD TOUR SPIRIT',
    description: 'You still watch concert fancams like you were standing in the VIP pit with a BI-Ping-Bong.',
  },
  {
    id: 'streaming-warrior',
    name: 'Professional Streaming Warrior',
    badge: 'CHART GUARDIAN',
    description: 'You treat comeback week like an Olympic sport with spreadsheets, playlists, and zero skips.',
  },
  {
    id: 'fandom-historian',
    name: 'Fandom Historian',
    badge: 'SQUARE ONE ARCHIVIST',
    description: 'You know every B-side, every iconic interview quote, and every outfit from 2016 to 2026.',
  },
  {
    id: 'jennie-enthusiast',
    name: 'Jennie Enthusiast',
    badge: 'RUBY CODED',
    description: 'Effortlessly cool, slightly dramatic, and permanently obsessed with Jennie’s stage aura.',
  },
  {
    id: 'lisa-dance-addict',
    name: 'Lisa Dance Break Addict',
    badge: 'CHOREO OBSESSED',
    description: 'You physically cannot sit still when a Lisa beat drops. Your knees disagree, your soul does not.',
  },
  {
    id: 'rose-vocal-enthusiast',
    name: 'Rosé Vocal Enthusiast',
    badge: 'GOLDEN VOICE',
    description: 'You live for emotional bridges, acoustic runs, and singing rosie lyrics at full volume in the car.',
  },
  {
    id: 'jisoo-visual-defender',
    name: 'Jisoo Visual Defender',
    badge: 'ROYALTY STAN',
    description: 'You appreciate elegance, deadpan humor, and Jisoo effortlessly stealing every single camera frame.',
  },
];
