export interface Leader { name: string; role: string; bio: string; initials: string; }
export interface Event { title: string; date: string; location: string; summary: string; status: "Upcoming" | "Past"; }
export interface NewsArticle { title: string; date: string; category: "Announcement" | "Publication"; excerpt: string; }
export interface GalleryAlbum { title: string; count: number; description: string; tone: string; }
