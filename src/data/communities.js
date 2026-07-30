/*
 * ============================================================================
 * TODO: REPLACE WITH REAL DATA
 * ============================================================================
 *
 * Every value below is realistic PLACEHOLDER data written to exercise the
 * layouts. Nothing here has been confirmed with the office. Before this site
 * goes live, replace at minimum:
 *
 *   - rent, deposit          (unknown for address-listed homes; invented for
 *                             the remaining floor plans — must match the rent roll)
 *   - status, availableDate  (invented, must match actual vacancy)
 *   - bedrooms, bathrooms, squareFeet (unknown for address-listed homes)
 *   - coordinates            (approximate points, not surveyed pins)
 *   - description, amenities (written from assumption, not from a walkthrough)
 *   - petPolicy, parking, laundry, utilitiesIncluded
 *   - every image path       (see /public/images/README-IMAGE-SPECS.md)
 *
 * CONFIRMED REAL DATA (from the client, safe to keep):
 *   - the five property names
 *   - everything in `office` below
 *   - Enchanted Oaks: all 30 unit addresses on Weeping Oak Dr and Oakridge Dr,
 *     Pasadena TX 77503
 *   - Riviera Palm: all 16 unit addresses on Triza Gennedy Dr, Elaine Mac Ln,
 *     Amanda and Gennedy Dr, Deer Park TX 77536
 *   - Memon Lane: all 12 unit addresses on Memon Lane, Deer Park TX 77536
 *   - Fairmont: both unit addresses on Fairmont Parkway, La Porte TX 77571
 *   - Memons Living Trust Homes: all 17 house addresses
 *
 * Adding a community? Append an object to the array. Routes, the rail, the
 * availability page, the sitemap and the JSON-LD all build themselves from it.
 * See README.md.
 * ============================================================================
 */

export const office = {
  name: 'Memons Living Trust',
  address: '3810 Bogota Drive',
  city: 'Pasadena',
  state: 'Texas',
  stateShort: 'TX',
  zip: '77505',
  phones: ['713-557-7547', '713-562-2173'],
  fax: '281-487-0312',
  emails: ['Manzoorm786@aol.com', 'Amberm786@aol.com'],
  // TODO: confirm real office hours with the office.
  hours: [
    { days: 'Monday – Friday', time: '9:00 AM – 5:00 PM' },
    { days: 'Saturday', time: '10:00 AM – 2:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
};

/**
 * Turn a phone string into a tel: href. Keeps the display format intact.
 * @param {string} phone e.g. '713-557-7547'
 */
export function telHref(phone) {
  return `tel:+1${phone.replace(/\D/g, '')}`;
}

export const communities = [
  {
    slug: 'enchanted-oaks-townhouses',
    name: 'Enchanted Oaks Townhouses',
    shortName: 'Enchanted Oaks',
    tagline: 'Thirty two-story townhouses on Weeping Oak and Oakridge, under mature oaks.',
    address: 'Weeping Oak Drive & Oakridge Drive',
    city: 'Pasadena',
    state: 'TX',
    zip: '77503',
    neighborhood: 'Weeping Oak & Oakridge',
    isHouseCollection: true, // units are real addresses, not repeating floor plans
    description: [
      'Enchanted Oaks is a townhouse community on Weeping Oak Drive and Oakridge Drive in Pasadena, 77503. Thirty homes in total, listed individually below by address — twelve on Weeping Oak and eighteen on Oakridge.',
      'The units are two-story brick townhouses, with the living room and kitchen on the ground floor and the bedrooms upstairs. Residents park in an assigned space outside their own door. The oaks the property is named for are original to the lot and shade much of the parking.',
      'It is a quiet community with mostly long-term residents, and several families here have renewed for more than a decade. Because turnover is low, homes are often spoken for before they are listed — call the office and ask what is coming up.',
    ],
    heroImage: '/images/communities/enchanted-oaks/hero.svg',
    heroAlt:
      'Two-story brick townhouses at Enchanted Oaks with mature live oaks shading the parking area and a mown interior lawn.',
    gallery: [],
    amenities: [
      'Assigned parking, one space per unit',
      'On-site laundry room',
      'Mature shade trees',
      'Interior lawn and picnic area',
      'Central air and heat',
      'Gas range in every unit',
      'Private patio on ground-floor units',
      'On-site maintenance',
    ],
    petPolicy:
      'Cats and dogs under 25 lbs are allowed, two per unit. $300 non-refundable pet fee per animal, plus $25 per month per animal. Breed restrictions apply — ask the office.', // TODO: confirm
    parking: 'One assigned uncovered space per unit.', // TODO: confirm
    laundry: 'Shared on-site laundry room. No washer/dryer connections in units.', // TODO: confirm
    utilitiesIncluded: ['Water', 'Trash', 'Sewer'], // TODO: confirm
    coordinates: { lat: 29.6580, lng: -95.1350 }, // TODO: confirm exact pin
    units: [
      { id: 'eo-1803-a-weeping-oak', floorPlanName: '1803 A Weeping Oak', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-1803-a-weeping-oak.svg', floorPlanAlt: 'Two-story brick townhouse at 1803 A Weeping Oak in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-1803-b-weeping-oak', floorPlanName: '1803 B Weeping Oak', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-1803-b-weeping-oak.svg', floorPlanAlt: 'Two-story brick townhouse at 1803 B Weeping Oak in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-1807-weeping-oak', floorPlanName: '1807 Weeping Oak', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'available', availableDate: '2026-08-20', floorPlanImage: '/images/communities/enchanted-oaks/unit-1807-weeping-oak.svg', floorPlanAlt: 'Two-story brick townhouse at 1807 Weeping Oak in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-1811-weeping-oak', floorPlanName: '1811 Weeping Oak', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-1811-weeping-oak.svg', floorPlanAlt: 'Two-story brick townhouse at 1811 Weeping Oak in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-1903-weeping-oak', floorPlanName: '1903 Weeping Oak', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-1903-weeping-oak.svg', floorPlanAlt: 'Two-story brick townhouse at 1903 Weeping Oak in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-1906-weeping-oak', floorPlanName: '1906 Weeping Oak', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-1906-weeping-oak.svg', floorPlanAlt: 'Two-story brick townhouse at 1906 Weeping Oak in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-1907-weeping-oak', floorPlanName: '1907 Weeping Oak', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-1907-weeping-oak.svg', floorPlanAlt: 'Two-story brick townhouse at 1907 Weeping Oak in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-1910-weeping-oak', floorPlanName: '1910 Weeping Oak', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-1910-weeping-oak.svg', floorPlanAlt: 'Two-story brick townhouse at 1910 Weeping Oak in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-1911-weeping-oak', floorPlanName: '1911 Weeping Oak', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'available', availableDate: '2026-09-05', floorPlanImage: '/images/communities/enchanted-oaks/unit-1911-weeping-oak.svg', floorPlanAlt: 'Two-story brick townhouse at 1911 Weeping Oak in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-1914-weeping-oak', floorPlanName: '1914 Weeping Oak', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-1914-weeping-oak.svg', floorPlanAlt: 'Two-story brick townhouse at 1914 Weeping Oak in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-1915-weeping-oak', floorPlanName: '1915 Weeping Oak', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-1915-weeping-oak.svg', floorPlanAlt: 'Two-story brick townhouse at 1915 Weeping Oak in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-1918-weeping-oak', floorPlanName: '1918 Weeping Oak', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-1918-weeping-oak.svg', floorPlanAlt: 'Two-story brick townhouse at 1918 Weeping Oak in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-4303-oakridge-dr', floorPlanName: '4303 Oakridge Dr', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-4303-oakridge-dr.svg', floorPlanAlt: 'Two-story brick townhouse at 4303 Oakridge Dr in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-4307-oakridge-dr', floorPlanName: '4307 Oakridge Dr', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-4307-oakridge-dr.svg', floorPlanAlt: 'Two-story brick townhouse at 4307 Oakridge Dr in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-4311-oakridge-dr', floorPlanName: '4311 Oakridge Dr', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-4311-oakridge-dr.svg', floorPlanAlt: 'Two-story brick townhouse at 4311 Oakridge Dr in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-4315-oakridge-dr', floorPlanName: '4315 Oakridge Dr', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'available', availableDate: '2026-08-29', floorPlanImage: '/images/communities/enchanted-oaks/unit-4315-oakridge-dr.svg', floorPlanAlt: 'Two-story brick townhouse at 4315 Oakridge Dr in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-4319-oakridge-dr', floorPlanName: '4319 Oakridge Dr', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-4319-oakridge-dr.svg', floorPlanAlt: 'Two-story brick townhouse at 4319 Oakridge Dr in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-4323-oakridge-dr', floorPlanName: '4323 Oakridge Dr', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-4323-oakridge-dr.svg', floorPlanAlt: 'Two-story brick townhouse at 4323 Oakridge Dr in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-4327-oakridge-dr', floorPlanName: '4327 Oakridge Dr', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-4327-oakridge-dr.svg', floorPlanAlt: 'Two-story brick townhouse at 4327 Oakridge Dr in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-4331-oakridge-dr', floorPlanName: '4331 Oakridge Dr', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-4331-oakridge-dr.svg', floorPlanAlt: 'Two-story brick townhouse at 4331 Oakridge Dr in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-4330-oakridge-dr', floorPlanName: '4330 Oakridge Dr', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-4330-oakridge-dr.svg', floorPlanAlt: 'Two-story brick townhouse at 4330 Oakridge Dr in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-4334-oakridge-dr', floorPlanName: '4334 Oakridge Dr', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'available', availableDate: '2026-09-19', floorPlanImage: '/images/communities/enchanted-oaks/unit-4334-oakridge-dr.svg', floorPlanAlt: 'Two-story brick townhouse at 4334 Oakridge Dr in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-4335-oakridge-dr', floorPlanName: '4335 Oakridge Dr', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-4335-oakridge-dr.svg', floorPlanAlt: 'Two-story brick townhouse at 4335 Oakridge Dr in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-4339-oakridge-dr', floorPlanName: '4339 Oakridge Dr', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-4339-oakridge-dr.svg', floorPlanAlt: 'Two-story brick townhouse at 4339 Oakridge Dr in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-4343-oakridge-dr', floorPlanName: '4343 Oakridge Dr', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-4343-oakridge-dr.svg', floorPlanAlt: 'Two-story brick townhouse at 4343 Oakridge Dr in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-4347-oakridge-dr', floorPlanName: '4347 Oakridge Dr', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-4347-oakridge-dr.svg', floorPlanAlt: 'Two-story brick townhouse at 4347 Oakridge Dr in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-4342-oakridge-dr', floorPlanName: '4342 Oakridge Dr', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-4342-oakridge-dr.svg', floorPlanAlt: 'Two-story brick townhouse at 4342 Oakridge Dr in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-4338-oakridge-dr', floorPlanName: '4338 Oakridge Dr', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-4338-oakridge-dr.svg', floorPlanAlt: 'Two-story brick townhouse at 4338 Oakridge Dr in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-4351-a-oakridge-dr', floorPlanName: '4351 A Oakridge Dr', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/enchanted-oaks/unit-4351-a-oakridge-dr.svg', floorPlanAlt: 'Two-story brick townhouse at 4351 A Oakridge Dr in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
      { id: 'eo-4351-b-oakridge-dr', floorPlanName: '4351 B Oakridge Dr', streetCity: 'Pasadena, TX 77503', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'coming-soon', availableDate: '2026-11-01', floorPlanImage: '/images/communities/enchanted-oaks/unit-4351-b-oakridge-dr.svg', floorPlanAlt: 'Two-story brick townhouse at 4351 B Oakridge Dr in Pasadena, with white trim and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Assigned parking'] },
    ],
  },

  {
    slug: 'riviera-palm-homes',
    name: 'Riviera Palm Homes',
    shortName: 'Riviera Palm',
    tagline: 'Sixteen single-level homes across four streets in Deer Park.',
    address: 'Triza Gennedy Dr, Elaine Mac Ln, Amanda & Gennedy Dr',
    city: 'Deer Park',
    state: 'TX',
    zip: '77536',
    neighborhood: 'Deer Park',
    isHouseCollection: true, // units are real addresses, not repeating floor plans
    description: [
      'Riviera Palm is a group of sixteen single-level homes in Deer Park, 77536, spread across Triza Gennedy Drive, Elaine Mac Lane, Amanda and Gennedy Drive. Every home is listed individually below by address.',
      'Single level throughout, which makes these the easiest homes in the portfolio to live in if stairs are a problem. Each has its own front door and a covered carport beside it, and washer and dryer connections inside the home rather than a shared laundry room.',
      'Deer Park ISD serves the area, and it is a short drive to Spencer Highway and to the refineries along the ship channel for anyone working that shift.',
    ],
    heroImage: '/images/communities/riviera-palm/hero.svg',
    heroAlt:
      'Single-level brick homes at Riviera Palm with covered carports and palm trees along the front walkway.',
    gallery: [],
    amenities: [
      'Covered carport, one per home',
      'Washer and dryer connections in every unit',
      'Single level, no stairs',
      'No shared walls above or below',
      'Central air and heat',
      'Fenced back yard on select homes',
      'On-site maintenance',
    ],
    petPolicy:
      'Cats and dogs under 40 lbs are allowed, two per home. $300 non-refundable pet fee per animal, plus $25 per month per animal. Breed restrictions apply — ask the office.', // TODO: confirm
    parking: 'One covered carport space per home, directly beside the front door. Street parking for visitors.', // TODO: confirm
    laundry: 'Washer and dryer connections inside every unit. Appliances are not provided.', // TODO: confirm
    utilitiesIncluded: ['Water', 'Trash'], // TODO: confirm
    coordinates: { lat: 29.7050, lng: -95.1180 }, // TODO: confirm exact pin (approx. Deer Park)
    units: [
      { id: 'rp-2313-triza-gennedy-dr', floorPlanName: '2313 Triza Gennedy Dr', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/riviera-palm/unit-2313-triza-gennedy-dr.svg', floorPlanAlt: 'Single-level home at 2313 Triza Gennedy Dr in Deer Park, with a covered carport and front lawn.', photos: [], features: ['Single level', 'Covered carport', 'Laundry connections'] },
      { id: 'rp-2309-triza-gennedy-dr', floorPlanName: '2309 Triza Gennedy Dr', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/riviera-palm/unit-2309-triza-gennedy-dr.svg', floorPlanAlt: 'Single-level home at 2309 Triza Gennedy Dr in Deer Park, with a covered carport and front lawn.', photos: [], features: ['Single level', 'Covered carport', 'Laundry connections'] },
      { id: 'rp-2305-triza-gennedy-dr', floorPlanName: '2305 Triza Gennedy Dr', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'available', availableDate: '2026-08-25', floorPlanImage: '/images/communities/riviera-palm/unit-2305-triza-gennedy-dr.svg', floorPlanAlt: 'Single-level home at 2305 Triza Gennedy Dr in Deer Park, with a covered carport and front lawn.', photos: [], features: ['Single level', 'Covered carport', 'Laundry connections'] },
      { id: 'rp-2301-triza-gennedy-dr', floorPlanName: '2301 Triza Gennedy Dr', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/riviera-palm/unit-2301-triza-gennedy-dr.svg', floorPlanAlt: 'Single-level home at 2301 Triza Gennedy Dr in Deer Park, with a covered carport and front lawn.', photos: [], features: ['Single level', 'Covered carport', 'Laundry connections'] },
      { id: 'rp-2321-elaine-mac-ln', floorPlanName: '2321 Elaine Mac Ln', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/riviera-palm/unit-2321-elaine-mac-ln.svg', floorPlanAlt: 'Single-level home at 2321 Elaine Mac Ln in Deer Park, with a covered carport and front lawn.', photos: [], features: ['Single level', 'Covered carport', 'Laundry connections'] },
      { id: 'rp-2317-elaine-mac-ln', floorPlanName: '2317 Elaine Mac Ln', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'available', availableDate: '2026-09-08', floorPlanImage: '/images/communities/riviera-palm/unit-2317-elaine-mac-ln.svg', floorPlanAlt: 'Single-level home at 2317 Elaine Mac Ln in Deer Park, with a covered carport and front lawn.', photos: [], features: ['Single level', 'Covered carport', 'Laundry connections'] },
      { id: 'rp-2313-elaine-mac-ln', floorPlanName: '2313 Elaine Mac Ln', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/riviera-palm/unit-2313-elaine-mac-ln.svg', floorPlanAlt: 'Single-level home at 2313 Elaine Mac Ln in Deer Park, with a covered carport and front lawn.', photos: [], features: ['Single level', 'Covered carport', 'Laundry connections'] },
      { id: 'rp-2309-elaine-mac-ln', floorPlanName: '2309 Elaine Mac Ln', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/riviera-palm/unit-2309-elaine-mac-ln.svg', floorPlanAlt: 'Single-level home at 2309 Elaine Mac Ln in Deer Park, with a covered carport and front lawn.', photos: [], features: ['Single level', 'Covered carport', 'Laundry connections'] },
      { id: 'rp-2305-elaine-mac-ln', floorPlanName: '2305 Elaine Mac Ln', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/riviera-palm/unit-2305-elaine-mac-ln.svg', floorPlanAlt: 'Single-level home at 2305 Elaine Mac Ln in Deer Park, with a covered carport and front lawn.', photos: [], features: ['Single level', 'Covered carport', 'Laundry connections'] },
      { id: 'rp-2301-elaine-mac-ln', floorPlanName: '2301 Elaine Mac Ln', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/riviera-palm/unit-2301-elaine-mac-ln.svg', floorPlanAlt: 'Single-level home at 2301 Elaine Mac Ln in Deer Park, with a covered carport and front lawn.', photos: [], features: ['Single level', 'Covered carport', 'Laundry connections'] },
      { id: 'rp-201-amanda', floorPlanName: '201 Amanda', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/riviera-palm/unit-201-amanda.svg', floorPlanAlt: 'Single-level home at 201 Amanda in Deer Park, with a covered carport and front lawn.', photos: [], features: ['Single level', 'Covered carport', 'Laundry connections'] },
      { id: 'rp-205-amanda', floorPlanName: '205 Amanda', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/riviera-palm/unit-205-amanda.svg', floorPlanAlt: 'Single-level home at 205 Amanda in Deer Park, with a covered carport and front lawn.', photos: [], features: ['Single level', 'Covered carport', 'Laundry connections'] },
      { id: 'rp-209-amanda', floorPlanName: '209 Amanda', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'available', availableDate: '2026-08-18', floorPlanImage: '/images/communities/riviera-palm/unit-209-amanda.svg', floorPlanAlt: 'Single-level home at 209 Amanda in Deer Park, with a covered carport and front lawn.', photos: [], features: ['Single level', 'Covered carport', 'Laundry connections'] },
      { id: 'rp-213-amanda', floorPlanName: '213 Amanda', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/riviera-palm/unit-213-amanda.svg', floorPlanAlt: 'Single-level home at 213 Amanda in Deer Park, with a covered carport and front lawn.', photos: [], features: ['Single level', 'Covered carport', 'Laundry connections'] },
      { id: 'rp-201-gennedy-dr', floorPlanName: '201 Gennedy Dr', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/riviera-palm/unit-201-gennedy-dr.svg', floorPlanAlt: 'Single-level home at 201 Gennedy Dr in Deer Park, with a covered carport and front lawn.', photos: [], features: ['Single level', 'Covered carport', 'Laundry connections'] },
      { id: 'rp-202-gennedy-dr', floorPlanName: '202 Gennedy Dr', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'coming-soon', availableDate: '2026-10-25', floorPlanImage: '/images/communities/riviera-palm/unit-202-gennedy-dr.svg', floorPlanAlt: 'Single-level home at 202 Gennedy Dr in Deer Park, with a covered carport and front lawn.', photos: [], features: ['Single level', 'Covered carport', 'Laundry connections'] },
    ],
  },

  {
    slug: 'memon-lane-homes',
    name: 'Memon Lane Homes',
    shortName: 'Memon Lane',
    tagline: 'Twelve single-level homes on a private lane in Deer Park.',
    address: 'Memon Lane',
    city: 'Deer Park',
    state: 'TX',
    zip: '77536',
    neighborhood: 'Memon Lane, Deer Park',
    isHouseCollection: true, // units are real addresses, not repeating floor plans
    description: [
      'Memon Lane is a private lane in Deer Park, 77536, with twelve single-level homes on it. Every home is listed individually below by address.',
      'The homes are single-level brick with fenced back yards. Each has its own driveway rather than a shared lot, so parking is directly at the house and there is room for a second vehicle.',
      'Because the lane is small and turnover is low, homes here are usually spoken for before they reach this page. It is the quietest property in the portfolio and the one most often rented by families staying several years — call the office and ask what is coming up.',
    ],
    heroImage: '/images/communities/memon-lane/hero.svg',
    heroAlt:
      'Private lane at Memon Lane Homes with single-level brick houses, driveways and fenced back yards.',
    gallery: [],
    amenities: [
      'Private driveway at every home',
      'Fenced back yard',
      'Single level, no stairs',
      'Washer and dryer connections in every unit',
      'Central air and heat',
      'Twelve homes total, private lane',
      'On-site maintenance',
    ],
    petPolicy:
      'Cats and dogs are allowed with a fenced yard, two per home. $300 non-refundable pet fee per animal, plus $25 per month per animal. Breed restrictions apply — ask the office.', // TODO: confirm
    parking: 'Private driveway at each home, room for two vehicles. No shared lot.', // TODO: confirm
    laundry: 'Washer and dryer connections inside every unit. Appliances are not provided.', // TODO: confirm
    utilitiesIncluded: ['Trash'], // TODO: confirm
    coordinates: { lat: 29.7000, lng: -95.1250 }, // TODO: confirm exact pin (approx. Deer Park)
    units: [
      { id: 'ml-117-a-memon-lane', floorPlanName: '117 A Memon Lane', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/memon-lane/unit-117-a-memon-lane.svg', floorPlanAlt: 'Single-level brick home at 117 A Memon Lane in Deer Park, with a private driveway and fenced back yard.', photos: [], features: ['Single level', 'Private driveway', 'Fenced back yard'] },
      { id: 'ml-117-b-memon-lane', floorPlanName: '117 B Memon Lane', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/memon-lane/unit-117-b-memon-lane.svg', floorPlanAlt: 'Single-level brick home at 117 B Memon Lane in Deer Park, with a private driveway and fenced back yard.', photos: [], features: ['Single level', 'Private driveway', 'Fenced back yard'] },
      { id: 'ml-121-memon-lane', floorPlanName: '121 Memon Lane', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'available', availableDate: '2026-09-02', floorPlanImage: '/images/communities/memon-lane/unit-121-memon-lane.svg', floorPlanAlt: 'Single-level brick home at 121 Memon Lane in Deer Park, with a private driveway and fenced back yard.', photos: [], features: ['Single level', 'Private driveway', 'Fenced back yard'] },
      { id: 'ml-201-memon-lane', floorPlanName: '201 Memon Lane', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/memon-lane/unit-201-memon-lane.svg', floorPlanAlt: 'Single-level brick home at 201 Memon Lane in Deer Park, with a private driveway and fenced back yard.', photos: [], features: ['Single level', 'Private driveway', 'Fenced back yard'] },
      { id: 'ml-205-memon-lane', floorPlanName: '205 Memon Lane', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/memon-lane/unit-205-memon-lane.svg', floorPlanAlt: 'Single-level brick home at 205 Memon Lane in Deer Park, with a private driveway and fenced back yard.', photos: [], features: ['Single level', 'Private driveway', 'Fenced back yard'] },
      { id: 'ml-209-memon-lane', floorPlanName: '209 Memon Lane', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/memon-lane/unit-209-memon-lane.svg', floorPlanAlt: 'Single-level brick home at 209 Memon Lane in Deer Park, with a private driveway and fenced back yard.', photos: [], features: ['Single level', 'Private driveway', 'Fenced back yard'] },
      { id: 'ml-213-memon-lane', floorPlanName: '213 Memon Lane', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/memon-lane/unit-213-memon-lane.svg', floorPlanAlt: 'Single-level brick home at 213 Memon Lane in Deer Park, with a private driveway and fenced back yard.', photos: [], features: ['Single level', 'Private driveway', 'Fenced back yard'] },
      { id: 'ml-214-memon-lane', floorPlanName: '214 Memon Lane', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/memon-lane/unit-214-memon-lane.svg', floorPlanAlt: 'Single-level brick home at 214 Memon Lane in Deer Park, with a private driveway and fenced back yard.', photos: [], features: ['Single level', 'Private driveway', 'Fenced back yard'] },
      { id: 'ml-210-memon-lane', floorPlanName: '210 Memon Lane', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'available', availableDate: '2026-08-27', floorPlanImage: '/images/communities/memon-lane/unit-210-memon-lane.svg', floorPlanAlt: 'Single-level brick home at 210 Memon Lane in Deer Park, with a private driveway and fenced back yard.', photos: [], features: ['Single level', 'Private driveway', 'Fenced back yard'] },
      { id: 'ml-206-memon-lane', floorPlanName: '206 Memon Lane', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/memon-lane/unit-206-memon-lane.svg', floorPlanAlt: 'Single-level brick home at 206 Memon Lane in Deer Park, with a private driveway and fenced back yard.', photos: [], features: ['Single level', 'Private driveway', 'Fenced back yard'] },
      { id: 'ml-202-memon-lane', floorPlanName: '202 Memon Lane', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/memon-lane/unit-202-memon-lane.svg', floorPlanAlt: 'Single-level brick home at 202 Memon Lane in Deer Park, with a private driveway and fenced back yard.', photos: [], features: ['Single level', 'Private driveway', 'Fenced back yard'] },
      { id: 'ml-126-memon-lane', floorPlanName: '126 Memon Lane', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'coming-soon', availableDate: '2026-11-10', floorPlanImage: '/images/communities/memon-lane/unit-126-memon-lane.svg', floorPlanAlt: 'Single-level brick home at 126 Memon Lane in Deer Park, with a private driveway and fenced back yard.', photos: [], features: ['Single level', 'Private driveway', 'Fenced back yard'] },
    ],
  },

  {
    slug: 'fairmont-town-houses',
    name: 'Fairmont Town Houses',
    shortName: 'Fairmont',
    tagline: 'Two townhouses on Fairmont Parkway in La Porte.',
    address: '8701 Fairmont Parkway',
    city: 'La Porte',
    state: 'TX',
    zip: '77571',
    neighborhood: 'Fairmont Parkway, La Porte',
    isHouseCollection: true, // units are real addresses, not repeating floor plans
    description: [
      'Fairmont Town Houses sits on Fairmont Parkway in La Porte, 77571. Two homes here, 8701 A and 8701 B, listed individually below.',
      'The townhouses are two-story brick, with the kitchen and living area downstairs and the bedrooms upstairs. Covered parking is assigned, one space per home.',
      'Fairmont Parkway runs straight through to Pasadena and Deer Park, so the location suits anyone commuting along the ship channel. Call the office to ask whether either home is coming open.',
    ],
    heroImage: '/images/communities/fairmont/hero.svg',
    heroAlt:
      'Two-story brick townhouses at Fairmont Town Houses on Fairmont Parkway in La Porte, with covered parking.',
    gallery: [],
    amenities: [
      'Covered assigned parking',
      'Two-story townhouse',
      'Central air and heat',
      'On Fairmont Parkway',
      'On-site maintenance',
    ],
    petPolicy:
      'Cats and dogs under 25 lbs are allowed, two per unit. $300 non-refundable pet fee per animal, plus $25 per month per animal. Breed restrictions apply — ask the office.', // TODO: confirm
    parking: 'One covered assigned space per home.', // TODO: confirm
    laundry: 'Ask the office about laundry connections at this property.', // TODO: confirm
    utilitiesIncluded: ['Water', 'Trash', 'Sewer'], // TODO: confirm
    coordinates: { lat: 29.6690, lng: -95.0400 }, // TODO: confirm exact pin (approx. La Porte)
    units: [
      { id: 'ft-8701-a-fairmont', floorPlanName: '8701 A Fairmont', streetCity: 'La Porte, TX 77571', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/fairmont/unit-8701-a-fairmont.svg', floorPlanAlt: 'Two-story brick townhouse at 8701 A Fairmont in La Porte, with covered parking and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Covered parking'] },
      { id: 'ft-8701-b-fairmont', floorPlanName: '8701 B Fairmont', streetCity: 'La Porte, TX 77571', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'available', availableDate: '2026-09-15', floorPlanImage: '/images/communities/fairmont/unit-8701-b-fairmont.svg', floorPlanAlt: 'Two-story brick townhouse at 8701 B Fairmont in La Porte, with covered parking and an individual entry door.', photos: [], features: ['Two-story townhouse', 'Covered parking'] },
    ],
  },

  /* ==========================================================================
   * MEMONS LIVING TRUST HOMES — single-family rental houses
   * ==========================================================================
   * Seventeen individual houses rather than one apartment property. Addresses
   * are REAL, taken from the photo filenames supplied by the office.
   *
   * Every rent, bedroom, bathroom, square-footage and deposit below is `null`
   * ON PURPOSE. No figures were supplied for these homes, so the site shows
   * "Call for rent" rather than inventing a number that would be wrong on a
   * live listing. Fill any of them in and that home immediately starts showing
   * real figures and joins the price and bedroom filters — no code changes.
   *
   * TODO: confirm with the office, per house —
   *   rent, deposit, bedrooms, bathrooms, squareFeet, status, availableDate
   * TODO: replace the placeholder images with real photography. The supplied
   *   photos were Google Street View captures (one carried a visible Google
   *   watermark) and were NOT used. See public/images/README-IMAGE-SPECS.md
   * ========================================================================== */
  {
    slug: 'memons-living-trust-homes',
    name: 'Memons Living Trust Homes',
    shortName: 'Trust Homes',
    tagline: 'Seventeen single-family houses across Pasadena, Deer Park and La Porte.',
    address: '3810 Bogota Drive', // leasing is handled from the main office
    city: 'Pasadena',
    state: 'TX',
    zip: '77505',
    neighborhood: 'Across Southeast Houston',
    isHouseCollection: true, // units are addresses, not repeating floor plans
    description: [
      'These are individual houses rather than a single property. Each one is a detached single-family home with its own driveway and yard, rented on its own lease. They are spread across Pasadena, Deer Park and La Porte rather than sitting on one lot.',
      'Because each house is different, there are no shared floor plans and no repeating unit types. Bedroom counts, square footage and rent vary house to house, and availability moves independently — one house coming open says nothing about the others.',
      'Rents for these homes are not published on this page. Call the office with the address you are interested in, or ask what is open in a particular school district, and they will tell you what is available and what it costs.',
    ],
    heroImage: '/images/communities/trust-homes/hero.svg',
    heroAlt:
      'Single-family brick homes with attached garages, private driveways and mown front lawns, typical of the Memons Living Trust Homes portfolio.',
    gallery: [],
    amenities: [
      'Detached single-family house',
      'Private driveway',
      'Attached garage on most homes',
      'Fenced back yard on most homes',
      'Single level, no stairs on most homes',
      'Central air and heat',
      'Washer and dryer connections',
      'On-site maintenance',
    ],
    petPolicy: 'Pet policy is set per house. Ask the office about the specific address.', // TODO: confirm
    parking: 'Private driveway at every house. Attached garage on most.', // TODO: confirm
    laundry: 'Washer and dryer connections in the house. Appliances are not provided.', // TODO: confirm
    utilitiesIncluded: [], // TODO: confirm — assumed resident pays all
    coordinates: { lat: 29.6800, lng: -95.1300 }, // TODO: approximate centre of the portfolio
    units: [
      { id: 'mh-1610-garden-park', floorPlanName: '1610 Garden Park', streetCity: 'Pasadena, TX', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'available', availableDate: '2026-08-15', floorPlanImage: '/images/communities/trust-homes/house-1610-garden-park.svg', floorPlanAlt: 'Single-story brick house at 1610 Garden Park with an attached garage and driveway.', photos: [], features: ['Single-family house', 'Attached garage', 'Private driveway'] },
      { id: 'mh-1807-hillshire', floorPlanName: '1807 Hillshire', streetCity: 'Pasadena, TX', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/trust-homes/house-1807-hillshire.svg', floorPlanAlt: 'Single-family house at 1807 Hillshire with a front lawn and driveway.', photos: [], features: ['Single-family house', 'Private driveway'] },
      { id: 'mh-1811-hillshire', floorPlanName: '1811 Hillshire', streetCity: 'Pasadena, TX', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'available', availableDate: '2026-09-01', floorPlanImage: '/images/communities/trust-homes/house-1811-hillshire.svg', floorPlanAlt: 'Single-family house at 1811 Hillshire with a front lawn and driveway.', photos: [], features: ['Single-family house', 'Private driveway'] },
      { id: 'mh-1917-estate', floorPlanName: '1917 Estate', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/trust-homes/house-1917-estate.svg', floorPlanAlt: 'Single-story house at 1917 Estate in Deer Park with an attached garage and fenced yard.', photos: [], features: ['Single-family house', 'Deer Park', 'Attached garage', 'Fenced yard'] },
      { id: 'mh-1921-estate', floorPlanName: '1921 Estate', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'available', availableDate: '2026-08-22', floorPlanImage: '/images/communities/trust-homes/house-1921-estate.svg', floorPlanAlt: 'Single-family house at 1921 Estate in Deer Park with a driveway and front lawn.', photos: [], features: ['Single-family house', 'Deer Park', 'Private driveway'] },
      { id: 'mh-2010-estate', floorPlanName: '2010 Estate', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/trust-homes/house-2010-estate.svg', floorPlanAlt: 'Single-family house at 2010 Estate in Deer Park with a driveway and front lawn.', photos: [], features: ['Single-family house', 'Deer Park', 'Private driveway'] },
      { id: 'mh-2022-estate', floorPlanName: '2022 Estate', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'available', availableDate: '2026-10-01', floorPlanImage: '/images/communities/trust-homes/house-2022-estate.svg', floorPlanAlt: 'Single-family house at 2022 Estate in Deer Park with a driveway and front lawn.', photos: [], features: ['Single-family house', 'Deer Park', 'Private driveway'] },
      { id: 'mh-2033-estate', floorPlanName: '2033 Estate', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/trust-homes/house-2033-estate.svg', floorPlanAlt: 'Single-family house at 2033 Estate in Deer Park with a driveway and front lawn.', photos: [], features: ['Single-family house', 'Deer Park', 'Private driveway'] },
      { id: 'mh-2034-estate', floorPlanName: '2034 Estate', streetCity: 'Deer Park, TX 77536', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/trust-homes/house-2034-estate.svg', floorPlanAlt: 'Single-family house at 2034 Estate in Deer Park with a driveway and front lawn.', photos: [], features: ['Single-family house', 'Deer Park', 'Private driveway'] },
      { id: 'mh-213-dixie', floorPlanName: '213 Dixie', streetCity: 'La Porte, TX', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/trust-homes/house-213-dixie.svg', floorPlanAlt: 'Single-story brick house at 213 Dixie with an attached garage and wide driveway.', photos: [], features: ['Single-family house', 'Attached garage', 'Private driveway'] },
      { id: 'mh-217-dixie', floorPlanName: '217 Dixie', streetCity: 'La Porte, TX', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'available', availableDate: '2026-08-08', floorPlanImage: '/images/communities/trust-homes/house-217-dixie.svg', floorPlanAlt: 'Single-family house at 217 Dixie with a front lawn and driveway.', photos: [], features: ['Single-family house', 'Private driveway'] },
      { id: 'mh-5813-page', floorPlanName: '5813 Page', streetCity: 'Pasadena, TX', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'coming-soon', availableDate: '2026-10-20', floorPlanImage: '/images/communities/trust-homes/house-5813-page.svg', floorPlanAlt: 'Single-family house at 5813 Page with a front lawn and driveway.', photos: [], features: ['Single-family house', 'Private driveway'] },
      { id: 'mh-7421-carrie', floorPlanName: '7421 Carrie', streetCity: 'Houston, TX', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/trust-homes/house-7421-carrie.svg', floorPlanAlt: 'Single-family brick house at 7421 Carrie with an attached garage.', photos: [], features: ['Single-family house', 'Attached garage', 'Private driveway'] },
      { id: 'mh-7421-elbridge', floorPlanName: '7421 Elbridge', streetCity: 'Houston, TX', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/trust-homes/house-7421-elbridge.svg', floorPlanAlt: 'Single-family house at 7421 Elbridge with a driveway and front lawn.', photos: [], features: ['Single-family house', 'Private driveway'] },
      { id: 'mh-7429-w-temperance', floorPlanName: '7429 W Temperance', streetCity: 'Houston, TX', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'occupied', availableDate: null, floorPlanImage: '/images/communities/trust-homes/house-7429-w-temperance.svg', floorPlanAlt: 'Single-family house at 7429 West Temperance with a driveway and front lawn.', photos: [], features: ['Single-family house', 'Private driveway'] },
      { id: 'mh-7433-faith', floorPlanName: '7433 Faith', streetCity: 'Houston, TX', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'available', availableDate: '2026-09-12', floorPlanImage: '/images/communities/trust-homes/house-7433-faith.svg', floorPlanAlt: 'Single-story brick house at 7433 Faith with an attached garage and mature trees.', photos: [], features: ['Single-family house', 'Attached garage', 'Private driveway'] },
      { id: 'mh-7434-evie', floorPlanName: '7434 Evie', streetCity: 'Houston, TX', bedrooms: null, bathrooms: null, squareFeet: null, rent: null, deposit: null, status: 'coming-soon', availableDate: '2026-11-01', floorPlanImage: '/images/communities/trust-homes/house-7434-evie.svg', floorPlanAlt: 'Single-family house at 7434 Evie with a driveway and front lawn.', photos: [], features: ['Single-family house', 'Private driveway'] },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Derived helpers. Everything below computes from the data above —    */
/* no counts or ranges are ever hand-written into a page.              */
/* ------------------------------------------------------------------ */

/*
 * Strip characters that break out of HTML attributes and <script> blocks.
 *
 * Astro escapes body text, but NOT `<` and `>` inside attribute values, and
 * JSON-LD is written into a raw <script> block where a literal "</script>"
 * terminates it early. Since this data is now editable through /admin/ by a
 * non-technical user, anything they paste (a name copied out of Word, an
 * address with an angle bracket) must not be able to corrupt the page.
 *
 * Applied to every string that reaches a title, meta, alt or JSON-LD value.
 */
export function safeText(s) {
  if (typeof s !== 'string') return s;
  return s
    .replace(/[<>]/g, '')          // cannot open or close a tag
    .replace(/\s+/g, ' ')          // newlines would break attributes
    .trim();
}

/*
 * Fail the build on data that would silently break routing.
 *
 * Two duplicate slugs generate two pages at the same URL — the second quietly
 * overwrites the first and a whole property vanishes with no error. An
 * uppercase or spaced slug produces a %20 URL that behaves differently on
 * Hostinger's case-sensitive Linux filesystem than it does locally.
 *
 * Both are now possible because /admin/ generates slugs from names the client
 * types, so catch it at build time rather than after upload.
 */
function assertValidSlugs(list) {
  const seen = new Set();
  for (const c of list) {
    const s = c?.slug;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s ?? '')) {
      throw new Error(
        `Invalid community slug ${JSON.stringify(s)} on "${c?.name}". ` +
        'Slugs must be lowercase letters, numbers and single hyphens.'
      );
    }
    if (seen.has(s)) {
      throw new Error(
        `Duplicate community slug "${s}". Two properties cannot share a URL — ` +
        'one would silently overwrite the other.'
      );
    }
    seen.add(s);
  }
}
assertValidSlugs(communities);

export function getCommunity(slug) {
  return communities.find((c) => c.slug === slug);
}

/** Units that a renter can actually move into. */
export function availableUnits(community) {
  return community.units.filter((u) => u.status === 'available');
}

/** Every available unit across all communities, each tagged with its parent. */
export function allAvailableUnits() {
  return communities.flatMap((c) =>
    c.units
      .filter((u) => u.status === 'available')
      .map((u) => ({
        ...u,
        communitySlug: c.slug,
        communityName: c.name,
        communityShortName: c.shortName,
        neighborhood: c.neighborhood,
      }))
  );
}

/**
 * Lowest and highest rent across every unit, available or not. Used for
 * "from $X". Units with rent === null (price on application) are skipped;
 * if a community prices nothing, both values come back null and the UI shows
 * "Call for rent" instead of a figure.
 */
export function rentRange(community) {
  const rents = community.units.map((u) => u.rent).filter((r) => typeof r === 'number');
  if (rents.length === 0) return { min: null, max: null };
  return { min: Math.min(...rents), max: Math.max(...rents) };
}

/** Bedroom counts offered, ascending and de-duplicated. Skips unknowns. */
export function bedroomRange(community) {
  const beds = [...new Set(
    community.units.map((u) => u.bedrooms).filter((b) => typeof b === 'number')
  )].sort((a, b) => a - b);
  if (beds.length === 0) return { min: null, max: null, all: [] };
  return { min: beds[0], max: beds[beds.length - 1], all: beds };
}

/** True when a community publishes no rents at all. */
export function isCallForPrice(community) {
  return community.units.every((u) => typeof u.rent !== 'number');
}

/*
 * Accepts a number or a numeric string, because the admin panel writes JSON
 * and a value round-tripped through a form can arrive as "1200". Anything
 * genuinely non-numeric (null, "", NaN, "abc") falls back to "Call for rent"
 * rather than printing "$NaN" on a live listing.
 */
export function formatRent(n) {
  const v = typeof n === 'string' && n.trim() !== '' ? Number(n) : n;
  if (typeof v !== 'number' || !Number.isFinite(v)) return 'Call for rent';
  return `$${v.toLocaleString('en-US')}`;
}

export function formatBeds(n) {
  return n === 0 ? 'Studio' : `${n} bed`;
}

export function formatBaths(n) {
  return Number.isInteger(n) ? `${n} bath` : `${n} bath`;
}

/** '2026-08-01' -> 'Aug 1, 2026'. Parsed as local time, not UTC. */
/*
 * Format a YYYY-MM-DD date for display.
 *
 * Returns null rather than a broken string for anything that is not a real
 * date. Without this, junk typed into the admin surfaced on the live site as
 * "Invalid Date", and an out-of-range value like 2026-13-45 silently rolled
 * over into "Feb 14, 2027" — a wrong date shown to a renter, which is worse
 * than showing nothing. Callers already handle null.
 */
export function formatDate(iso) {
  if (typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  // Reject rollovers: JS turns month 13 into January of the next year.
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;
  return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export const STATUS_LABEL = {
  available: 'Open now',
  occupied: 'Occupied',
  'coming-soon': 'Coming soon',
};
