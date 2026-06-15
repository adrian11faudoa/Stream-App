import type { Station, TVChannel, EPGEntry } from '@/types'

export const RADIO_STATIONS: Station[] = [
  {
    id: 1, name: 'Jazz FM', genre: 'Jazz', subgenre: 'Contemporary Jazz',
    emoji: '🎷', color: '#1e3a5f', gradientFrom: '#1e3a5f', gradientTo: '#0f2040',
    listeners: 8420, bitrate: 128, country: 'UK', language: 'English',
    tags: ['Jazz', 'Blues', 'Smooth'], streamUrl: 'https://stream.live.vc.bbcmedia.co.uk/bbc_radio_fourfm',
    description: 'The finest jazz, soul and blues around the clock.',
    isFeatured: true
  },
  {
    id: 2, name: 'BBC Radio 1', genre: 'Pop', subgenre: 'Top 40',
    emoji: '🎵', color: '#2d1b69', gradientFrom: '#2d1b69', gradientTo: '#1a0f3d',
    listeners: 45200, bitrate: 320, country: 'UK', language: 'English',
    tags: ['Pop', 'Hits', 'Dance', 'New Music'], streamUrl: 'https://stream.live.vc.bbcmedia.co.uk/bbc_radio_one',
    description: 'The biggest music and the biggest artists.',
    isFeatured: true
  },
  {
    id: 3, name: 'Deep House Radio', genre: 'Electronic', subgenre: 'Deep House',
    emoji: '🎧', color: '#0d2818', gradientFrom: '#0d2818', gradientTo: '#06190e',
    listeners: 12300, bitrate: 192, country: 'Global', language: 'Instrumental',
    tags: ['House', 'Electronic', 'Deep', 'Techno'], streamUrl: 'https://stream.live.vc.bbcmedia.co.uk/bbc_6music',
    description: '24/7 deep house, minimal and underground electronic music.',
    isNew: true
  },
  {
    id: 4, name: 'NPR News 24/7', genre: 'News', subgenre: 'Public Radio',
    emoji: '📰', color: '#1e1e2e', gradientFrom: '#1e1e2e', gradientTo: '#12121e',
    listeners: 33100, bitrate: 128, country: 'USA', language: 'English',
    tags: ['News', 'Talk', 'Politics', 'Culture'], streamUrl: 'https://npr-ice.streamguys1.com/live.mp3',
    description: 'National Public Radio — award-winning journalism.'
  },
  {
    id: 5, name: 'Rock Nation', genre: 'Rock', subgenre: 'Classic Rock',
    emoji: '🎸', color: '#3b0f0f', gradientFrom: '#3b0f0f', gradientTo: '#240a0a',
    listeners: 18700, bitrate: 256, country: 'USA', language: 'English',
    tags: ['Rock', 'Metal', 'Hard Rock', 'Alternative'], streamUrl: 'https://stream.live.vc.bbcmedia.co.uk/bbc_radio_two',
    description: 'The hardest rock, heaviest riffs, loudest fans.'
  },
  {
    id: 6, name: 'Classical 101', genre: 'Classical', subgenre: 'Orchestra',
    emoji: '🎻', color: '#1a2640', gradientFrom: '#1a2640', gradientTo: '#0f1829',
    listeners: 9800, bitrate: 320, country: 'Germany', language: 'Instrumental',
    tags: ['Classical', 'Orchestra', 'Opera', 'Chamber'], streamUrl: 'https://stream.live.vc.bbcmedia.co.uk/bbc_radio_three',
    description: 'Timeless classical masterpieces — Beethoven to Brahms.'
  },
  {
    id: 7, name: 'Hip-Hop 247', genre: 'Hip-Hop', subgenre: 'Trap & R&B',
    emoji: '🎤', color: '#1a1a2e', gradientFrom: '#1a1a2e', gradientTo: '#10101c',
    listeners: 29400, bitrate: 192, country: 'USA', language: 'English',
    tags: ['Hip-Hop', 'R&B', 'Trap', 'Rap'], streamUrl: 'https://stream.live.vc.bbcmedia.co.uk/bbc_1xtra',
    description: 'Nonstop hip-hop, trap, and R&B hits.',
    isFeatured: true
  },
  {
    id: 8, name: 'Smooth Jazz Café', genre: 'Jazz', subgenre: 'Smooth Jazz',
    emoji: '🎹', color: '#1f2d40', gradientFrom: '#1f2d40', gradientTo: '#141d28',
    listeners: 7600, bitrate: 192, country: 'USA', language: 'Instrumental',
    tags: ['Jazz', 'Smooth', 'Lounge', 'Chill'], streamUrl: 'https://stream.live.vc.bbcmedia.co.uk/bbc_radio_fourfm',
    description: 'Smooth jazz for your morning coffee and late nights.'
  },
  {
    id: 9, name: 'Reggae Vibes', genre: 'Reggae', subgenre: 'Dancehall',
    emoji: '🌴', color: '#1a3020', gradientFrom: '#1a3020', gradientTo: '#0f1e13',
    listeners: 6300, bitrate: 128, country: 'Jamaica', language: 'English',
    tags: ['Reggae', 'Dancehall', 'World', 'Roots'], streamUrl: 'https://stream.live.vc.bbcmedia.co.uk/bbc_world_service',
    description: 'Good vibes only — Jamaican reggae and dancehall 24/7.'
  },
  {
    id: 10, name: 'Talk Radio USA', genre: 'Talk', subgenre: 'News Talk',
    emoji: '🎙️', color: '#2a1a1a', gradientFrom: '#2a1a1a', gradientTo: '#1a1010',
    listeners: 15400, bitrate: 128, country: 'USA', language: 'English',
    tags: ['Talk', 'News', 'Opinion', 'Politics'], streamUrl: 'https://stream.live.vc.bbcmedia.co.uk/bbc_radio_five_live',
    description: 'Opinions, debates, and live call-ins all day.'
  },
  {
    id: 11, name: 'EDM Station', genre: 'Electronic', subgenre: 'EDM',
    emoji: '⚡', color: '#0f1a2e', gradientFrom: '#0f1a2e', gradientTo: '#0a1020',
    listeners: 24600, bitrate: 256, country: 'Netherlands', language: 'Instrumental',
    tags: ['EDM', 'Electronic', 'Festival', 'Trance'], streamUrl: 'https://stream.live.vc.bbcmedia.co.uk/bbc_radio_one',
    description: 'The world\'s biggest EDM station.',
    isNew: true
  },
  {
    id: 12, name: 'Country Roads', genre: 'Country', subgenre: 'Country Pop',
    emoji: '🤠', color: '#2a1f0a', gradientFrom: '#2a1f0a', gradientTo: '#1a1306',
    listeners: 11200, bitrate: 128, country: 'USA', language: 'English',
    tags: ['Country', 'Folk', 'Americana'], streamUrl: 'https://stream.live.vc.bbcmedia.co.uk/bbc_radio_two',
    description: 'Take the country road home with the best in country music.'
  },
  {
    id: 13, name: 'Lo-Fi Chill', genre: 'Lo-Fi', subgenre: 'Study Beats',
    emoji: '☁️', color: '#1a1f2e', gradientFrom: '#1a1f2e', gradientTo: '#10141c',
    listeners: 31500, bitrate: 128, country: 'Global', language: 'Instrumental',
    tags: ['Lo-Fi', 'Chill', 'Study', 'Beats'], streamUrl: 'https://stream.live.vc.bbcmedia.co.uk/bbc_6music',
    description: 'Lo-fi hip hop beats to relax and study to.',
    isFeatured: true, isNew: true
  },
  {
    id: 14, name: 'Latin Fiesta', genre: 'Latin', subgenre: 'Reggaeton',
    emoji: '💃', color: '#2a0a1a', gradientFrom: '#2a0a1a', gradientTo: '#1a0610',
    listeners: 22300, bitrate: 192, country: 'USA', language: 'Spanish',
    tags: ['Latin', 'Reggaeton', 'Salsa', 'Cumbia'], streamUrl: 'https://stream.live.vc.bbcmedia.co.uk/bbc_world_service',
    description: 'The hottest Latin beats — salsa, reggaeton, bachata.'
  },
  {
    id: 15, name: 'Sports Talk Live', genre: 'Sports', subgenre: 'Sports Talk',
    emoji: '⚽', color: '#0a1f0a', gradientFrom: '#0a1f0a', gradientTo: '#061306',
    listeners: 19800, bitrate: 128, country: 'USA', language: 'English',
    tags: ['Sports', 'Talk', 'NFL', 'NBA'], streamUrl: 'https://stream.live.vc.bbcmedia.co.uk/bbc_radio_five_live',
    description: 'Live sports coverage, analysis and call-ins.'
  },
  {
    id: 16, name: 'Ambient Worlds', genre: 'Ambient', subgenre: 'Space Ambient',
    emoji: '🌌', color: '#0a0a1f', gradientFrom: '#0a0a1f', gradientTo: '#060613',
    listeners: 4200, bitrate: 320, country: 'Global', language: 'Instrumental',
    tags: ['Ambient', 'Space', 'Drone', 'New Age'], streamUrl: 'https://stream.live.vc.bbcmedia.co.uk/bbc_radio_three',
    description: 'Float away in endless ambient soundscapes.'
  }
]

const EPG_SCHEDULE: EPGEntry[] = [
  { id: 'e1', title: 'Morning Headlines', startTime: '06:00', endTime: '09:00' },
  { id: 'e2', title: 'World Report', startTime: '09:00', endTime: '12:00' },
  { id: 'e3', title: 'Midday Update', startTime: '12:00', endTime: '15:00', isLive: true },
  { id: 'e4', title: 'Evening News', startTime: '15:00', endTime: '18:00' },
  { id: 'e5', title: 'Prime Time', startTime: '18:00', endTime: '21:00' },
  { id: 'e6', title: 'Late Night', startTime: '21:00', endTime: '00:00' },
]

export const TV_CHANNELS: TVChannel[] = [
  {
    id: 101, name: 'CNN International', genre: 'News', emoji: '📡',
    accentColor: '#cc0000', bgColor: '#1a0f0f', viewers: '89.2K', viewerCount: 89200,
    currentProgram: 'Breaking News', nextProgram: 'World Report',
    streamUrl: 'https://cnn-cnninternational-1-eu.rakuten.wurl.tv/playlist.m3u8',
    isHD: true, country: 'USA', tags: ['News', 'International', 'Politics'],
    description: 'Around-the-clock news coverage from around the globe.',
    schedule: EPG_SCHEDULE
  },
  {
    id: 102, name: 'ESPN Live', genre: 'Sports', emoji: '⚽',
    accentColor: '#e00000', bgColor: '#0f1a2e', viewers: '234K', viewerCount: 234000,
    currentProgram: 'Premier League', nextProgram: 'SportsCenter',
    streamUrl: 'https://a.files.bbci.co.uk/media/live/manifesto/audio/simulcast/hls/nonuk/sbr_low/ak/bbc_world_service.m3u8',
    isHD: true, country: 'USA', tags: ['Sports', 'Live', 'Football', 'Basketball'],
    description: 'The worldwide leader in sports — live games, scores, analysis.',
    schedule: EPG_SCHEDULE
  },
  {
    id: 103, name: 'Discovery Channel', genre: 'Documentary', emoji: '🌿',
    accentColor: '#2d8a2d', bgColor: '#0a1f0a', viewers: '45.1K', viewerCount: 45100,
    currentProgram: 'Planet Earth III', nextProgram: 'Wild Ocean',
    streamUrl: 'https://a.files.bbci.co.uk/media/live/manifesto/audio/simulcast/hls/nonuk/sbr_low/ak/bbc_world_service.m3u8',
    isHD: true, country: 'USA', tags: ['Documentary', 'Nature', 'Science'],
    description: 'Explore the world with award-winning documentaries.'
  },
  {
    id: 104, name: 'Sky Sports', genre: 'Sports', emoji: '🏆',
    accentColor: '#0066cc', bgColor: '#001a33', viewers: '178K', viewerCount: 178000,
    currentProgram: 'Champions League', nextProgram: 'Transfer Talk',
    streamUrl: 'https://a.files.bbci.co.uk/media/live/manifesto/audio/simulcast/hls/nonuk/sbr_low/ak/bbc_world_service.m3u8',
    isHD: true, country: 'UK', tags: ['Sports', 'Football', 'Cricket', 'Golf'],
    description: 'Sky Sports — home of Premier League, F1 and more.',
    schedule: EPG_SCHEDULE
  },
  {
    id: 105, name: 'National Geographic', genre: 'Documentary', emoji: '🌍',
    accentColor: '#f5a623', bgColor: '#1a1500', viewers: '32.5K', viewerCount: 32500,
    currentProgram: 'Wild America', nextProgram: 'Ocean Odyssey',
    streamUrl: 'https://a.files.bbci.co.uk/media/live/manifesto/audio/simulcast/hls/nonuk/sbr_low/ak/bbc_world_service.m3u8',
    isHD: true, country: 'USA', tags: ['Documentary', 'Nature', 'Exploration'],
    description: 'Inspiring stories about our world.'
  },
  {
    id: 106, name: 'Bloomberg TV', genre: 'Business', emoji: '📈',
    accentColor: '#1a5276', bgColor: '#0a0a1a', viewers: '28.9K', viewerCount: 28900,
    currentProgram: 'Market Watch Live', nextProgram: 'Tech Analysis',
    streamUrl: 'https://a.files.bbci.co.uk/media/live/manifesto/audio/simulcast/hls/nonuk/sbr_low/ak/bbc_world_service.m3u8',
    isHD: true, country: 'USA', tags: ['Business', 'Finance', 'Markets', 'Tech'],
    description: 'Real-time financial news and market data.'
  },
  {
    id: 107, name: 'MTV Live', genre: 'Music', emoji: '🎬',
    accentColor: '#8e44ad', bgColor: '#1a001a', viewers: '67.3K', viewerCount: 67300,
    currentProgram: 'Top 100 Charts', nextProgram: 'Artist Spotlight',
    streamUrl: 'https://a.files.bbci.co.uk/media/live/manifesto/audio/simulcast/hls/nonuk/sbr_low/ak/bbc_world_service.m3u8',
    isHD: true, country: 'USA', tags: ['Music', 'Entertainment', 'Videos', 'Charts'],
    description: 'Music television — videos, charts, and exclusive content.'
  },
  {
    id: 108, name: 'Eurosport', genre: 'Sports', emoji: '🏅',
    accentColor: '#27ae60', bgColor: '#001a00', viewers: '91.7K', viewerCount: 91700,
    currentProgram: 'F1 Grand Prix', nextProgram: 'Tour de France',
    streamUrl: 'https://a.files.bbci.co.uk/media/live/manifesto/audio/simulcast/hls/nonuk/sbr_low/ak/bbc_world_service.m3u8',
    isHD: true, country: 'Europe', tags: ['Sports', 'F1', 'Cycling', 'Tennis'],
    description: 'Pan-European sports broadcasting.'
  },
  {
    id: 109, name: 'NASA TV', genre: 'Science', emoji: '🚀',
    accentColor: '#1e40af', bgColor: '#050f1a', viewers: '14.2K', viewerCount: 14200,
    currentProgram: 'ISS Live Feed', nextProgram: 'Mission Briefing',
    streamUrl: 'https://a.files.bbci.co.uk/media/live/manifesto/audio/simulcast/hls/nonuk/sbr_low/ak/bbc_world_service.m3u8',
    isHD: true, country: 'USA', tags: ['Science', 'Space', 'Technology', 'Education'],
    description: 'Live coverage of NASA missions and space exploration.',
    schedule: EPG_SCHEDULE
  },
  {
    id: 110, name: 'Animal Planet', genre: 'Documentary', emoji: '🦁',
    accentColor: '#15803d', bgColor: '#0a180a', viewers: '38.4K', viewerCount: 38400,
    currentProgram: 'Wildlife SOS', nextProgram: 'Crikey! It\'s the Irwins',
    streamUrl: 'https://a.files.bbci.co.uk/media/live/manifesto/audio/simulcast/hls/nonuk/sbr_low/ak/bbc_world_service.m3u8',
    isHD: false, country: 'USA', tags: ['Animals', 'Documentary', 'Nature'],
    description: 'Extraordinary animal stories from around the world.'
  },
  {
    id: 111, name: 'Fashion TV', genre: 'Lifestyle', emoji: '👗',
    accentColor: '#be185d', bgColor: '#1a0010', viewers: '22.1K', viewerCount: 22100,
    currentProgram: 'Paris Fashion Week', nextProgram: 'Top Models',
    streamUrl: 'https://a.files.bbci.co.uk/media/live/manifesto/audio/simulcast/hls/nonuk/sbr_low/ak/bbc_world_service.m3u8',
    isHD: true, country: 'France', tags: ['Fashion', 'Lifestyle', 'Beauty', 'Runway'],
    description: '24-hour fashion television — runways, models, and trends.'
  },
  {
    id: 112, name: 'Comedy Central', genre: 'Entertainment', emoji: '😂',
    accentColor: '#d97706', bgColor: '#1a0f00', viewers: '55.6K', viewerCount: 55600,
    currentProgram: 'South Park Marathon', nextProgram: 'The Daily Show',
    streamUrl: 'https://a.files.bbci.co.uk/media/live/manifesto/audio/simulcast/hls/nonuk/sbr_low/ak/bbc_world_service.m3u8',
    isHD: true, country: 'USA', tags: ['Comedy', 'Entertainment', 'Shows'],
    description: 'Laugh all day with the world\'s best comedy content.'
  }
]

export const RADIO_GENRES = ['All', 'Music', 'News', 'Sports', 'Talk', 'Jazz', 'Rock', 'Electronic', 'Hip-Hop', 'Classical', 'Country', 'Reggae', 'Lo-Fi', 'Latin', 'Ambient']

export const TV_GENRES = ['All', 'News', 'Sports', 'Documentary', 'Entertainment', 'Music', 'Business', 'Science', 'Lifestyle']

export const FEATURED_STATION = RADIO_STATIONS.find(s => s.isFeatured) ?? RADIO_STATIONS[0]
export const FEATURED_CHANNEL = TV_CHANNELS[0]

export const EPG_TIME_SLOTS = ['Now', '20:00', '21:00', '22:00', '23:00']

export const EPG_GRID = [
  { channel: TV_CHANNELS[0], slots: ['Breaking News LIVE', 'World Report', 'Politics Now', 'Late Edition', 'Overnight'] },
  { channel: TV_CHANNELS[1], slots: ['Premier League', 'Champions League', 'NFL Tonight', 'SportsCenter', 'Late Sports'] },
  { channel: TV_CHANNELS[2], slots: ['Planet Earth III', 'Wild Ocean', 'Amazon Jungle', 'Deep Blue', 'Nature Night'] },
  { channel: TV_CHANNELS[3], slots: ['F1 Grand Prix', 'Tour de France', 'Wimbledon', 'Olympics', 'Sports Wrap'] },
  { channel: TV_CHANNELS[8], slots: ['ISS Live Feed', 'Mission Control', 'Space Science', 'Astronaut Diary', 'Night Sky'] },
]
