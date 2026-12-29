// Shared by next.config.mjs and SiteImage, so both agree on what can be resized.
export const IMAGE_WIDTHS = [320, 480, 640, 828, 1080, 1600, 1920];

/** Hosts that project, blog and client pictures come from. Others load as they are. */
export const IMAGE_HOSTS = [
  "**.public.blob.vercel-storage.com",
  "**.r2.dev",
  "cdn.phototourl.com",
  "i.imageupload.app",
  "imgsharehub.com",
  "stillroom-film.vercel.app",
];
