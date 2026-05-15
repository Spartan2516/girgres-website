import CollectionPage from '@/components/CollectionPage';
import { getCollectionImages } from '@/lib/collections';

export const metadata = {
  title: 'Porcelain Slabs – North America Collection | Girgres',
  description: 'Large-format porcelain slabs for countertops, feature walls, and statement surfaces.',
};

export default function SlabsPage() {
  const images = getCollectionImages('slabs-north-america').slice(1, -1);
  return (
    <CollectionPage
      eyebrow="Porcelain Slabs"
      title="North America Collection"
      subtitle="Large-format slabs for countertops, feature walls, and bold architectural surfaces."
      images={images}
      pdfSrc="/catalogues/slabs-north-america.pdf"
      pdfTitle="Porcelain Slabs – North America Collection"
    />
  );
}
