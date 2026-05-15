import CollectionPage from '@/components/CollectionPage';
import { getCollectionImages } from '@/lib/collections';

export const metadata = {
  title: 'Porcelain Pavers – North America Collection | Girgres',
  description: 'Browse the Girgres Porcelain Pavers North America Collection.',
};

export default function PaversNorthAmericaPage() {
  const images = getCollectionImages('pavers-north-america').slice(1, -1);
  return (
    <CollectionPage
      eyebrow="Porcelain Pavers"
      title="North America Collection"
      subtitle="Stylish and durable outdoor pavers for patios, driveways, walkways, and pool decks."
      images={images}
      pdfSrc="/catalogues/pavers-north-america.pdf"
      pdfTitle="Pavers – North America Collection"
    />
  );
}
