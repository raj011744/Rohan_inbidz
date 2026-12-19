/*
  THE ARTWORK MANIFEST. Add an entry here and the 3D gallery, portfolio, filters,
  services examples and detail page all pick it up. See README.md for the steps.

  Required: id, title, category, image, published
  Optional: thumb, width, height, alt, description, medium, material, dimensions,
            location, year, details, alsoIn [categories], galleryImages [{src, alt}],
            featured (hung larger in 3D), original (source file name)
            wallCrop [x, y, w, h] as fractions: trims the surroundings of a photo
            when it hangs in the 3D gallery. The detail page always shows the full photo.
            moment: true for photographs of classes and demonstrations (not works for sale)

  Leave anything unknown as null. The site hides it.
  Titles are descriptive working titles until Krishan Kundara confirms the real ones.
*/
export const CATEGORIES = [
  'Portraits', 'Paintings', 'Figure & Still Life', 'Live Demonstrations', 'Classes & Workshops',
];

const A = 'public/assets/';
const work = (folder, id, width, height, original, rest) => ({
  id, image: `${A}${folder}/${id}.webp`, thumb: `${A}${folder}/${id}-sm.webp`, width, height,
  original: `WhatsApp Image ${original}.jpeg`,
  medium: null, material: null, dimensions: null, location: null, year: null, details: null,
  alsoIn: [], galleryImages: [], featured: false, published: true, ...rest,
});

export const ARTWORKS = [
  // ---- Outer wall: his paintings ----
  work('portraits', 'woman-in-red-odhni', 960, 1280, '2026-12-08 at 7.22.24 PM (1)', {
    title: 'Woman in a Red Odhni', category: 'Portraits', featured: true,
    description: 'A smiling village woman framed by a red odhni edged in gold. The face is modelled in warm earth tones; the cloth is left in loose, fast strokes.',
    alt: 'Painted portrait of a smiling Indian woman wearing a red and orange head covering with a gold border' }),
  work('paintings', 'horse-in-red', 1096, 1436, '2026-12-08 at 7.16.04 PM', {
    title: 'Horse in Red', category: 'Paintings', featured: true, wallCrop: [0.14, 0.125, 0.725, 0.715],
    description: 'A white horse in full bridle turns its head against a field of scraped, layered red.',
    alt: 'Framed painting of a white horse with a bridle against a bold red background' }),
  work('portraits', 'the-elder', 1200, 1600, '2026-12-08 at 7.22.25 PM (1)', {
    title: 'The Elder', category: 'Portraits',
    description: 'A white-bearded elder in a turban, built from quick knife-like marks of red, blue and ochre on a pale ground.',
    alt: 'Expressive painted portrait of an elderly man with a white beard and turban in red, blue and ochre strokes' }),
  work('paintings', 'steel-kettle', 1200, 1600, '2026-12-08 at 7.16.03 PM', {
    title: 'Steel Kettle', category: 'Figure & Still Life',
    description: 'A study of reflected light: a steel kettle against near-black, with the highlights laid in single strokes.',
    alt: 'Still life painting of a shiny steel kettle on a dark background' }),
  work('portraits', 'bearded-gentleman', 1200, 1600, '2026-12-08 at 7.22.23 PM', {
    title: 'Bearded Gentleman', category: 'Portraits', featured: true,
    description: 'A grey-bearded man looks straight out of the canvas. The head is fully resolved while the beard dissolves into broken colour.',
    alt: 'Painted portrait of a man with grey hair and beard looking directly at the viewer, on white canvas' }),
  work('paintings', 'street-study', 1200, 1600, '2026-12-08 at 7.16.03 PM (1)', {
    title: 'Market Walk', category: 'Figure & Still Life', alsoIn: ['Paintings'],
    description: 'A woman in a red-bordered sari walks through a busy street, painted from life in broad, confident patches of colour.',
    alt: 'Painting of an older woman in glasses and a white and red sari walking down a street carrying a bag' }),
  work('portraits', 'sideways-glance', 1200, 1600, '2026-12-08 at 7.22.25 PM', {
    title: 'Sideways Glance', category: 'Portraits',
    description: 'A man glances over his shoulder. Grey and rust brushwork sweeps away from a sharply drawn face.',
    alt: 'Painted portrait of a man glancing sideways, with loose grey and rust brushstrokes' }),
  work('paintings', 'lavender-horse', 1439, 1440, '2026-12-08 at 7.22.25 PM (2)', {
    title: 'Lavender Horse', category: 'Paintings', featured: true, wallCrop: [0.21, 0.04, 0.63, 0.93],
    description: 'A large horse drawn in lavender, violet and charcoal line, its mane flaring across a pale ground. Shown with the artist beside it.',
    alt: 'Large painting of a rearing horse in lavender and violet lines, with the artist standing beside it' }),

  // ---- Inner wall: teaching and live demonstrations ----
  work('moments', 'live-portrait-turban', 1600, 1067, '2026-12-03 at 5.06.34 PM', {
    title: 'Portrait in a Saffron Turban, Live', category: 'Live Demonstrations', moment: true, featured: true,
    description: 'Painting an elder in a saffron turban live, in front of an audience.',
    alt: 'Krishan Kundara painting a portrait of an old man in an orange turban on a white canvas' }),
  work('moments', 'figure-sketch-demo', 1080, 1439, '2026-12-03 at 5.06.35 PM (1)', {
    title: 'Figure Sketch Demonstration', category: 'Live Demonstrations', moment: true,
    description: 'Blocking in a standing figure on the easel while students follow every line.',
    alt: 'Krishan Kundara sketching a standing figure on an easel in a classroom' }),
  work('moments', 'workshop-group', 1600, 1200, '2026-12-03 at 5.06.32 PM', {
    title: 'With the Workshop', category: 'Classes & Workshops', moment: true, featured: true,
    description: 'Students and artists gathered together at the end of a workshop.',
    alt: 'Large group of students and artists posing together in a gallery hall' }),
  work('moments', 'finished-demo-portrait', 1200, 1600, '2026-12-03 at 5.06.37 PM', {
    title: 'The Finished Demonstration', category: 'Live Demonstrations', moment: true,
    description: 'A portrait completed during a live session, still on the easel as the audience gathers round.',
    alt: 'A finished painted portrait of an old man on an easel surrounded by students' }),
  work('moments', 'college-studio-class', 1080, 1080, '2026-12-03 at 5.06.50 PM (1)', {
    title: 'Studio Class', category: 'Classes & Workshops', moment: true,
    description: 'Explaining a demonstration piece to students in a college painting studio.',
    alt: 'Krishan Kundara in a blazer pointing to a painting while teaching students in an art studio' }),
  work('moments', 'live-portrait-close', 1600, 900, '2026-12-03 at 5.06.37 PM (2)', {
    title: 'Close to the Canvas', category: 'Live Demonstrations', moment: true,
    description: 'Working into the face of a live portrait, brush in hand and palette at his side.',
    alt: 'Krishan Kundara painting the face of a turbaned man on a large canvas' }),
  work('moments', 'workshop-colour-markers', 1200, 1600, '2026-12-03 at 5.06.36 PM (1)', {
    title: 'Colour Workshop', category: 'Classes & Workshops', moment: true,
    description: 'A packed room watches a colour demonstration, with a fresh set of markers open on the table.',
    alt: 'Students crowding around an easel with a box of colour markers on the table' }),
  work('moments', 'portrait-demo-hall', 1600, 1068, '2026-12-03 at 5.06.45 PM', {
    title: 'Portrait Demonstration', category: 'Live Demonstrations', moment: true,
    description: 'A portrait taking shape in a gallery hall during an art event.',
    alt: 'Krishan Kundara painting a portrait on a white canvas in a hall' }),
  work('moments', 'explaining-the-form', 1080, 1080, '2026-12-03 at 5.06.49 PM (2)', {
    title: 'Explaining the Form', category: 'Classes & Workshops', moment: true,
    description: 'Breaking a drawing problem down into simple steps, the way he teaches on Pencilwala.',
    alt: 'Krishan Kundara gesturing while explaining a drawing to students' }),
  work('moments', 'class-yellow-room', 981, 1600, '2026-12-03 at 5.06.45 PM (2)', {
    title: 'Drawing Class', category: 'Classes & Workshops', moment: true,
    description: 'A portrait drawing taking shape on the easel in a small class.',
    alt: 'Krishan Kundara drawing at an easel in a room with a yellow wall' }),
  work('moments', 'demo-before-audience', 1132, 756, '2026-12-03 at 5.06.33 PM (2)', {
    title: 'Before an Audience', category: 'Live Demonstrations', moment: true,
    description: 'Introducing a demonstration to a full house before the first mark goes down.',
    alt: 'Krishan Kundara speaking beside a blank canvas to a seated audience' }),
  work('moments', 'workshop-crowd', 1600, 1200, '2026-12-03 at 5.06.36 PM (2)', {
    title: 'A Full House', category: 'Classes & Workshops', moment: true,
    description: 'Students on chairs, on the floor and standing, all watching the easel.',
    alt: 'A large crowd of students watching a painting demonstration' }),
];

// Photographs of the artist. Not artworks, so they never appear as portfolio cards.
export const ARTIST_PHOTOS = {
  portrait: { src: `${A}artist/kk-sketching.webp`, width: 1200, height: 1600, original: 'WhatsApp Image 2026-12-03 at 5.06.33 PM (1).jpeg', alt: 'Black and white photo of Krishan Kundara sketching at a drawing board' },
  atWork: { src: `${A}moments/live-portrait-turban.webp`, width: 1600, height: 1067, original: 'WhatsApp Image 2026-12-03 at 5.06.34 PM.jpeg', alt: 'Krishan Kundara painting a portrait live in front of a patterned wall' },
  exhibition: { src: `${A}artist/kk-with-horse-paintings.webp`, width: 1080, height: 735, original: 'WhatsApp Image 2026-12-03 at 5.06.35 PM (2).jpeg', alt: 'Krishan Kundara standing between two large horse paintings in a gallery' },
  presenting: { src: `${A}artist/kk-presenting.webp`, width: 1440, height: 959, original: 'WhatsApp Image 2026-12-03 at 5.06.37 PM (1).jpeg', alt: 'Krishan Kundara presenting beside a projection screen and an easel' },
  banner: { src: `${A}artist/pencilwala-banner.webp`, width: 1600, height: 264, original: 'WhatsApp Image 2026-12-19 at 1.43.23 PM.jpeg', alt: 'Collage of pencil sketches and colour portraits with the Pencilwala wordmark' },
};
