import LangNotFound, { metadata as notFoundMetadata } from '../not-found';

// Static 404 page per language (/pl/404, /en/404), exported as pl/404.html and
// en/404.html. Cloudflare serves the nearest 404.html with a 404 status for any
// unknown path, so this replaces the old [...rest] catch-all, which cannot be
// statically exported.
export const metadata = notFoundMetadata;

export default LangNotFound;
