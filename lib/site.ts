export const site = {
  name: 'Harsiddh Banquet & Events',
  shortName: 'Harsiddh',
  tagline: 'Unforgettable celebrations, beautifully hosted.',
  phoneDisplay: '+91 98765 43210',
  phone: '+919876543210',
  whatsapp: '919876543210',
  email: 'bookings@harsiddhbanquet.in',
  address: 'Nr. Ring Road, Navrangpura',
  city: 'Ahmedabad',
  region: 'Gujarat',
  postalCode: '380009',
  country: 'IN',
  mapsQuery: 'Harsiddh+Banquet+Ahmedabad',
  mapsEmbed:
    'https://www.google.com/maps?q=Navrangpura,+Ahmedabad,+Gujarat&output=embed',
  rating: { value: 4.6, count: 312 },
  hours: [
    { days: 'Monday – Saturday', time: '10:00 AM – 10:00 PM' },
    { days: 'Sunday', time: '9:00 AM – 11:00 PM' },
  ],
};

export type Room = {
  slug: string;
  name: string;
  photo: string;
  capacity: number;
  from: number;
  blurb: string;
};

export const rooms: Room[] = [
  {
    slug: 'grand-hall',
    name: 'Grand Celebration Hall',
    photo:
      'https://images.pexels.com/photos/12688995/pexels-photo-12688995.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    capacity: 600,
    from: 45000,
    blurb: 'Chandelier-lit pillarless hall with a stage, ideal for weddings and receptions.',
  },
  {
    slug: 'crystal-ballroom',
    name: 'Crystal Ballroom',
    photo:
      'https://images.pexels.com/photos/14646749/pexels-photo-14646749.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    capacity: 350,
    from: 32000,
    blurb: 'Elegant ballroom with warm ambience for engagements and receptions.',
  },
  {
    slug: 'lawn',
    name: 'Harsiddh Open Lawn',
    photo:
      'https://images.pexels.com/photos/16120263/pexels-photo-16120263.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    capacity: 900,
    from: 28000,
    blurb: 'Open-air lawn with fairy-light canopy, perfect for sangeet and mehndi nights.',
  },
  {
    slug: 'conference',
    name: 'Ivory Conference Room',
    photo:
      'https://images.pexels.com/photos/16985119/pexels-photo-16985119.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    capacity: 120,
    from: 12000,
    blurb: 'Bright, quiet room for corporate meetings, seminars and birthday gatherings.',
  },
];

export const amenities = [
  'Air-conditioned halls',
  'In-house catering (pure veg options)',
  'Valet parking for 120+ cars',
  'Bridal suite & green rooms',
  'Stage, sound & LED screens',
  'Power backup & lifts',
];

export const gallery = [
  'https://images.pexels.com/photos/12688995/pexels-photo-12688995.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/4717550/pexels-photo-4717550.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/14646749/pexels-photo-14646749.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/16120263/pexels-photo-16120263.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/30215011/pexels-photo-30215011.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/16985119/pexels-photo-16985119.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/4717526/pexels-photo-4717526.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/15621210/pexels-photo-15621210.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
];

export type Store = {
  name: string;
  category: string;
  floor: string;
  hours: string;
};

export const stores: Store[] = [
  { name: 'Westside', category: 'Fashion & Lifestyle', floor: 'Ground Floor', hours: '10 AM – 10 PM' },
  { name: 'Max Fashions', category: 'Value Fashion', floor: 'First Floor', hours: '10 AM – 10 PM' },
  { name: 'Reliance Digital', category: 'Electronics', floor: 'First Floor', hours: '11 AM – 9:30 PM' },
  { name: 'Bata', category: 'Footwear', floor: 'Ground Floor', hours: '10 AM – 10 PM' },
  { name: 'FabIndia', category: 'Ethnic Wear', floor: 'Second Floor', hours: '11 AM – 9 PM' },
  { name: 'Hamleys', category: 'Toys & Games', floor: 'Second Floor', hours: '11 AM – 9 PM' },
  { name: 'Food Court (9 counters)', category: 'Dining', floor: 'Third Floor', hours: '10 AM – 11 PM' },
  { name: 'INOX Cinemas', category: 'Multiplex', floor: 'Third Floor', hours: '9 AM – 12 AM' },
  { name: 'Lake View Café', category: 'Café', floor: 'Third Floor', hours: '10 AM – 11 PM' },
];

export type Offer = {
  title: string;
  detail: string;
  badge: string;
};

export const offers: Offer[] = [
  { badge: 'Flat 40%', title: 'End-of-season fashion sale', detail: 'Across all apparel stores, till 15 January' },
  { badge: 'Buy 1 Get 1', title: 'Movie tickets on Tuesdays', detail: 'INOX Cinemas, on select seats' },
  { badge: '₹500 Off', title: 'On purchases above ₹2,999', detail: 'Show a same-day bill at the help desk for a gift voucher' },
  { badge: 'Kids Eat Free', title: 'Weekends at the food court', detail: 'With every adult meal above ₹249' },
];

export const transit = {
  valet: {
    title: 'Valet service',
    detail:
      'Complimentary valet at the main porch for cars, all through event hours. Our team hands over a tokened slip and returns your car at the porch.',
    points: ['Free for guests', 'Runs all event hours', 'Tokened slip handover'],
  },
  metro: {
    title: 'Nearest metro',
    station: 'Navrangpura Metro Station',
    detail:
      'East exit onto Ring Road, then a 6-minute walk or a 2-minute auto ride. Auto and cab stands are right outside the exit gate.',
    points: ['500 m from venue', '6-minute walk', 'Auto & cab stand at exit'],
  },
  parking: {
    title: 'On-site parking',
    detail:
      'Basement parking for 80 cars plus open-lot space for 120+ cars and 150 two-wheelers. Overflow parking with shuttle at the ground level on event days.',
    points: ['80 basement car bays', '120+ open-lot car spaces', '150 two-wheeler spots'],
  },
};

export function inr(n: number) {
  return '₹' + n.toLocaleString('en-IN');
}

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
