import fs from 'fs';
import path from 'path';

export type CollectionId =
  | 'pavers-north-america'
  | 'pavers-world'
  | 'tiles-north-america'
  | 'slabs-north-america'
  | 'quartz';

export function getCollectionImages(id: CollectionId): string[] {
  const dir = path.join(process.cwd(), 'public', 'collections', id);
  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.jpg') || f.endsWith('.jpeg') || f.endsWith('.png'))
    .sort();
  return files.map((f) => `/collections/${id}/${f}`);
}
