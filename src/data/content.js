import { images } from '../assets/images'

export const navLinks = [
  { label: 'Studio', target: '#studio' },
  { label: 'Work', target: '#work' },
  { label: 'Approach', target: '#approach' },
  { label: 'Contact', target: '#contact' },
]

export const concepts = [
  {
    number: '01',
    title: 'The Art of Living',
    description:
      'Rooms that breathe with the people in them — layered, tactile and quietly generous, where every day feels considered.',
    image: images.story[0],
  },
  {
    number: '02',
    title: 'Quiet Luxury',
    description:
      'Restraint over ornament. Honest materials, precise detailing and a palette that lets light and texture do the talking.',
    image: images.story[1],
  },
  {
    number: '03',
    title: 'Designed Around You',
    description:
      'No two lives are alike. We shape each space around the rituals, memories and habits that make a home unmistakably yours.',
    image: images.story[2],
  },
]

export const projects = [
  {
    name: 'The Contemporary Residence',
    location: 'Bandra, Mumbai',
    category: 'Residential',
    year: '2025',
    image: images.projects[0],
  },
  {
    name: 'The Walnut House',
    location: 'Alibaug, Maharashtra',
    category: 'Private Home',
    year: '2024',
    image: images.projects[1],
  },
  {
    name: 'The Minimalist Villa',
    location: 'Bengaluru, Karnataka',
    category: 'Villa',
    year: '2024',
    image: images.projects[2],
  },
  {
    name: 'The Urban Sanctuary',
    location: 'New Delhi, Delhi',
    category: 'Apartment',
    year: '2023',
    image: images.projects[3],
  },
  {
    name: 'The Modern Heritage Home',
    location: 'Jaipur, Rajasthan',
    category: 'Heritage Residence',
    year: '2023',
    image: images.projects[4],
  },
  {
    name: 'The Quiet Retreat',
    location: 'Lonavala, Maharashtra',
    category: 'Weekend Home',
    year: '2022',
    image: images.projects[5],
  },
]

export const galleryDetails = [
  { title: 'Living Spaces', note: 'The art of gathering', image: images.details[0] },
  { title: 'Kitchens', note: 'Everyday rituals', image: images.details[1] },
  { title: 'Bedrooms', note: 'Rooms of rest', image: images.details[2] },
  { title: 'Materials', note: 'Stone, timber, light', image: images.details[3] },
  { title: 'Staircases', note: 'Sculptural movement', image: images.details[4] },
  { title: 'Ambient Light', note: 'Mood after dusk', image: images.details[5] },
  { title: 'Architectural Details', note: 'The finer things', image: images.details[6] },
  { title: 'Quiet Corners', note: 'Space to pause', image: images.details[7] },
]

export const processSteps = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understanding your lifestyle, vision, and aspirations.',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Transforming ideas into thoughtful architectural concepts.',
  },
  {
    number: '03',
    title: 'Develop',
    description: 'Selecting materials, finishes, lighting, and furnishings.',
  },
  {
    number: '04',
    title: 'Deliver',
    description: 'Bringing every detail together into a finished space.',
  },
]

export const testimonials = [
  {
    quote: 'They understood how we live before they drew a single line. The result is a home that feels utterly, unmistakably us.',
    name: 'Ananya & Rohan Mehta',
    project: 'The Contemporary Residence · Mumbai',
  },
  {
    quote: 'Every material, every sightline, every quiet corner feels intentional. It is calm, warm and endlessly liveable.',
    name: 'Vikram Sethi',
    project: 'The Walnut House · Alibaug',
  },
  {
    quote: 'Working with AARA was effortless. They listened, they refined, and they gave us a space we never want to leave.',
    name: 'Meera Iyer',
    project: 'The Urban Sanctuary · New Delhi',
  },
]
