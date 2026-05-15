import CollectionPage from '@/components/CollectionPage';
import { getCollectionImages } from '@/lib/collections';

export const metadata = {
  title: 'Porcelain Tiles – North America Collection | Girgres',
  description: 'Browse the Girgres Porcelain Tiles North America Collection.',
};

export default function TilesNorthAmericaPage() {
  const images = getCollectionImages('tiles-north-america').slice(1, -1);
  return (
    <CollectionPage
      eyebrow="Porcelain Tiles"
      title="North America Collection"
      subtitle="Exquisite interior tiles available in a range of sizes, colours, and finishes."
      images={images}
      pdfSrc="/catalogues/tiles-north-america.pdf"
      pdfTitle="Tiles – North America Collection"
    />
  );
}
