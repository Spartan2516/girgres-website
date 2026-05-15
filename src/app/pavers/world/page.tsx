import CollectionPage from '@/components/CollectionPage';
import { getCollectionImages } from '@/lib/collections';

export const metadata = {
  title: 'Porcelain Pavers – World Collection | Girgres',
  description: 'Explore the Girgres World Collection of porcelain pavers.',
};

export default function PaversWorldPage() {
  const images = getCollectionImages('pavers-world').slice(1, -1);
  return (
    <CollectionPage
      eyebrow="Porcelain Pavers"
      title="World Collection"
      subtitle="International designs blending texture, tone, and timeless appeal for outdoor spaces."
      images={images}
      pdfSrc="/catalogues/pavers-world.pdf"
      pdfTitle="Pavers – World Collection"
    />
  );
}
