import type { Destination } from '../types/destination';

export const destinations: Destination[] = [
  {
    id: 1,
    name: 'Prague',
    country: 'Czech Republic',
    location: 'Prague, Czech Republic',
    category: 'City Break',
    description:
      'A perfect destination for architecture, cafés, bridges, and romantic night walks.',
    heroImage:
      'https://images.unsplash.com/photo-1541849546-216549ae216d?auto=format&fit=crop&w=1200&q=80',
    tags: ['historic', 'walkable', 'architecture'],
    itinerary: [
      {
        dayLabel: 'Day 1',
        theme: 'Old Town Essentials',
        activities: [
          {
            time: '09:00',
            title: 'Old Town Square',
            description: 'Start with the Astronomical Clock and walk through the historic center.',
          },
          {
            time: '13:00',
            title: 'Local lunch',
            description: 'Try traditional Czech food in a cozy restaurant near the square.',
          },
          {
            time: '18:30',
            title: 'Charles Bridge sunset',
            description: 'End the day with golden hour views and street musicians.',
          },
        ],
      },
      {
        dayLabel: 'Day 2',
        theme: 'Castle & Culture',
        activities: [
          {
            time: '10:00',
            title: 'Prague Castle',
            description: 'Explore courtyards, St. Vitus Cathedral, and panoramic viewpoints.',
          },
          {
            time: '14:00',
            title: 'Lesser Town stroll',
            description: 'Walk among baroque streets and charming cafés.',
          },
          {
            time: '19:00',
            title: 'River dinner',
            description: 'Dinner near the Vltava with night views of the city.',
          },
        ],
      },
      {
        dayLabel: 'Day 3',
        theme: 'Slow & Scenic',
        activities: [
          {
            time: '09:30',
            title: 'Coffee and pastry stop',
            description: 'Relax in a minimalist café before the final explorations.',
          },
          {
            time: '12:30',
            title: 'Museum or gallery',
            description: 'Choose a cultural stop depending on your pace and interests.',
          },
          {
            time: '17:00',
            title: 'Souvenirs and last walk',
            description: 'Wrap up the trip with gifts and one final scenic walk.',
          },
        ],
      },
    ],
  },
  {
    id: 2,
    name: 'Kyoto',
    country: 'Japan',
    location: 'Kyoto, Japan',
    category: 'Culture',
    description:
      'Temples, bamboo groves, tea culture, and peaceful streets for a slower travel rhythm.',
    heroImage:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
    tags: ['temples', 'tea', 'traditional'],
    itinerary: [
      {
        dayLabel: 'Day 1',
        theme: 'Classic Kyoto',
        activities: [
          {
            time: '08:30',
            title: 'Fushimi Inari Shrine',
            description: 'Visit early to enjoy the torii gates with fewer crowds.',
          },
          {
            time: '13:00',
            title: 'Lunch in Gion',
            description: 'Enjoy traditional Japanese dishes in one of Kyoto’s iconic districts.',
          },
          {
            time: '17:30',
            title: 'Evening in Gion',
            description: 'Walk through lantern-lit alleys and historic wooden facades.',
          },
        ],
      },
      {
        dayLabel: 'Day 2',
        theme: 'Nature & Reflection',
        activities: [
          {
            time: '09:00',
            title: 'Arashiyama Bamboo Grove',
            description: 'Take a calm walk through one of Kyoto’s most famous natural landmarks.',
          },
          {
            time: '12:30',
            title: 'River area lunch',
            description: 'Pause near the water for a scenic meal.',
          },
          {
            time: '16:00',
            title: 'Temple visit',
            description: 'Spend the afternoon in a quieter temple complex for reflection.',
          },
        ],
      },
      {
        dayLabel: 'Day 3',
        theme: 'Tea & Design',
        activities: [
          {
            time: '10:00',
            title: 'Tea ceremony',
            description: 'Experience traditional tea culture with guided explanation.',
          },
          {
            time: '14:00',
            title: 'Craft shops',
            description: 'Explore ceramics, stationery, and handmade souvenirs.',
          },
          {
            time: '18:00',
            title: 'Final dinner',
            description: 'Close the trip with a special seasonal dinner.',
          },
        ],
      },
    ],
  },
  {
    id: 3,
    name: 'Antigua Guatemala',
    country: 'Guatemala',
    location: 'Antigua Guatemala, Guatemala',
    category: 'Colonial',
    description:
      'Cobblestone streets, colonial architecture, volcano views, and a warm café culture.',
    heroImage:
      'https://images.unsplash.com/photo-1544737151-6e4b4f8e2353?auto=format&fit=crop&w=1200&q=80',
    tags: ['colonial', 'coffee', 'volcanoes'],
    itinerary: [
      {
        dayLabel: 'Day 1',
        theme: 'Historic Core',
        activities: [
          {
            time: '09:00',
            title: 'Central Park',
            description: 'Start in the heart of the city and explore nearby landmarks.',
          },
          {
            time: '12:30',
            title: 'Local lunch',
            description: 'Enjoy Guatemalan cuisine in a courtyard restaurant.',
          },
          {
            time: '17:30',
            title: 'Santa Catalina Arch',
            description: 'Take photos at sunset with volcano views in the background.',
          },
        ],
      },
      {
        dayLabel: 'Day 2',
        theme: 'Coffee & Crafts',
        activities: [
          {
            time: '10:00',
            title: 'Coffee experience',
            description: 'Visit a café or small coffee experience to understand the local culture.',
          },
          {
            time: '13:30',
            title: 'Artisan shopping',
            description: 'Browse textiles, handcrafted gifts, and local design pieces.',
          },
          {
            time: '18:30',
            title: 'Rooftop dinner',
            description: 'Enjoy dinner with city lights and volcanic silhouettes.',
          },
        ],
      },
      {
        dayLabel: 'Day 3',
        theme: 'Relaxed Departure',
        activities: [
          {
            time: '09:30',
            title: 'Breakfast in a garden café',
            description: 'Take the morning slowly in one of Antigua’s hidden patios.',
          },
          {
            time: '12:00',
            title: 'Museum or ruins',
            description: 'Choose one final cultural stop before leaving.',
          },
          {
            time: '16:00',
            title: 'Last walk',
            description: 'A final stroll through the calm colonial streets.',
          },
        ],
      },
    ],
  },
  {
    id: 4,
    name: 'Lisbon',
    country: 'Portugal',
    location: 'Lisbon, Portugal',
    category: 'Coastal City',
    description:
      'Colorful streets, viewpoints, trams, tiled facades, and vibrant food experiences.',
    heroImage:
      'https://images.unsplash.com/photo-1513735492246-483525079686?auto=format&fit=crop&w=1200&q=80',
    tags: ['viewpoints', 'tram', 'food'],
    itinerary: [
      {
        dayLabel: 'Day 1',
        theme: 'Neighborhood Discovery',
        activities: [
          {
            time: '09:30',
            title: 'Alfama walk',
            description: 'Get lost in Lisbon’s oldest district and enjoy its textures.',
          },
          {
            time: '13:00',
            title: 'Seafood lunch',
            description: 'Taste fresh local flavors in a classic tavern.',
          },
          {
            time: '18:00',
            title: 'Miradouro sunset',
            description: 'Watch the city glow from one of Lisbon’s famous viewpoints.',
          },
        ],
      },
      {
        dayLabel: 'Day 2',
        theme: 'Icons of Lisbon',
        activities: [
          {
            time: '10:00',
            title: 'Tram experience',
            description: 'Ride through the city and observe daily urban life.',
          },
          {
            time: '14:00',
            title: 'Belém area',
            description: 'Visit the riverside district and enjoy iconic pastries.',
          },
          {
            time: '19:00',
            title: 'Night stroll',
            description: 'Explore lively streets with music and local energy.',
          },
        ],
      },
      {
        dayLabel: 'Day 3',
        theme: 'Slow Farewell',
        activities: [
          {
            time: '10:30',
            title: 'Coffee + pastry',
            description: 'Enjoy a calm breakfast in a design-forward café.',
          },
          {
            time: '13:30',
            title: 'Souvenir stop',
            description: 'Pick up ceramics, prints, or local food products.',
          },
          {
            time: '17:30',
            title: 'Final viewpoint',
            description: 'One last panoramic stop before departure.',
          },
        ],
      },
    ],
  },
  {
    id: 5,
    name: 'Medellín',
    country: 'Colombia',
    location: 'Medellín, Colombia',
    category: 'Urban Escape',
    description:
      'A modern mountain city with innovation, culture, food, and green public spaces.',
    heroImage:
      'https://images.unsplash.com/photo-1544986581-efac024faf62?auto=format&fit=crop&w=1200&q=80',
    tags: ['urban', 'mountains', 'food'],
    itinerary: [
      {
        dayLabel: 'Day 1',
        theme: 'Creative City',
        activities: [
          {
            time: '09:00',
            title: 'Comuna art route',
            description: 'Discover murals and community-led urban transformation.',
          },
          {
            time: '13:00',
            title: 'Lunch in El Poblado',
            description: 'Try a modern local restaurant with fresh flavors.',
          },
          {
            time: '18:30',
            title: 'Night café stop',
            description: 'End the day with coffee and city lights.',
          },
        ],
      },
      {
        dayLabel: 'Day 2',
        theme: 'Nature & Innovation',
        activities: [
          {
            time: '10:00',
            title: 'Botanical garden',
            description: 'A calm start surrounded by green spaces.',
          },
          {
            time: '14:00',
            title: 'Innovation district',
            description: 'See how design and urban planning shape the city.',
          },
          {
            time: '19:00',
            title: 'Dinner with live music',
            description: 'Enjoy the city’s nightlife in a relaxed atmosphere.',
          },
        ],
      },
      {
        dayLabel: 'Day 3',
        theme: 'Easy Departure',
        activities: [
          {
            time: '09:30',
            title: 'Breakfast spot',
            description: 'Slow morning with coffee and local bakery items.',
          },
          {
            time: '12:30',
            title: 'Shopping or art stop',
            description: 'Choose one final stop based on your mood.',
          },
          {
            time: '16:30',
            title: 'Wrap-up walk',
            description: 'A short final city walk before heading out.',
          },
        ],
      },
    ],
  },
  {
    id: 6,
    name: 'Cartagena',
    country: 'Colombia',
    location: 'Cartagena, Colombia',
    category: 'Coastal Heritage',
    description:
      'Colorful facades, warm weather, historic streets, and Caribbean atmosphere.',
    heroImage:
      'https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1200&q=80',
    tags: ['coastal', 'historic', 'caribbean'],
    itinerary: [
      {
        dayLabel: 'Day 1',
        theme: 'Walled City',
        activities: [
          {
            time: '09:00',
            title: 'Historic center walk',
            description: 'Explore plazas, churches, and colorful colonial facades.',
          },
          {
            time: '13:00',
            title: 'Seafood lunch',
            description: 'Taste Caribbean-inspired local dishes.',
          },
          {
            time: '18:30',
            title: 'Sunset on the walls',
            description: 'Watch the city glow as the evening begins.',
          },
        ],
      },
      {
        dayLabel: 'Day 2',
        theme: 'Culture & Rhythm',
        activities: [
          {
            time: '10:00',
            title: 'Museum stop',
            description: 'Spend the morning learning about local history and culture.',
          },
          {
            time: '14:00',
            title: 'Café break',
            description: 'Pause in a shaded patio with tropical colors all around.',
          },
          {
            time: '20:00',
            title: 'Night music',
            description: 'Close the day with lively sounds and street energy.',
          },
        ],
      },
      {
        dayLabel: 'Day 3',
        theme: 'Relaxed Ending',
        activities: [
          {
            time: '09:30',
            title: 'Slow breakfast',
            description: 'Take your time before the final hours in the city.',
          },
          {
            time: '12:30',
            title: 'Final shopping',
            description: 'Pick up handmade souvenirs and local products.',
          },
          {
            time: '16:30',
            title: 'Goodbye walk',
            description: 'A last stroll through warm streets before departure.',
          },
        ],
      },
    ],
  },
];