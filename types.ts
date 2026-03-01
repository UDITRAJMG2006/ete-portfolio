
export interface Project {
  id: string;
  title: string;
  category: 'Embedded' | 'Telecomm' | 'Signal Processing' | 'IoT';
  description: string;
  image: string;
  tags: string[];
  link?: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: 'Hardware' | 'Software' | 'Tools' | 'Theoretical';
}

export enum Theme {
  LIGHT = 'light',
  DARK = 'dark',
  CYBER = 'cyber'
}
