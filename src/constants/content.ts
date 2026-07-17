import type { Event, GalleryAlbum, Leader, NewsArticle } from "@/types/content";

export const leaders: readonly Leader[] = [
  { name: "Aline Uwase", role: "President", initials: "AU", bio: "Leads the association and represents MURISA across the university community." },
  { name: "Eric Mugisha", role: "Vice President", initials: "EM", bio: "Coordinates member programmes and supports the executive committee's work." },
  { name: "Diane Ingabire", role: "General Secretary", initials: "DI", bio: "Oversees association records, communication, and executive coordination." },
  { name: "Kevin Niyonzima", role: "Treasurer", initials: "KN", bio: "Stewards MURISA's finances and promotes transparent resource management." },
];

export const founders: readonly Leader[] = [
  { name: "The Founding Community", role: "MURISA Founders", initials: "MF", bio: "A committed group of Rwandan students established MURISA to create belonging, mutual support, and a shared voice at Makerere University." },
];

export const events: readonly Event[] = [
  { title: "New Students Welcome Gathering", date: "September 12, 2026", location: "Makerere University, Kampala", summary: "Meet fellow students, learn about campus life, and begin your MURISA journey.", status: "Upcoming" },
  { title: "MURISA Cultural Evening", date: "November 7, 2026", location: "Makerere University Main Hall", summary: "An evening of Rwandan music, stories, food, and community celebration.", status: "Upcoming" },
  { title: "Career and Alumni Dialogue", date: "March 21, 2026", location: "CIT Conference Hall", summary: "Students connected with alumni for practical career guidance and mentorship.", status: "Past" },
  { title: "Community Service Day", date: "February 14, 2026", location: "Kawempe, Kampala", summary: "Members worked together in a neighbourhood clean-up and outreach activity.", status: "Past" },
];

export const news: readonly NewsArticle[] = [
  { title: "Applications open for the student mentorship programme", date: "July 8, 2026", category: "Announcement", excerpt: "Current students can now apply to be paired with a MURISA alumni mentor for the coming semester." },
  { title: "A reflection on community, identity, and student leadership", date: "June 24, 2026", category: "Publication", excerpt: "Our latest student essay explores how cultural community supports purposeful leadership." },
  { title: "Welcoming the 2026/27 Executive Committee", date: "June 3, 2026", category: "Announcement", excerpt: "Meet the student leaders entrusted with serving MURISA in the new academic year." },
];

export const albums: readonly GalleryAlbum[] = [
  { title: "Cultural Evening 2026", count: 24, description: "Music, dance, food, and moments from our annual celebration.", tone: "from-primary to-primary-light" },
  { title: "Community Service", count: 18, description: "Members serving and learning alongside our neighbours in Kampala.", tone: "from-secondary to-primary" },
  { title: "Welcome Gathering", count: 31, description: "New friendships and memories from the start of the academic year.", tone: "from-warning to-accent" },
];
