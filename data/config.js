// Every site-wide setting lives here. Empty strings mean "not supplied yet".
export const CONFIG = {
  artist: 'Rohan Sharma',
  studio: 'Rohan Sharma Arts',
  tagline: 'Transforming Spaces. Creating Experiences.',
  altTagline: 'Art Beyond Boundaries. Creativity Without Limits.',
  location: 'Delhi, India',
  serviceArea: 'Across India',

  // Country code + number, e.g. '91XXXXXXXXXX'. While empty, WhatsApp buttons show the
  // prepared message with copy + Instagram options instead of opening a chat with nobody.
  whatsapp: '+91 70118 24146',
  instagram: 'https://www.instagram.com/rohansharmaarts/',

  // e.g. 'https://www.example.com'. After changing it run: node tools/build-pages.mjs
  domain: '',

  logo: {
    ivory: 'public/assets/logo/mark-ivory.svg',
    charcoal: 'public/assets/logo/mark-charcoal.svg',
    favicon: 'public/assets/logo/favicon.svg',
    social: 'public/assets/logo/social-share.jpg',
  },

  // Applied to :root at start-up; styles.css holds the same values for first paint.
  colors: {
    wall: '#211F20', page: '#191819', surface: '#292626', 'surface-light': '#343030',
    ink: '#F2EEE7', muted: '#A9A29A', accent: '#D97843', 'accent-light': '#EBA36F',
    border: 'rgba(242,238,231,0.18)', gold: '#B88955',
  },

  gallery: {
    // Categories hung on the inner wall. Everything else goes on the outer wall.
    innerWall: ['Neon & Fluorescent Art', '3D Relief Work', 'POP Artwork', 'Fibre Sculptures',
      'Thermocol Sculptures', 'Sculptures', 'Custom Installations'],
    corridorWidth: 5.8,   // metres
    minOuterRadius: 13.5, // the corridor grows past this as artworks are added
    minGap: 2.4,          // metres of clear wall between works
    focusSeconds: 0.95,
  },

  // Partnership badge. Add `url` once confirmed and the badge becomes a link.
  partner: { name: 'InBidz', label: 'InBidz Partner Artist', logo: 'public/assets/partners/inbidz-mark.svg', url: '' },

  // Show unpublished entries as "More artwork coming soon" cards in the portfolio.
  showPlaceholders: false,

};
