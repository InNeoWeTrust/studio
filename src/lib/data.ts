
import type { Alert } from './types';

export const ALERT_CATEGORIES = [
  'Crime',
  'Protest',
  'ICE Raid',
  'Detainee Update',
  'Enforcement Action',
  'Community Event',
  'Local Business',
  'Weather',
  'Missing Person',
  'Safety Hazard',
] as const;

export type AlertCategory = (typeof ALERT_CATEGORIES)[number];

export const MOCK_ALERTS: Alert[] = [
  {
    id: '1',
    type: 'official',
    category: 'Enforcement Action',
    title: 'ICE Operation in Downtown LA',
    description:
      'Official sources report an ongoing ICE enforcement action near Union Station. Please be aware and stay safe.',
    location: { lat: 34.056, lng: -118.234 },
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    source: 'ice.gov',
  },
  {
    id: '2',
    type: 'community',
    category: 'Protest',
    title: 'Peaceful Protest at City Hall',
    description:
      'A community-organized protest for workers\' rights is happening at City Hall square. Traffic may be affected.',
    location: { lat: 40.7128, lng: -74.006 },
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    source: 'Community Report',
  },
  {
    id: '3',
    type: 'community',
    category: 'ICE Raid',
    title: 'Suspected ICE activity in Pilsen',
    description:
      'Multiple unconfirmed reports of ICE agents sighted in the Pilsen neighborhood. Residents are advised to exercise caution.',
    location: { lat: 41.855, lng: -87.663 },
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    source: 'Community Report',
  },
  {
    id: '4',
    type: 'official',
    category: 'Detainee Update',
    title: 'Detainee Information Update',
    description:
      'The ODLS portal has been updated with information regarding recent detentions in the Houston area.',
    location: { lat: 29.7604, lng: -95.3698 },
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
    source: 'ice.gov/odls',
  },
  {
    id: '5',
    type: 'community',
    category: 'Crime',
    title: 'Break-in reported in Mission District',
    description: 'A user reported a car break-in on 24th Street. Be mindful of your valuables.',
    location: { lat: 37.7519, lng: -122.4194 },
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
    source: 'Community Report',
  },
   {
    id: '6',
    type: 'official',
    category: 'Enforcement Action',
    title: 'Targeted Enforcement in Miami',
    description:
      'ICE announced a targeted enforcement operation in the Miami-Dade area focusing on individuals with prior criminal convictions.',
    location: { lat: 25.7617, lng: -80.1918 },
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    source: 'ice.gov',
  },
  {
    id: '7',
    type: 'community',
    category: 'Community Event',
    title: 'Neighborhood Block Party',
    description: 'Join us for the annual block party this Saturday! Food, music, and fun for all ages.',
    location: { lat: 34.0522, lng: -118.2437 },
    timestamp: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2).toISOString(),
    source: 'Local Organizers'
  }
];
