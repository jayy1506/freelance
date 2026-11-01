/**
 * Gaurav Dhage Photography & Films (GDPF.IN)
 * Central Production Configuration
 *
 * NOTE FOR CLIENT / DEVELOPER:
 * Do not invent contact details, prices, or ratings.
 * Replace the marked TODO placeholders below with Gaurav Dhage's verified production values.
 */

export const STUDIO_CONFIG = {
  // Brand details
  brandName: 'Gaurav Dhage Photography & Films',
  shortName: 'GDPF',
  domain: 'https://gdpf.in',
  city: 'Nagpur',
  state: 'Maharashtra',
  country: 'India',

  // Contact info (TODO: Update with verified client values)
  phone: '+91 98765 43210',             // TODO: Gaurav Dhage studio phone number
  whatsappNumber: '919876543210',       // TODO: International WhatsApp format without '+' or spaces
  email: 'hello@gdpf.in',               // TODO: Client official booking email address
  
  // Studio address for Nagpur LocalBusiness Schema
  address: {
    street: 'Civil Lines / Dharampeth', // TODO: Client physical studio street address
    city: 'Nagpur',
    postalCode: '440001',               // TODO: Studio postal code
    state: 'Maharashtra',
    country: 'IN',
    latitude: 21.1458,
    longitude: 79.0882
  },

  // Social & External Channels (TODO: Replace with client official URLs)
  social: {
    instagram: 'https://instagram.com/gauravdhagephotography', // TODO: Client Instagram profile
    youtube: 'https://youtube.com/@gauravdhagefilms',          // TODO: Client YouTube channel
    facebook: 'https://facebook.com/gauravdhagephotography',   // TODO: Client Facebook page
    googleReviewsUrl: 'https://g.page/r/gauravdhagephotography'// TODO: Client Google Business Reviews link
  },

  // Dynamic Feeds & Integrations (Optional)
  instagramFeedUrl: '', // TODO: Optional Behold / Elfsight JSON feed URL (falls back to local curated photos if empty)
  calendarIcalUrl: '',  // TODO: Optional Google Calendar iCal public URL for live date sync

  // Private Client Galleries Secret / API Endpoint (Netlify Function or Client WebCrypto)
  clientGalleryApiEndpoint: '/api/client-gallery', // Optional Netlify function or Supabase endpoint
  
  // Audio settings
  audio: {
    ambientSoundtrackUrl: '/audio/ambient-luxury.mp3', // Optional ambient audio
    defaultMuted: true
  }
};
