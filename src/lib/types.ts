import type { AlertCategory } from './data';

export type Alert = {
  id: string;
  type: 'community' | 'official';
  category: AlertCategory;
  title: string;
  description: string;
  location: {
    lat: number;
    lng: number;
  };
  timestamp: string;
  source: string;
};
