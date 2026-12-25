import {
  BLACKPINK_SONGS,
  SOLO_SONGS_BY_MEMBER,
  ALL_SOLO_SONGS,
  ALBUMS,
  MEMBERS,
  ERAS,
  PERSONALITIES,
} from '../data/discography';
import wikimediaPhotocards from '../data/wikimediaPhotocards.json';

/**
 * FNV-1a + Murmur3 avalanche finalizer for strong username-seeded dispersion.
 * Even 1-character differences (e.g. user1 vs user2) produce completely distinct sequences.
 */
function hashString(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

/**
 * Mulberry32 PRNG warmed up for 12 rounds, returning deterministic floats in [0, 1).
 */
function createRng(seed) {
  let a = seed >>> 0;
  const next = () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = 0; i < 12; i++) next();
  return next;
}

function shuffleWithRng(list, rng) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickOne(list, rng) {
  return list[Math.floor(rng() * list.length)];
}

export function cleanUsername(raw) {
  return raw.trim().replace(/^@+/, '').trim();
}

/**
 * Generates a complete, internally consistent fictional BLINK Wrapped 2026
 * profile deterministically from the user's X username (+ optional regen seed).
 */
export function generateBlinkWrapped(rawUsername, regenCount = 0) {
  const username = cleanUsername(rawUsername);
  const seedInput = `${username.toLowerCase()}::blink2026::${regenCount}`;
  const rng = createRng(hashString(seedInput));

  // 1. Guessed Bias / Solo Artist Obsession (consistent between Slide 05 & Slide 08)
  const memberKeys = Object.keys(MEMBERS);
  const biasKey = pickOne(memberKeys, rng);
  const bias = MEMBERS[biasKey];
  const obsessionLine = pickOne(bias.obsessionLines, rng);
  const biasLine = pickOne(bias.biasLines, rng);

  // 2. BLACKPINK Era (Slide 02)
  const eraSpec = pickOne(ERAS, rng);
  const eraTracks = BLACKPINK_SONGS.filter(
    (t) => t.album.toLowerCase() === eraSpec.albumMatch.toLowerCase()
  );
  const eraTrack = eraTracks.length > 0 ? pickOne(eraTracks, rng) : pickOne(BLACKPINK_SONGS, rng);
  const era = {
    ...eraSpec,
    artworkUrl: eraTrack.artworkUrl,
    track: eraTrack,
  };

  // 3. Top 5 BLACKPINK Group Songs (Slide 04) & #1 Song (Slide 03)
  const shuffledBp = shuffleWithRng(BLACKPINK_SONGS, rng);
  const top5BlackpinkSongs = shuffledBp.slice(0, 5);
  const topBlackpinkSong = top5BlackpinkSongs[0];
  const obsessionPercent = Math.floor(88 + rng() * 12); // 88 - 99%

  const topSongDescriptions = [
    'This song owns your soul. You replayed the chorus until your headphones begged for mercy.',
    'This song owns your soul. Every intro beat instantly activates your main-character strut.',
    'This song owns your soul. Zero skips, 100% volume, questionable neighbors’ approval.',
    'This song owns your soul. Scientifically (fictionally) proven to fix your entire mood in 3 seconds.',
  ];

  // 4. Top 5 Solo Songs (Slide 06) - #1 is always from the guessed bias for consistency!
  const biasCatalog = shuffleWithRng(SOLO_SONGS_BY_MEMBER[biasKey], rng);
  const otherSoloPool = shuffleWithRng(
    memberKeys
      .filter((k) => k !== biasKey)
      .flatMap((k) => SOLO_SONGS_BY_MEMBER[k]),
    rng
  );
  // 2 from bias (#1 and #3 or #4), 3 from the other Pinks so all soloists shine
  const top5SoloSongs = [
    biasCatalog[0],
    otherSoloPool[0],
    biasCatalog[1] || otherSoloPool[1],
    otherSoloPool[2],
    otherSoloPool[3],
  ].filter(Boolean);

  const soloReplays = Math.floor(95 + rng() * 210);

  // 5. Top 5 Albums (Slide 08) - alternate between #1 BP song's album and #1 solo song's album for variety
  const bpTopAlbum = ALBUMS.find(
    (a) => a.rawAlbumName.toLowerCase() === topBlackpinkSong.album.toLowerCase()
  );
  const soloTopAlbum = ALBUMS.find(
    (a) => a.rawAlbumName.toLowerCase() === (top5SoloSongs[0]?.album || '').toLowerCase()
  );
  const preferSoloAlbum = rng() > 0.48 && soloTopAlbum;
  const matchingTopAlbum =
    (preferSoloAlbum ? soloTopAlbum : bpTopAlbum) ||
    soloTopAlbum ||
    bpTopAlbum ||
    pickOne(ALBUMS, rng);
  const otherAlbums = shuffleWithRng(
    ALBUMS.filter((a) => a.id !== matchingTopAlbum.id),
    rng
  );
  const top5Albums = [matchingTopAlbum, ...otherAlbums.slice(0, 4)];
  const topAlbum = top5Albums[0];

  // 6. OT4 Loyalty Score (Slide 09)
  const loyaltyScore = Math.floor(62 + rng() * 38); // 62 - 99
  let loyaltyCategory = 'CERTIFIED PINK BLOOD';
  let loyaltyDescription = 'You survived every era. Barely.';
  if (loyaltyScore >= 94) {
    loyaltyCategory = 'ULTIMATE OT4 GUARDIAN';
    loyaltyDescription = 'You survived every era, every drought, and every 12 AM KST teaser without flinching.';
  } else if (loyaltyScore >= 85) {
    loyaltyCategory = 'CERTIFIED PINK BLOOD';
    loyaltyDescription = 'You survived every era. Barely. Your lightstick battery is permanently at 100%.';
  } else if (loyaltyScore >= 75) {
    loyaltyCategory = 'CHAOTIC OT4 LOYALIST';
    loyaltyDescription = 'You love all four Pinks equally—except when your bias drops a teaser and you forget how to breathe.';
  } else {
    loyaltyCategory = 'DRAMATIC ERA SURVIVOR';
    loyaltyDescription = 'Slightly unhinged, perpetually bias-wrecked, yet somehow still standing with OT4 forever.';
  }

  // 7. BLINK Personality (Slide 10)
  const personality = pickOne(PERSONALITIES, rng);

  // 8. Extra fun fictional stats, Top 5 Artists, Sound Aura & personalized slide captions
  const fictionalHours = Math.floor(180 + rng() * 640);
  const fictionalMinutes = fictionalHours * 60 + Math.floor(rng() * 59);
  const fictionalReplays = Math.floor(120 + rng() * 380);
  const topPercent = pickOne(['0.05%', '0.1%', '0.5%', '1%', '2%'], rng);

  // Top 5 Artists (BLACKPINK + 4 soloists ranked deterministically, with bias high up)
  const otherMembers = shuffleWithRng(
    memberKeys.filter((k) => k !== biasKey),
    rng
  );
  const biasWreckerKey = otherMembers[0] || memberKeys.find((k) => k !== biasKey);
  const biasWrecker = MEMBERS[biasWreckerKey];
  const bpFirst = rng() > 0.45;
  const artistOrder = bpFirst
    ? ['BLACKPINK', biasKey, ...otherMembers]
    : [biasKey, 'BLACKPINK', ...otherMembers];

  const top5Artists = artistOrder.map((name, idx) => ({
    rank: idx + 1,
    name: name === 'BLACKPINK' ? 'BLACKPINK' : MEMBERS[name].displayName,
    artworkUrl:
      name === 'BLACKPINK'
        ? topBlackpinkSong.artworkUrl
        : MEMBERS[name].artworkUrl,
    accent: name === 'BLACKPINK' ? '#ff2e93' : MEMBERS[name].accent,
    tagline:
      name === 'BLACKPINK'
        ? 'OT4 Group Era'
        : `${MEMBERS[name].name} Solo Universe`,
  }));

  const auras = [
    {
      name: 'PINK VENOM & VELVET',
      colors: ['#ff2e93', '#7c3aed'],
      moods: ['Main Character', 'Untouchable'],
      desc: 'Your fictional 2026 sound aura blends sharp stadium-anthem confidence with late-night emotional depth.',
    },
    {
      name: 'NEON HEARTBREAK',
      colors: ['#fb7185', '#db2777'],
      moods: ['Dramatic', 'Unapologetic'],
      desc: 'Half crying to acoustic bridges at 2 AM, half screaming choreo counts in your bedroom.',
    },
    {
      name: 'ELECTRIC OBSIDIAN',
      colors: ['#f43f5e', '#9333ea'],
      moods: ['High-Energy', 'Chaotic'],
      desc: 'Zero chill, maximum bass drop. Your fictional aura radiates pure festival-headliner energy.',
    },
    {
      name: 'CYBER MAGENTA',
      colors: ['#ec4899', '#3b82f6'],
      moods: ['Iconic', 'Obsessed'],
      desc: 'Futuristic, bold, and permanently tuned into every single BLACKPINK and solo release.',
    },
  ];
  const aura = pickOne(auras, rng);

  // BLINK Era Age (derived from #1 song release year or era)
  const yearMatch = (topBlackpinkSong.releaseDate || '').slice(0, 4);
  const eraAges = {
    '2016': {
      year: '2016',
      title: 'Square One Veteran',
      desc: 'You have been in your area since day one. You still get chills hearing the WHISTLE intro.',
    },
    '2017': {
      year: '2017',
      title: 'As If It’s Your Last Purist',
      desc: 'Peak neon-pink nostalgia. You believe 2017 BLACKPINK was pure pop perfection.',
    },
    '2018': {
      year: '2018',
      title: 'Square Up Strategist',
      desc: 'DDU-DU DDU-DU permanently rewired your brain chemistry and your finger-gun reflex.',
    },
    '2019': {
      year: '2019',
      title: 'Coachella Legend',
      desc: 'You still rewatch 2019 live stages like they happened last Friday.',
    },
    '2020': {
      year: '2020',
      title: 'The Album Connoisseur',
      desc: 'You survived 2020 exclusively on How You Like That, Lovesick Girls, and Pretty Savage.',
    },
    '2022': {
      year: '2022',
      title: 'Born Pink Royalty',
      desc: 'World tour energy, stadium chants, and zero skips from Pink Venom to Shut Down.',
    },
  };
  const blinkAge =
    eraAges[yearMatch] ||
    pickOne(
      [
        {
          year: '2025',
          title: 'Solo Era Specialist',
          desc: 'Four solo universes dropped back-to-back and you treated every single one like a full-time job.',
        },
        {
          year: '2026',
          title: 'OT4 Future Believer',
          desc: 'Always ready for the next era, lightstick charged, notifications permanently on.',
        },
      ],
      rng
    );

  // 2026 Fandom Superlatives (for Slide 14, distinct from Share Card)
  const cryPool = [...SOLO_SONGS_BY_MEMBER['Rosé'], ...BLACKPINK_SONGS.filter((t) => /stay|happiest|hope not|gone|number one girl/i.test(t.title))];
  const walkPool = [...SOLO_SONGS_BY_MEMBER.Jennie, ...SOLO_SONGS_BY_MEMBER.Lisa, ...BLACKPINK_SONGS];
  const bridgePool = [...BLACKPINK_SONGS, ...SOLO_SONGS_BY_MEMBER.Jisoo];

  const superlatives = {
    crySong: pickOne(cryPool, rng),
    walkSong: pickOne(walkPool, rng),
    bridgeSong: pickOne(bridgePool, rng),
  };

  // Spaceship / One-Way Ticket Listening Destination + Left/Right player tracks
  const destinations = [
    {
      city: 'SEOUL PINK PLANET',
      code: 'BP-26',
      gate: 'OT4',
      desc: 'Zero gravity, 100% bass drops, and BI-Ping-Bong lights visible from orbit.',
    },
    {
      city: 'BORN PINK CITADEL',
      code: 'BPK-1',
      gate: 'VIP',
      desc: 'We booked you a one-way ticket to pure stadium-anthem euphoria.',
    },
    {
      city: 'RUBY & ALTER EGO ORBIT',
      code: 'SOLO-4',
      gate: 'A1',
      desc: 'A high-fashion neon galaxy where every solo drop hits at lightspeed.',
    },
    {
      city: 'ROSIE MIDNIGHT STATION',
      code: 'RSE-24',
      gate: '2AM',
      desc: 'Soft pink nebula vibes, acoustic bridges, and zero emotional brakes.',
    },
  ];
  const destination = pickOne(destinations, rng);
  const ticketLeftTrack = top5BlackpinkSongs[1] || BLACKPINK_SONGS[0];
  const ticketRightTrack = top5SoloSongs[1] || ALL_SOLO_SONGS[0];

  // Country Flight Tour (Globe + Airplane stops with unique songs per country)
  const countryStopsPool = [
    {
      city: 'SEOUL',
      country: 'South Korea',
      code: 'ICN',
      pos: { x: 168, y: 74 },
      track: pickOne(BLACKPINK_SONGS, rng),
      note: 'Homecoming stadium chants & OT4 history.',
    },
    {
      city: 'PARIS',
      country: 'France',
      code: 'CDG',
      pos: { x: 108, y: 58 },
      track: pickOne([...SOLO_SONGS_BY_MEMBER.Jennie, ...SOLO_SONGS_BY_MEMBER.Jisoo], rng),
      note: 'Runway lights, front-row aura, and chic anthems.',
    },
    {
      city: 'BANGKOK',
      country: 'Thailand',
      code: 'BKK',
      pos: { x: 152, y: 98 },
      track: pickOne(SOLO_SONGS_BY_MEMBER.Lisa, rng),
      note: 'Unmatched homecoming energy & dance breaks.',
    },
    {
      city: 'LOS ANGELES',
      country: 'USA',
      code: 'LAX',
      pos: { x: 46, y: 74 },
      track: pickOne(BLACKPINK_SONGS.filter((t) => /pink venom|shut down|how you like|kill this/i.test(t.title)), rng) || topBlackpinkSong,
      note: 'Festival headliner bass drops under palm trees.',
    },
    {
      city: 'LONDON',
      country: 'UK',
      code: 'LHR',
      pos: { x: 96, y: 52 },
      track: pickOne(SOLO_SONGS_BY_MEMBER['Rosé'], rng),
      note: 'Golden vocals & late-night Hyde Park nostalgia.',
    },
  ];
  const flightStops = shuffleWithRng(countryStopsPool, rng).slice(0, 3);

  // 2024 / 2025 Throwback Top Song
  const throwbackYear = rng() > 0.5 ? '2025' : '2024';
  const throwbackPool = [...BLACKPINK_SONGS, ...ALL_SOLO_SONGS].filter(
    (t) => t.id !== topBlackpinkSong.id
  );
  const throwbackSong = pickOne(throwbackPool, rng);

  // 3D Mystery Photocard Pull (pulls any random Pink from all 4 members so it doesn't spoil Bias Reveal)
  const pulledMemberKey = pickOne(memberKeys, rng);
  const pulledMember = MEMBERS[pulledMemberKey];
  const wikiPool = (wikimediaPhotocards[pulledMemberKey] || []).map((w) => ({
    artworkUrl: w.url,
    album: w.title.length > 34 ? `${w.title.slice(0, 32)}…` : w.title,
    title: w.title,
  }));
  const memberTracks = SOLO_SONGS_BY_MEMBER[pulledMemberKey] || [];
  const uniqueMemberCovers = [...wikiPool];
  const seenCoverUrls = new Set(wikiPool.map((w) => w.artworkUrl));
  for (const t of memberTracks) {
    if (t.artworkUrl && !seenCoverUrls.has(t.artworkUrl)) {
      seenCoverUrls.add(t.artworkUrl);
      uniqueMemberCovers.push(t);
    }
  }
  const pickedCardTrack = pickOne(uniqueMemberCovers, rng) || top5SoloSongs[0];
  const cardQuotes = [
    'Limited 2026 Holographic Pull',
    'Ultra-Rare Comeback Edition',
    'First Press Collector Pull',
    'VIP Soundcheck Special',
  ];
  const photocard = {
    member: pulledMember.displayName,
    artworkUrl: pickedCardTrack.artworkUrl,
    eraTitle: pickedCardTrack.album,
    trackTitle: pickedCardTrack.title,
    serial: `BP26-${String(Math.floor(100 + rng() * 899))}`,
    badge: pickOne(cardQuotes, rng),
  };

  const introHeadlines = [
    'YOUR 2026 WAS PURE PINK CHAOS.',
    '2026 HIT DIFFERENT IN YOUR AREA.',
    'NO SKIPS. JUST BLACKPINK.',
    'YOU LIVED 2026 AT FULL VOLUME.',
    'ZERO CHILL. ALL OT4 ENERGY.',
    'YOUR TIMELINE NEVER RECOVERED.',
    `${bias.displayName} & OT4 OWNED YOUR YEAR.`,
    'BUILT DIFFERENT IN BLACK & PINK.',
    'YOUR 2026 SOUNDTRACK WAS UNREAL.',
    'ALL FOUR QUEENS. ZERO MERCY.',
    'CERTIFIED PINK BLOOD ALL YEAR.',
    '2026 BELONGED TO YOUR LIGHTSTICK.',
  ];

  const introSubcopies = [
    'Four queens. Endless replays. Zero emotional stability. Let’s unpack your 2026 era.',
    `We ran the fictional numbers on @${username} and honestly? Your lightstick deserves overtime pay.`,
    `From 3 AM ${bias.name} loops to full-volume group anthems—here is your 2026 recap.`,
    'You swore you were taking a break. Your fictional 2026 stats say otherwise.',
    `Every teaser, every bridge, every dance break—welcome to your ${era.title} story.`,
    `@${username}, your 2026 was powered by ${topBlackpinkSong.title} and pure fandom chaos.`,
    'No skips, questionable sleep schedule, and 100% BLACKPINK energy.',
    `One tap into your 2026 and it’s clear: ${bias.name} had you in a chokehold.`,
  ];

  const top5GroupTitles = [
    'THE GROUP SOUNDTRACK',
    'OT4 ON FULL BLAST',
    'SONGS THAT OWNED YOUR YEAR',
    'YOUR TOP 5 ANTHEMS',
  ];

  const top5SoloTitles = [
    'SOLO ERA ROTATION',
    'FOUR QUEENS, ZERO SKIPS',
    'YOUR SOLO OBSESSIONS',
    'MAIN POP GIRL ENERGY',
  ];

  const top5AlbumsTitles = [
    'NO-SKIP ERAS',
    'ALBUMS ON REPEAT',
    'YOUR 2026 DISCOGRAPHY',
    'CERTIFIED MASTERPIECES',
  ];

  const energyHeadlines = [
    { top: 'YOU DIDN’T JUST LISTEN TO BLACKPINK.', bottom: 'YOU LIVED THE ERA.' },
    { top: 'FOUR QUEENS. ONE OBSESSION.', bottom: 'ZERO REGRETS.' },
    { top: 'YOUR 2026 WAS WRITTEN IN', bottom: 'BLACK AND HOT PINK.' },
    { top: 'NOT JUST A PHASE.', bottom: 'A FULL-TIME BLINK LIFESTYLE.' },
  ];

  const captions = {
    introHeadline: pickOne(introHeadlines, rng),
    introSubcopy: pickOne(introSubcopies, rng),
    top5GroupTitle: pickOne(top5GroupTitles, rng),
    top5SoloTitle: pickOne(top5SoloTitles, rng),
    top5AlbumsTitle: pickOne(top5AlbumsTitles, rng),
    energyHeadline: pickOne(energyHeadlines, rng),
  };

  return {
    username,
    seedInput,
    era,
    topBlackpinkSong,
    topSongDescription: pickOne(topSongDescriptions, rng),
    obsessionPercent,
    top5BlackpinkSongs,
    bias: {
      ...bias,
      obsessionLine,
      biasLine,
      biasWrecker: biasWrecker.displayName,
      soloReplays,
    },
    top5SoloSongs,
    top5Albums,
    topAlbum,
    loyaltyScore,
    loyaltyCategory,
    loyaltyDescription,
    personality,
    fictionalHours,
    fictionalMinutes,
    fictionalReplays,
    topPercent,
    top5Artists,
    aura,
    blinkAge,
    superlatives,
    destination,
    flightStops,
    ticketLeftTrack,
    ticketRightTrack,
    throwbackYear,
    throwbackSong,
    photocard,
    captions,
  };
}
