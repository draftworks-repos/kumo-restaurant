export interface SiteConfig {
  name: string;
  japaneseMark: string;
  tagline: string;
  phone: string;
  chatNumber: string;
  email: string;
  address: string;
  cityLine: string;
  mapLink: string;
  videoUrl: string;
  hours: {
    label: string;
    time: string;
  }[];
  socialLinks: {
    label: string;
    href: string;
    icon: 'camera' | 'globe' | 'message' | 'share';
  }[];
  year: number;
}

export const SITE_CONFIG: SiteConfig = {
  name: 'Kumo',
  japaneseMark: '雲',
  tagline: 'Seasonal Japanese sushi, counter omakase, and quiet hospitality.',
  phone: '+91XXXXXXXXXX',
  chatNumber: '91XXXXXXXXXX',
  email: 'reservations@kumo-sushi.in',
  address: '14 Lotus Courtyard, Indiranagar 100 Feet Road',
  cityLine: 'Bengaluru, Karnataka 560038',
  mapLink: 'https://maps.google.com/?q=14+Lotus+Courtyard+Indiranagar+Bengaluru',
  videoUrl: '', // Empty by default: play button appears on Our Story only when a video link is set.
  hours: [
    { label: 'Tue – Thu', time: '12:30 PM – 3:30 PM · 6:30 PM – 11:00 PM' },
    { label: 'Fri – Sun', time: '12:30 PM – 4:00 PM · 6:30 PM – 11:30 PM' },
    { label: 'Monday', time: 'Closed for market & broth preparation' },
  ],
  socialLinks: [
    { label: 'Gallery updates', href: 'https://kumo-sushi.in/gallery', icon: 'camera' },
    { label: 'Journal notes', href: 'https://kumo-sushi.in/journal', icon: 'globe' },
    { label: 'Direct chat', href: 'https://wa.me/91XXXXXXXXXX', icon: 'message' },
    { label: 'Share Kumo', href: 'https://kumo-sushi.in', icon: 'share' },
  ],
  year: 2026,
};

export const NAV_LINKS = [
  { label: 'Menu', path: '/menu' },
  { label: 'Specialities', path: '/specialities' },
  { label: 'Dining Events', path: '/events' },
  { label: 'Our Story', path: '/story' },
  { label: 'Contact', path: '/contact' },
] as const;
