// Every site-wide setting lives here. Empty strings mean "not supplied yet".
export const CONFIG = {
  artist: 'K. Krishan Kundara',
  firstName: 'Krishan Sir',      // used in "Hello …!" at the top of WhatsApp messages
  studio: 'Pencilwala',
  tagline: 'A true artist creates art, but a true teacher creates artists.',
  altTagline: 'Anyone can draw. Let me make it simple.',
  location: 'Jaipur, Rajasthan',
  serviceArea: 'Classes online and across India',

  // Country code + number. While empty, WhatsApp buttons show the
  // prepared message with copy + Instagram options instead of opening a chat with nobody.
  whatsapp: '+91 83760 60537',
  instagram: 'https://www.instagram.com/kkrishankundara/',
  instagramHandle: '@kkrishankundara',
  youtube: 'https://www.youtube.com/@PenciLWala',
  youtubeHandle: '@PenciLWala',

  // e.g. 'https://www.example.com'. After changing it run: node tools/build-pages.mjs
  domain: '',

  logo: {
    mark: 'public/assets/logo/mark.png',       // the red circle portrait logo
    favicon: 'public/assets/logo/favicon.png',
    social: 'public/assets/logo/social-share.jpg',
  },

  // Applied to :root at start-up; styles.css holds the same values for first paint.
  // Taken from the logo: signal red, ink black and paper white, on graphite.
  colors: {
    wall: '#1C1A1B', page: '#121011', surface: '#1F1C1D', 'surface-light': '#2B2728',
    ink: '#F7F4EF', muted: '#A9A3A0', accent: '#EC2427', 'accent-light': '#FF5C5F',
    border: 'rgba(247,244,239,0.16)', gold: '#8F8A86',
  },

  gallery: {
    // Categories hung on the inner wall. Everything else goes on the outer wall.
    innerWall: ['Live Demonstrations', 'Classes & Workshops'],
    corridorWidth: 5.8,   // metres
    minOuterRadius: 11,   // the corridor grows past this as artworks are added
    minGap: 2.4,          // metres of clear wall between works
    focusSeconds: 0.95,
    // Wall lettering that fills long gaps on the inner wall.
    lettering: ['Pencilwala', 'Anyone can draw', 'A true teacher creates artists'],
  },

  // Partnership badge. Set to null to hide it. Add `url` and the badge becomes a link.
  partner: { name: 'InBidz', label: 'InBidz Partner Studio', logo: 'public/assets/partners/inbidz-mark.svg', url: '' },

  // Show unpublished entries as "More artwork coming soon" cards in the portfolio.
  showPlaceholders: false,
};
