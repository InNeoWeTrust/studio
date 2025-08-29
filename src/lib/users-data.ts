
export type User = {
    id: string;
    name: string;
    avatarUrl: string;
    distance: string;
    isFriend: boolean;
    location: {
        lat: number;
        lng: number;
    };
};

export const MOCK_USERS: User[] = [
    {
        id: "user-1",
        name: "Elena V.",
        avatarUrl: "https://i.pravatar.cc/48?u=20",
        distance: "0.5 miles",
        isFriend: true,
        location: { lat: 34.05, lng: -118.25 },
    },
    {
        id: "user-2",
        name: "Marco R.",
        avatarUrl: "https://i.pravatar.cc/48?u=21",
        distance: "1.2 miles",
        isFriend: false,
        location: { lat: 40.71, lng: -74.01 },
    },
    {
        id: "user-3",
        name: "Sofia G.",
        avatarUrl: "https://i.pravatar.cc/48?u=22",
        distance: "2.8 miles",
        isFriend: false,
        location: { lat: 41.86, lng: -87.66 },
    },
    {
        id: "user-4",
        name: "Carlos P.",
        avatarUrl: "https://i.pravatar.cc/48?u=23",
        distance: "3.1 miles",
        isFriend: true,
        location: { lat: 29.76, lng: -95.37 },
    },
];
