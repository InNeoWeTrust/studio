

export const GROUP_CATEGORIES = [
    'Activism',
    'Neighborhood Watch',
    'Community Service',
    'Emergency Preparedness',
    'Local Alerts',
] as const;
  
export type GroupCategory = (typeof GROUP_CATEGORIES)[number];
  
// This mock data is now for reference and will not be used in the main app flow.
export type CommunityGroup = {
    id: string;
    name: string;
    description: string;
    category: GroupCategory;
    location: string;
    memberCount: number;
    isVerified: boolean;
    imageUrl: string;
    privacy: 'Public' | 'Private';
    voiceChat?: {
      isActive: boolean;
      topic: string;
      speakers: { name: string; avatarUrl: string }[];
    };
};
  
export const MOCK_GROUPS: CommunityGroup[] = [
    {
      id: 'group-1',
      name: 'Pilsen Neighborhood Watch',
      description: 'A community-led initiative to keep our streets safe. We organize patrols, share real-time alerts, and collaborate with local authorities.',
      category: 'Neighborhood Watch',
      location: 'Chicago, IL',
      memberCount: 245,
      isVerified: true,
      imageUrl: 'https://picsum.photos/600/400?random=10',
      privacy: 'Public',
      voiceChat: {
        isActive: true,
        topic: 'Weekly safety check-in and Q&A',
        speakers: [
            { name: 'Maria', avatarUrl: 'https://i.pravatar.cc/48?u=10' },
            { name: 'David', avatarUrl: 'https://i.pravatar.cc/48?u=11' },
            { name: 'Carlos', avatarUrl: 'https://i.pravatar.cc/48?u=12' },
        ]
      }
    },
    {
      id: 'group-2',
      name: 'Immigrant Rights Action Group',
      description: 'We organize peaceful protests, provide legal aid resources, and support families affected by immigration policies. All are welcome.',
      category: 'Activism',
      location: 'Los Angeles, CA',
      memberCount: 1203,
      isVerified: true,
      imageUrl: 'https://picsum.photos/600/400?random=11',
      privacy: 'Public',
    },
    {
        id: 'group-3',
        name: 'Downtown Soup Kitchen Volunteers',
        description: 'Join us every Saturday to help prepare and serve warm meals for our homeless neighbors. Your time is the greatest gift.',
        category: 'Community Service',
        location: 'New York, NY',
        memberCount: 88,
        isVerified: false,
        imageUrl: 'https://picsum.photos/600/400?random=12',
        privacy: 'Public',
    },
    {
        id: 'group-4',
        name: 'East Austin Emergency Prep',
        description: 'A group for sharing resources and plans for emergencies like power outages, extreme weather, and other critical situations.',
        category: 'Emergency Preparedness',
        location: 'Austin, TX',
        memberCount: 156,
        isVerified: false,
        imageUrl: 'https://picsum.photos/600/400?random=13',
        privacy: 'Private',
    },
    {
        id: 'group-5',
        name: 'Mission District Safety Alerts',
        description: 'A feed for real-time, user-submitted alerts about crime, safety concerns, and suspicious activity in the Mission.',
        category: 'Local Alerts',
        location: 'San Francisco, CA',
        memberCount: 892,
        isVerified: true,
        imageUrl: 'https://picsum.photos/600/400?random=14',
        privacy: 'Public',
    },
    {
        id: 'group-6',
        name: 'Houston Mutual Aid',
        description: 'A network for neighbors to help neighbors. We coordinate resource sharing, grocery drop-offs, and support for those in need.',
        category: 'Community Service',
        location: 'Houston, TX',
        memberCount: 431,
        isVerified: true,
        imageUrl: 'https://picsum.photos/600/400?random=15',
        privacy: 'Public',
    }
];

    