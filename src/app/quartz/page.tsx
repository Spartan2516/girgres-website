import CollectionPage from '@/components/CollectionPage';
import { getCollectionImages } from '@/lib/collections';

export const metadata = {
  title: 'Quartz Collection | Girgres',
  description: 'Engineered quartz surfaces — beauty and resilience for kitchens, baths, and beyond.',
};

export default function QuartzPage() {
  const images = getCollectionImages('quartz').slice(1);
  return (
    <CollectionPage
      eyebrow="Quartz"
      title="Quartz Collection"
      subtitle="Engineered quartz surfaces combining natural beauty with unmatched resilience."
      images={images}
      pdfSrc="/catalogues/quartz.pdf"
      pdfTitle="Quartz Collection"
    />
  );
}
