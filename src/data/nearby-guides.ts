import guides from './nearby-guides.json';

interface NearbyGuide {
  slug: string;
  area: string;
  name: string;
  lead: string;
  history: string;
  visit: string;
  stay: string;
  visitorInfo?: string;
  view: string;
  description: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  photo: string;
  credit: string;
  license?: string;
  location: string;
  address: string;
  id?: string;
  rating?: string;
  ratingSource?: string;
  ratingUrl?: string;
  manager: string;
  managerUrl: string;
  official: string;
  access: string;
  parking?: string;
  fee?: string;
  hours?: string;
  intro?: string;
  notice?: string;
  steps: string[];
  faq: string[][];
}

export const nearbyGuides: NearbyGuide[] = guides;
