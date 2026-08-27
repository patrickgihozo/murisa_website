import type { Event, GalleryAlbum, Leader, NewsArticle } from "@/types/content";

// Public collection content is managed in Sanity. These approved items are
// also safe fallbacks when Sanity is unavailable or a collection is empty.
export const leaders: readonly Leader[] = [];
export const founders: readonly Leader[] = [];
export const events: readonly Event[] = [
  {
    title: "Freshers Orientation",
    date: "3–7 August 2026",
    location: "Makerere University",
    summary:
      "Freshers will be welcomed and introduced to university services, facilities, colleges, and student life.",
    status: "Upcoming",
  },
  {
    title: "Beginning of the 2026/2027 Academic Year",
    date: "8 August 2026",
    location: "Makerere University",
    summary:
      "Makerere University's 2026/2027 academic year and Semester One officially begin.",
    status: "Upcoming",
  },
  {
    title: "MURISA Handover Ceremony",
    date: "Past event",
    location: "Makerere University",
    summary:
      "MURISA marked the handover of leadership responsibilities and celebrated service to the association.",
    status: "Past",
  },
];
export const news: readonly NewsArticle[] = [
  {
    title: "Makerere University academic year begins on 8 August",
    date: "27 July 2026",
    category: "Announcement",
    excerpt:
      "The 2026/2027 academic year and Semester One at Makerere University begin on Saturday, 8 August 2026.",
  },
  {
    title: "Freshers Orientation runs from 3 to 7 August",
    date: "27 July 2026",
    category: "Announcement",
    excerpt:
      "New students will take part in orientation activities from Monday, 3 August to Friday, 7 August 2026.",
  },
];
export const albums: readonly GalleryAlbum[] = [];
