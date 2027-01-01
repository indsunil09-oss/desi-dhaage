/**
 * Central Boutique Configuration — Desi Dhaage (Kota, Rajasthan)
 *
 * Verified details sourced from Desi Dhaage's public listing (desidhaage.co).
 * Update any field here to refresh the entire website before deploying to Netlify.
 */

export const BUSINESS_CONFIG = {
  brandName: 'Desi Dhaage',
  tagline: 'Where Tradition Meets Contemporary Style',
  city: 'Kota, Rajasthan',
  neighbourhood: 'Talwandi',
  founder: 'Anshika Goyal',

  contact: {
    addressLine1: 'C-359, Swami Dayanand Saraswati Road',
    addressLine2: 'Sector - C, Talwandi',
    cityStatePin: 'Kota, Rajasthan 324005',
    country: 'India',
    fullAddress:
      'C-359, Swami Dayanand Saraswati Road, Sector - C, Talwandi, Kota, Rajasthan 324005',
    /** Verified phone & WhatsApp number from desidhaage.co */
    phoneDisplay: '+91 82096 91911',
    phoneHref: 'tel:+918209691911',
    whatsappNumber: '918209691911',
    email: 'Desidhaage.co@gmail.com',
    hours: [
      { days: 'Monday – Sunday', time: '9:00 AM – 7:00 PM IST' },
    ],
  },

  links: {
    /**
     * Replace with the exact official Desi Dhaage Google Maps share link
     * once confirmed by the boutique owner.
     */
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Desi+Dhaage+C-359+Swami+Dayanand+Saraswati+Road+Sector+C+Talwandi+Kota+Rajasthan+324005',
    /**
     * Set to true once the official Google Maps listing URL above is inserted.
     */
    hasVerifiedMapsListingLink: false,
    /**
     * Paste the official Instagram profile URL when confirmed (e.g. https://instagram.com/handle).
     * Leave empty to avoid linking to an unverified profile.
     */
    instagramUrl: '',
    instagramHandle: '',
  },

  /**
   * Controls whether the subtle owner-facing "Photo Slots" checklist trigger
   * appears in the footer/empty frames so real Google Maps photos can be
   * previewed right inside the browser before building for Netlify.
   */
  enableOwnerPhotoPreview: true,

  about: {
    lead: 'Contemporary womenswear rooted in Kota, Rajasthan.',
    paragraphs: [
      'Based in Talwandi, Kota, Desi Dhaage brings together traditional Indian textiles—including regional favourites like Kota Doria and hand-block inspired prints—with relaxed, contemporary silhouettes made for everyday wear and festive occasions.',
      'Founded by Anshika Goyal, the boutique focuses on approachable, small-batch collections spanning kurtis, co-ord sets, dresses, shirts, and classic Indian sets. Every piece can be previewed in person at the Talwandi store or enquired about directly on WhatsApp.',
    ],
  },

  whyChoose: [
    {
      index: '01',
      title: 'Local Talwandi Boutique',
      description:
        'Visit Desi Dhaage in person at Sector - C, Talwandi, Kota—open seven days a week from 9:00 AM to 7:00 PM for relaxed browsing and fittings.',
    },
    {
      index: '02',
      title: 'Direct WhatsApp Enquiries',
      description:
        'Check size availability, colour options, or pricing straight with the boutique team on WhatsApp before visiting or reserving a piece.',
    },
    {
      index: '03',
      title: 'Regional & Everyday Range',
      description:
        'A curated mix of Kota Doria selections, kurtis, co-ord sets, dresses, shirts, and ethnic sets tailored for warm Rajasthani weather and daily comfort.',
    },
    {
      index: '04',
      title: 'Transparent, Small-Batch Focus',
      description:
        'As an independent Kota boutique, collections are refreshed thoughtfully in limited runs rather than mass-market warehouse cycles.',
    },
  ],
} as const;
