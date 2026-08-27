export interface Leader {
  name: string;
  role: string;
  bio: string;
  initials: string;
  photo?: string;
  course?: string;
  yearOfStudy?: string;
}
export interface Event { title: string; date: string; location: string; summary: string; status: "Upcoming" | "Past"; }
export interface NewsArticle { title: string; date: string; category: "Announcement" | "Publication"; excerpt: string; image?: string; imageAlt?: string; }
export interface GalleryPhoto { src: string; alt: string; }
export interface GalleryAlbum { title: string; count: number; description: string; tone: string; image?: string; imageAlt?: string; photos?: readonly GalleryPhoto[]; }
