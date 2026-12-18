/*
  THE ARTWORK MANIFEST. Add an entry here and the 3D gallery, portfolio, filters,
  services examples and detail page all pick it up. See README.md for the steps.

  Required: id, title, category, image, published
  Optional: thumb, width, height, alt, description, medium, material, dimensions,
            location, year, details, alsoIn [categories], galleryImages [{src, alt}],
            featured (hung larger in 3D), original (source file name)
            wallCrop [x, y, w, h] as fractions: trims the surroundings of a photo
            when it hangs in the 3D gallery. The detail page always shows the full photo.

  Leave anything unknown as null. The site hides it.
  Titles are descriptive working titles until Rohan confirms the real ones.
*/
export const CATEGORIES = [
  'Canvas Paintings', 'Portraits', 'Wall Murals', 'Oil & Acrylic', 'Neon & Fluorescent Art',
  '3D Relief Work', 'POP Artwork', 'Sculptures', 'Fibre Sculptures', 'Thermocol Sculptures',
  'Custom Installations',
];

const A = 'public/assets/';
const work = (folder, id, width, height, original, rest) => ({
  id, image: `${A}${folder}/${id}.webp`, thumb: `${A}${folder}/${id}-sm.webp`, width, height,
  original: `WhatsApp Image 2026-12-08 at 9.53.${original}.jpeg`,
  medium: null, material: null, dimensions: null, location: null, year: null, details: null,
  alsoIn: [], galleryImages: [], featured: false, published: true, ...rest,
});

export const ARTWORKS = [
  work('murals', 'goddess-of-the-sea', 1280, 960, '19 PM (1)', {
    title: 'Goddess of the Sea', category: 'Wall Murals', featured: true, wallCrop: [0.005, 0.02, 0.985, 0.97],
    description: 'A woman in a flame-orange sari walks out of breaking surf at sunset while crowned, horned figures gather in the water behind her.',
    alt: 'Wall mural of a woman in an orange sari rising from ocean waves at sunset, with horned and crowned figures behind her',
    galleryImages: [{ src: `${A}artist/rohan-painting-sea-mural.webp`, alt: 'The artist painting the Goddess of the Sea mural outdoors, with paint pots at his feet' }] }),
  work('neon', 'neon-panda', 960, 1280, '19 PM (5)', {
    title: 'Neon Panda', category: 'Neon & Fluorescent Art', alsoIn: ['Wall Murals'], featured: true, medium: 'Neon and fluorescent mediums',
    description: 'A panda washed in violet and electric blue sits among glowing leaves and a pink night sky.',
    alt: 'Fluorescent mural of a panda in violet, blue and pink surrounded by glowing leaves' }),
  work('portraits', 'man-with-glasses', 1029, 1280, '20 PM (6)', {
    title: 'Man with Glasses', category: 'Portraits',
    description: 'A close, direct portrait built from warm skin tones against near-black, with the light caught in the lenses.',
    alt: 'Realistic painted portrait of a silver-haired man wearing dark-framed glasses' }),
  work('murals', 'desert-rally', 1280, 960, '17 PM (1)', {
    title: 'Desert Rally', category: 'Wall Murals', featured: true, wallCrop: [0.05, 0.04, 0.91, 0.94],
    description: 'Rally cars tear through a stylised desert of red rock, with an eagle overhead and antelope in the foreground.',
    alt: 'Interior wall mural of rally cars driving through a stylised red desert with wildlife' }),
  work('neon', 'neon-zebra', 960, 1280, '19 PM (4)', {
    title: 'Neon Zebra', category: 'Neon & Fluorescent Art', alsoIn: ['Wall Murals'], medium: 'Neon and fluorescent mediums',
    description: 'A zebra outlined in luminous green stands behind a line of dark foliage.',
    alt: 'Fluorescent mural of a zebra glowing green against blue and red with dark leaves' }),
  work('paintings', 'mother-and-divine-child', 960, 1280, '20 PM (10)', {
    title: 'Mother and Divine Child', category: 'Canvas Paintings', featured: true, wallCrop: [0.135, 0.195, 0.7, 0.602],
    description: 'A devotional painting in a traditional Indian style: a mother cradles a blue-skinned child inside an ornate golden oval, with a smaller scene in each corner.',
    alt: 'Traditional Indian devotional painting of a mother holding a blue-skinned child within a gold ornamental border' }),
  work('murals', 'deer-and-lotus', 960, 1280, '20 PM (3)', {
    title: 'Deer and Lotus', category: 'Wall Murals', featured: true,
    description: 'Two patterned deer stand above rolling hills and pink lotus, painted up the side of a multi-storey building.',
    alt: 'Building-height mural of two decorated deer above green hills and pink lotus flowers' }),
  work('sculptures', 'stag-head', 960, 1280, '20 PM (2)', {
    title: 'Stag Head', category: 'Sculptures',
    description: 'A white stag bust with sweeping antlers, photographed in the workshop.',
    alt: 'White sculpted stag head with tall antlers standing against a brick wall' }),
  work('portraits', 'upward-gaze', 576, 1280, '20 PM (1)', {
    title: 'Upward Gaze', category: 'Portraits', alsoIn: ['Canvas Paintings'], material: 'Canvas', wallCrop: [0.02, 0.055, 0.95, 0.65],
    description: 'An elder with white hair looks up into the light. Every crease of the face is followed with care.',
    alt: 'Large realistic portrait of a white-haired elder looking upward, resting on a wooden stand' }),
  work('murals', 'three-champions', 1280, 960, '20 PM', {
    title: 'Three Champions', category: 'Wall Murals', wallCrop: [0, 0.02, 1, 0.76],
    description: 'Three cheerful fox-like characters wear medals on a deep blue wall, painted around a working doorway.',
    alt: 'Mural of three smiling cartoon fox characters wearing medals on a blue wall above a doorway' }),
  work('relief', 'helmeted-warrior', 1169, 1207, '20 PM (7)', {
    title: 'Helmeted Warrior', category: '3D Relief Work',
    description: 'A bearded warrior in a crested helmet, modelled in relief so that the beard and brow catch the light.',
    alt: 'Pale relief sculpture of a bearded warrior in a crested helmet on a textured wall' }),
  work('paintings', 'warrior-and-great-bird', 1170, 1186, '18 PM', {
    title: 'Warrior and the Great Bird', category: 'Canvas Paintings', wallCrop: [0.01, 0.015, 0.98, 0.965],
    description: 'A swordsman in blue faces a wounded giant bird, its wings filling the frame behind him.',
    alt: 'Painting of a man in blue robes raising a blade beside a giant wounded bird' }),
  work('murals', 'playing-field', 1280, 960, '19 PM (6)', {
    title: 'The Playing Field', category: 'Wall Murals',
    description: 'Children play badminton and cricket across a bright yellow wall that rises above a stairway.',
    alt: 'Bright yellow mural of children playing badminton and cricket, with three people standing below it' }),
  work('portraits', 'elder-in-profile', 1025, 1280, '20 PM (5)', {
    title: 'Elder in Thought', category: 'Portraits', wallCrop: [0, 0, 1, 0.92],
    description: 'A grey-haired man looks down past his glasses. Strong highlights pick out the forehead, stubble and frames.',
    alt: 'Realistic portrait of a grey-haired man in glasses looking downward' }),
  work('installations', 'neon-raceway', 1280, 960, '20 PM (4)', {
    title: 'Neon Raceway', category: 'Custom Installations', alsoIn: ['Neon & Fluorescent Art'], medium: 'Neon and fluorescent mediums', wallCrop: [0, 0, 1, 0.7],
    description: 'A room in progress: a karting panda, checkered flags and a glowing skyline wrap the walls under ultraviolet light.',
    alt: 'Dark room with fluorescent wall art of a panda in a go-kart, checkered flags and a neon city skyline' }),
  work('murals', 'white-tiger', 960, 1280, '20 PM (8)', {
    title: 'White Tiger', category: 'Wall Murals',
    description: 'An amber-eyed white tiger among broad green leaves, caught while the final details were being painted.',
    alt: 'Artist painting the eye of a large white tiger mural on an outdoor wall' }),
  work('portraits', 'portrait-in-saffron', 720, 1280, '20 PM (9)', {
    title: 'Portrait in Saffron', category: 'Portraits', alsoIn: ['Wall Murals'], wallCrop: [0, 0.082, 1, 0.546],
    description: 'A portrait painted directly on the wall, with white hair and beard set against a saffron waistcoat.',
    alt: 'Wall portrait of a white-bearded man in glasses and an orange waistcoat' }),

  // Unpublished placeholders: never shown as finished work. See CONFIG.showPlaceholders.
  { id: 'soon-oil-acrylic', title: 'Oil and acrylic studies', category: 'Oil & Acrylic', image: null, published: false },
  { id: 'soon-pop', title: 'POP ornament panel', category: 'POP Artwork', image: null, published: false },
  { id: 'soon-fibre', title: 'Fibre sculpture', category: 'Fibre Sculptures', image: null, published: false },
  { id: 'soon-thermocol', title: 'Thermocol sculpture', category: 'Thermocol Sculptures', image: null, published: false },
];

// Photographs of the artist. Not artworks, so they never appear as portfolio cards.
export const ARTIST_PHOTOS = {
  portrait: { src: `${A}artist/rohan-portrait.webp`, width: 481, height: 434, original: 'WhatsApp Image 2026-12-08 at 9.53.17 PM.jpeg', alt: 'Rohan Sharma in sunglasses and a maroon T-shirt, outdoors' },
  atWork: { src: `${A}artist/rohan-painting-sea-mural.webp`, width: 1280, height: 960, original: 'WhatsApp Image 2026-12-08 at 9.53.19 PM.jpeg', alt: 'The artist at work on an outdoor wall mural of a woman rising from the sea' },
  outdoors: { src: `${A}artist/rohan-outdoors.webp`, width: 591, height: 1216, original: 'WhatsApp Image 2026-12-08 at 9.53.19 PM (2).jpeg', alt: 'Rohan Sharma wearing aviator sunglasses under a tree' },
  winter: { src: `${A}artist/rohan-winter.webp`, width: 591, height: 1043, original: 'WhatsApp Image 2026-12-08 at 9.53.19 PM (3).jpeg', alt: 'Rohan Sharma in a blue winter jacket and knitted hat' },
};
