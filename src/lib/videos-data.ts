
import type { AlertCategory } from './data';

export type LiveVideo = {
  id: string;
  title: string;
  category: AlertCategory;
  status: 'live' | 'recent';
  location: {
    lat: number;
    lng: number;
    name: string;
  };
  timestamp: string;
  thumbnailUrl: string;
  viewerCount: number;
  streamer: {
    name: string;
    avatarUrl: string;
    trustScore?: number;
  };
};

export const MOCK_VIDEOS: LiveVideo[] = [
  {
    id: 'video-1',
    title: 'Ongoing Protest at City Hall Plaza',
    category: 'Protest',
    status: 'live',
    location: {
      lat: 40.7128,
      lng: -74.006,
      name: 'New York, NY',
    },
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    thumbnailUrl: 'https://picsum.photos/600/400?random=1',
    viewerCount: 1250,
    streamer: {
      name: 'ActivistAnna',
      avatarUrl: 'https://i.pravatar.cc/48?u=1',
      trustScore: 88,
    },
  },
  {
    id: 'video-2',
    title: 'ICE vans spotted near 24th St Mission BART',
    category: 'ICE Raid',
    status: 'live',
    location: {
      lat: 37.7522,
      lng: -122.4184,
      name: 'San Francisco, CA',
    },
    timestamp: new Date(Date.now() - 1000 * 60 * 22).toISOString(),
    thumbnailUrl: 'https://picsum.photos/600/400?random=2',
    viewerCount: 890,
    streamer: {
      name: 'CommunityWatch',
      avatarUrl: 'https://i.pravatar.cc/48?u=2',
      trustScore: 92,
    },
  },
    {
    id: 'video-5',
    title: 'Town Hall Meeting Highlights',
    category: 'Community Event',
    status: 'recent',
    location: {
      lat: 29.7604,
      lng: -95.3698,
      name: 'Houston, TX',
    },
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(), // 3 hours ago
    thumbnailUrl: 'https://picsum.photos/600/400?random=5',
    viewerCount: 3400,
    streamer: {
      name: 'OfficialCityChannel',
      avatarUrl: 'https://i.pravatar.cc/48?u=5',
      trustScore: 99,
    },
  },
  {
    id: 'video-3',
    title: 'Community Safety Update - Street Fair',
    category: 'Enforcement Action',
    status: 'live',
    location: {
      lat: 41.8781,
      lng: -87.6298,
      name: 'Chicago, IL',
    },
    timestamp: new Date(Date.now() - 1000 * 60 * 55).toISOString(),
    thumbnailUrl: 'https://picsum.photos/600/400?random=3',
    viewerCount: 45,
    streamer: {
      name: 'LocalPD_Notifier',
      avatarUrl: 'https://i.pravatar.cc/48?u=3',
      trustScore: 75,
    },
  },
  {
    id: 'video-6',
    title: 'Food Bank Distribution Drive',
    category: 'Community Event',
    status: 'recent',
    location: {
      lat: 34.0522,
      lng: -118.2437,
      name: 'Los Angeles, CA',
    },
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(), // 8 hours ago
    thumbnailUrl: 'https://picsum.photos/600/400?random=6',
    viewerCount: 950,
    streamer: {
      name: 'HelpingHandsLA',
      avatarUrl: 'https://i.pravatar.cc/48?u=6',
      trustScore: 95,
    },
  },
  {
    id: 'video-4',
    title: 'Police activity downtown',
    category: 'Crime',
    status: 'recent',
    location: {
      lat: 34.0522,
      lng: -118.2437,
      name: 'Los Angeles, CA',
    },
    timestamp: new Date(Date.now() - 1000 * 60 * 123).toISOString(),
    thumbnailUrl: 'https://picsum.photos/600/400?random=4',
    viewerCount: 231,
    streamer: {
      name: 'AnonymousReporter',
      avatarUrl: 'https://i.pravatar.cc/48?u=4',
    },
  },
];
