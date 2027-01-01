/**
 * Central Boutique Configuration — Desi Dhaage (Kota, Rajasthan)
 *
 * Verified details sourced from Desi Dhaage's public storefront signage,
 * official listing (desidhaage.co), and boutique photographs uploaded by the owner.
 */

export const BUSINESS_CONFIG = {
  brandName: 'Desi Dhaage',
  tagline: 'Authentic Handcrafted Sarees and Fabrics from Artisans across India',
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
    phoneDisplay: '+91 82096 91911',
    phoneHref: 'tel:+918209691911',
    whatsappNumber: '918209691911',
    email: 'Desidhaage.co@gmail.com',
    hours: [{ days: 'Monday – Sunday', time: '9:00 AM – 7:00 PM IST' }],
  },

  links: {
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Desi+Dhaage+C-359+Swami+Dayanand+Saraswati+Road+Sector+C+Talwandi+Kota+Rajasthan+324005',
    instagramUrl: '',
    instagramHandle: '',
  },

  /**
   * Real boutique photographs are embedded locally in /public/images/google-maps/
   * and committed directly to GitHub so every visitor sees them immediately.
   */
  enableOwnerPhotoPreview: false,

  about: {
    lead: 'Handcrafted sarees and artisan fabrics in the heart of Kota.',
    paragraphs: [
      'As stated on our Talwandi storefront, Desi Dhaage brings together authentic handcrafted sarees and fabrics from artisans across India—spanning woven handlooms, zari-border silks, ikat drapes, and block-printed textiles.',
      'Founded by Anshika Goyal, the two-level showroom in Sector - C, Talwandi offers relaxed browsing alongside direct WhatsApp enquiries for colours, drapes, and current availability.',
    ],
  },

  whyChoose: [
    {
      index: '01',
      title: 'Handcrafted Across India',
      description:
        'A curated boutique showcase dedicated to authentic handcrafted sarees and artisan-woven fabrics displayed in Talwandi, Kota.',
    },
    {
      index: '02',
      title: 'Two-Level Kota Showroom',
      description:
        'Open Monday to Sunday from 9:00 AM to 7:00 PM IST for unhurried browsing across wooden display tables and full-height racks.',
    },
    {
      index: '03',
      title: 'Personal WhatsApp Styling',
      description:
        'Message the boutique team directly on WhatsApp to confirm colours, blouse pairings, draping notes, or piece availability before visiting.',
    },
    {
      index: '04',
      title: 'Small-Batch Curation',
      description:
        'Thoughtfully stocked shelves of handloom sarees, ikat weaves, and block-printed yardage rather than mass-market warehouse cycles.',
    },
  ],
} as const;
