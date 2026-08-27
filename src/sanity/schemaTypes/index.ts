import type { SchemaTypeDefinition } from "sanity";

import { contactDetails } from "./contactDetails";
import { donationSettings } from "./donationSettings";
import { event } from "./event";
import { founder } from "./founder";
import { galleryAlbum } from "./galleryAlbum";
import { leader } from "./leader";
import { newsArticle } from "./newsArticle";
import { pageContent } from "./pageContent";
import { siteSettings } from "./siteSettings";

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettings,
  pageContent,
  leader,
  event,
  founder,
  newsArticle,
  galleryAlbum,
  contactDetails,
  donationSettings,
];
