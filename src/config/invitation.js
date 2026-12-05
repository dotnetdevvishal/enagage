/**
 * ───────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to change anything on the invitation.
 *  No other file needs to be touched for names, venue, contacts or date.
 * ───────────────────────────────────────────────────────────────
 */
export const invitation = {
  siteTitle: 'Vishal & Simran – Engagement Invitation',

  intro: {
    together: 'Together With Their Families',
    invite: 'We Joyfully Invite You To Celebrate The Engagement Ceremony Of',
  },

  couple: {
    // The golden symbol shown between the two names.
    // Change to 'WITH' if you prefer that wording instead.
    connector: '&',
    groom: {
      name: 'VISHAL PARIHAR',
      short: 'Vishal',
      relation: 'Son of',
      father: 'Shri Govind Singh',
      mother: 'Smt. Rekha Devi',
    },
    bride: {
      name: 'SIMRAN',
      short: 'Simran',
      relation: 'Daughter of',
      father: 'Shri Bhanu Pratap',
      mother: 'Smt. Chandrakanti Devi',
    },
  },

  event: {
    title: 'ENGAGEMENT CELEBRATION',
    // ── Not announced yet. Fill these in later and the
    //    "Date & Time" section appears automatically.
    //    Example:  date: 'Sunday, 14 February 2027'   time: '6:00 PM onwards'
    date: '14-December-2026',
    time: '7:00 PM onwards',
  },

  venue: {
    label: 'Venue',
    name: 'LOTUS GARDEN',
    address: 'Near Ram Janki Mandir, Power House, Hansari, Jhansi.',
    mapsEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3603.828299680647!2d78.55431759999999!3d25.410557399999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39777100351f6ba5%3A0x680d6fdc1f39970f!2sLotus%20Garden!5e0!3m2!1sen!2sin!4v1796375085532!5m2!1sen!2sin',
    // Opens Google Maps navigation straight to the garden (coordinates taken
    // from the embed link above).
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=25.4105574,78.5543176',
  },

  contacts: {
    countryCode: '91', // used for tel: and wa.me links
    groom: { label: "GROOM'S FAMILY", name: 'Govind Singh', phone: '9956707802' },
    bride: { label: "BRIDE'S FAMILY", name: '', phone: '7905504393' },
  },

  closing: {
    blessing: 'With Love & Blessings',
    thanks: 'Thank You',
    thanksLine: 'Your presence will make our celebration complete.',
  },

  music: {
    // true  → music begins when the visitor taps the ribbon (a user gesture,
    //         so it is allowed) and they can pause it with the button.
    // false → music only starts when they press the music button themselves.
    startOnOpen: true,
  },

  // Title used by the native share sheet. The message itself is built in
  // src/utils/share.js from the details above.
  share: {
    title: "You're Cordially Invited – Vishal & Simran",
  },
};
