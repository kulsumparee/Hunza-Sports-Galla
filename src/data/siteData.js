// ---------------------------------------------------------------------------
// SINGLE SOURCE OF TRUTH for the website content.
// Edit this file to update events, gallery photos, reels and contact details.
// Only facts published on the Hunza Sports Gala Facebook page are used here.
// ---------------------------------------------------------------------------
import { photo, asset } from '../lib/media'

export const site = {
  name: 'Hunza Sports Gala',
  tagline: 'Unity, Through Sports',
  intro: 'The best and the biggest event of the North',
  category: 'Sports league',
  location: 'Hunza, Gilgit-Baltistan, Pakistan',
  facebook: 'https://www.facebook.com/HunzaSportsGalaa',
  facebookReels: 'https://www.facebook.com/HunzaSportsGalaa/reels/',
  phone: { display: '0347 0916030', href: 'tel:+923470916030' },
  email: 'Aliabadunited11@gmail.com',
  logo: asset('assets/logo/logo.png'),
  logo128: asset('assets/logo/logo-128.webp'),
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'events', label: 'Events' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'highlights', label: 'Highlights' },
  { id: 'contact', label: 'Contact' },
]

// Season 4 opening ceremony and tug of war: announced by the organisers on Facebook.
// The year is not stated in the post; 7 November 2026 is the next 7 November from the
// date the countdown post went up (24 October 2026). Time of day is not announced, so
// the countdown runs to the start of that day, Pakistan time. Change `startsAt` if needed.
export const season4 = {
  label: 'Season 4',
  dateLabel: '7 November',
  title: 'Opening Ceremony & Tug of War',
  startsAt: '2026-11-07T00:00:00+05:00',
}

export const events = {
  upcoming: [
    {
      id: 'season4-opening',
      featured: true,
      status: 'Announced',
      season: 'Season 4',
      title: 'Opening Ceremony & Tug of War',
      dateLabel: '7 November',
      dateNote: 'Announced by the organisers on Facebook',
      description:
        'Season 4 opens with a ceremony and the strength test of tug of war, as announced on the Hunza Sports Gala page.',
      note: 'Venue and schedule: follow the Facebook page for details.',
      image: photo('season4-poster'),
      alt: 'Season 4 poster: a man in a tweed jacket leans forward, with the text Hunza Sports Gala, Season 4, Opening Ceremony, 7 November, Tug of War, and the slogan Unity, Through Sports',
      cta: { label: 'Follow for updates', href: site.facebook, external: true },
    },
    {
      id: 'season4-futsal',
      status: 'Date to be announced',
      season: 'Season 4',
      title: 'Futsal Championship',
      dateLabel: 'Date to be announced on Facebook',
      description:
        'Futsal Showdown: an action-packed futsal event combined with the ultimate test of strength, tug of war.',
      note: 'Venue and schedule: follow the Facebook page for details.',
      image: photo('crowd-banner'),
      alt: 'A large crowd fills terraced stands and the ground beneath a Hunza Sports Gala banner, with mountains out of frame',
      cta: {
        label: 'Watch the announcement',
        href: 'https://www.facebook.com/reel/1464296605085925/',
        external: true,
      },
    },
  ],
  past: [
    {
      id: 'season3-awards',
      status: 'Completed',
      season: 'Season 3',
      title: 'Award Ceremony',
      dateLabel: '22 April 2025',
      description:
        'Prize and trophy presentations in front of the Season 3 backdrop, with teams on stage in green, red and blue jerseys.',
      note: 'Official results are published on the Facebook page.',
      image: photo('s3-ceremony-13'),
      alt: 'A golden trophy is raised among players in blue and red jerseys and officials in front of the Hunza Sports Gala Season 3 backdrop',
      cta: { label: 'See the photos', href: '#gallery' },
    },
  ],
}

// Teaser the page posted on 8 February (year not stated in the post).
export const teaser = {
  date: '8 February',
  quote: 'The most awaited clash is coming soon. Gear up - Brace yourself.',
  source: 'Season 4 teaser, Hunza Sports Gala on Facebook',
}

export const about = {
  quote: 'We return with strength, unity, and tradition.',
  quoteSource: 'From the page\u2019s Nowruz reel',
  facts: [
    { icon: 'MapPin', label: 'Where', value: 'Hunza, Gilgit-Baltistan, Pakistan' },
    { icon: 'Users', label: 'Motto', value: 'Unity, Through Sports' },
    { icon: 'Flag', label: 'Season 4', value: 'Tug of war and futsal' },
    { icon: 'Trophy', label: 'Season 3', value: 'Award ceremony, 22 April 2025' },
  ],
}

// ---------------------------------------------------------------------------
// GALLERY. `category` powers the filter chips. Alt text describes what is visible
// and does not identify anyone. Add a photo: put the file in source-media/originals,
// add it to scripts/build-images.mjs, run `npm run images`, then add an entry here.
// ---------------------------------------------------------------------------
const S3 = 'Season 3 award ceremony, 22 April 2025'
const ceremonyBackdrop = 'in front of the Hunza Sports Gala Season 3 backdrop'

export const galleryCategories = ['All', 'Tug of war', 'Award ceremony', 'Crowd', 'Season 4']

const g = (name, category, caption, alt) => ({ id: name, ...photo(name), category, caption, alt })

export const gallery = [
  g('hero-cover', 'Tug of war', 'Tug of war at sunset, Hunza', 'Three silhouetted men hold a tug-of-war rope above their heads against a golden sunset, with a crowd and the Hunza mountains behind them'),
  g('season4-poster', 'Season 4', 'Season 4 poster: Opening Ceremony and Tug of War, 7 November', 'Season 4 poster: a man in a tweed jacket leans forward, with the text Hunza Sports Gala, Season 4, Opening Ceremony, 7 November, Tug of War'),
  g('tug-of-war-20', 'Tug of war', 'Tug of war action', 'Two competitors lean hard into a tug-of-war rope on sandy ground, with spectators and a tent behind them under a cloudy sky'),
  g('s3-ceremony-13', 'Award ceremony', S3, `A golden trophy is raised among players in blue and red jerseys and officials ${ceremonyBackdrop}`),
  g('crowd-23', 'Crowd', 'Spectators around the ground', 'A dense crowd of spectators lines the edge of a dusty ground, with poplar trees and a snow-dusted peak behind'),
  g('s3-trophy-18', 'Award ceremony', S3, `A player in a red and blue striped jersey holds a golden trophy beside a man in a dark suit ${ceremonyBackdrop}`),
  g('tug-of-war-21', 'Tug of war', 'Tug of war action', 'A team of competitors leans back on a tug-of-war rope across a sandy arena while spectators watch from the far side'),
  g('s3-ceremony-09', 'Award ceremony', S3, `Players in green patterned jerseys and a player in a red and blue striped jersey stand among officials ${ceremonyBackdrop}`),
  g('crowd-banner', 'Crowd', 'A packed ground below the Hunza Sports Gala banner', 'A large crowd fills terraced stands and the ground beneath a Hunza Sports Gala banner'),
  g('s3-ceremony-14', 'Award ceremony', S3, `A player in a blue jersey takes papers from an official, with golden trophies at the left edge ${ceremonyBackdrop}`),
  g('crowd-22', 'Crowd', 'Spectators up close', 'Close-up of spectators in hoodies and caps standing in a crowd, with poplar trees and a snowy peak behind them'),
  g('s3-ceremony-10', 'Award ceremony', S3, `Players in green patterned jerseys stand with officials who hand over papers ${ceremonyBackdrop}`),
  g('s3-ceremony-17', 'Award ceremony', S3, `A player in a blue jersey holds a small golden trophy beside an official in a dark jacket ${ceremonyBackdrop}`),
  g('s3-ceremony-11', 'Award ceremony', S3, `Officials hand papers to players in green jerseys, with a golden trophy at the left edge ${ceremonyBackdrop}`),
  g('s3-ceremony-15', 'Award ceremony', S3, `Officials shake hands with a player in a blue jersey, with golden trophies in the foreground ${ceremonyBackdrop}`),
  g('s3-ceremony-12', 'Award ceremony', S3, `Officials and guests gather near a golden trophy, holding papers ${ceremonyBackdrop}`),
  g('s3-ceremony-16', 'Award ceremony', S3, `A man in a tan jacket shakes hands with a player in a blue jersey, with teammates in blue beside him ${ceremonyBackdrop}`),
  g('s3-ceremony-19', 'Award ceremony', S3, `Golden trophies in the foreground, with officials and guests lined up ${ceremonyBackdrop}`),
  g('s3-ceremony-05', 'Award ceremony', S3, `Guests and officials stand in a line on stage, some holding small papers ${ceremonyBackdrop}`),
  g('s3-ceremony-06', 'Award ceremony', S3, `A man in a light blue sweater holds papers beside a golden trophy, with officials behind him ${ceremonyBackdrop}`),
  g('s3-ceremony-07', 'Award ceremony', S3, `Officials and guests hold papers during the ceremony ${ceremonyBackdrop}`),
  g('s3-ceremony-08', 'Award ceremony', S3, `Two men shake hands on stage, one in a purple vest, with officials and onlookers around them ${ceremonyBackdrop}`),
]

// ---------------------------------------------------------------------------
// REELS. Embedded with Facebook's own video plugin, loaded only when clicked.
// `poster` is a site photo used as the click-to-play background. Reels without a
// known caption use the generic title and the branded poster.
// ---------------------------------------------------------------------------
const reel = (id) => `https://www.facebook.com/reel/${id}/`

export const featuredReels = [
  { id: '1115367038129331', url: reel('1115367038129331'), caption: 'Ready to cheer for your team this season! Which team are you supporting this season?', poster: photo('crowd-22') },
  { id: '1005577735515597', url: reel('1005577735515597'), caption: 'The biggest event in the North is coming! Get ready for something extraordinary. The countdown begins now!', poster: photo('hero-cover') },
  { id: '1464296605085925', url: reel('1464296605085925'), caption: 'FUTSAL SHOWDOWN - HSG Season 4. Get ready for an action-packed futsal event combined with the ultimate test of strength, TUG OF WAR!', poster: photo('season4-poster') },
  { id: '3510149782465930', url: reel('3510149782465930'), caption: 'The excitement is building! From the strength of Tug of War to the thrill of the Futsal Championship, the ultimate sports showdown is coming!', poster: photo('tug-of-war-21') },
  { id: '1548100512923827', url: reel('1548100512923827'), caption: 'As the valleys of Hunza welcome the season of renewal, as Nowruz marks new beginnings, we return with strength, unity, and tradition.', poster: photo('crowd-23') },
]

export const moreReels = ['926889626690037', '2185241235242884', '1734526540829881', '1592661948074380', '2718033615071856'].map(
  (id, i) => ({ id, url: reel(id), caption: 'Hunza Sports Gala reel', label: `Reel ${i + 6}` }),
)

export const season3 = {
  title: 'Season 3 Highlights',
  date: '22 April 2025',
  lead: 'Photos from the Season 3 award ceremony show prize and trophy presentations on stage, with teams in green, red and blue jerseys and a Season 3 backdrop behind them.',
  notes: [
    { icon: 'CalendarDays', title: 'Award ceremony', text: '22 April 2025' },
    { icon: 'Trophy', title: 'Trophy presentations', text: 'Prizes and trophies handed over on stage' },
    { icon: 'Megaphone', title: 'Official results', text: 'Published on the Facebook page' },
  ],
  featured: {
    image: photo('s3-ceremony-13'),
    alt: 'A golden trophy is raised among players in blue and red jerseys and officials in front of the Hunza Sports Gala Season 3 backdrop',
    caption: 'Season 3 award ceremony, 22 April 2025',
  },
  side: {
    image: photo('s3-trophy-18'),
    alt: 'A player in a red and blue striped jersey holds a golden trophy beside a man in a dark suit in front of the Season 3 backdrop',
    caption: 'Trophy presentation',
  },
}
