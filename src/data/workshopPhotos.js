import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const folder = join(process.cwd(), 'public', 'workshops');

/**
 * Photos of the workshops, by lesson id. Drop them in public/workshops, named after the lesson:
 * pascal.jpg, or pascal-1.jpg and pascal-2.jpg for several. Server only.
 */
export function getWorkshopPhotos() {
  const photos = {};
  if (!existsSync(folder)) return photos;
  for (const file of readdirSync(folder).sort()) {
    const id = file.match(/^([a-z]+)(?:-\d+)?\.(?:jpe?g|png|webp|avif)$/i)?.[1].toLowerCase();
    if (id) (photos[id] ??= []).push(`/workshops/${file}`);
  }
  return photos;
}
