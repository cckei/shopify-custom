import type { PageSection } from '@/lib/sanity/types'
import CalloutModule from './CalloutModule'
import AccordionModule from './AccordionModule'
import ImageFeatureModule from './ImageFeatureModule'
import ImagesModule from './ImagesModule'
import CallToActionModule from './CallToActionModule'
import GridModule from './GridModule'
import CollectionReferenceModule from './CollectionReferenceModule'
import ProductFeaturesModule from './ProductFeaturesModule'
import InstagramModule from './InstagramModule'

interface Props {
  section: PageSection
}

export default function SectionRenderer({ section }: Props) {
  switch (section._type) {
    case 'callout':
      return <CalloutModule module={section} />
    case 'accordion':
      return <AccordionModule module={section} />
    case 'imageFeature':
      return <ImageFeatureModule module={section} />
    case 'images':
      return <ImagesModule module={section} />
    case 'callToAction':
      return <CallToActionModule module={section} />
    case 'grid':
      return <GridModule module={section} />
    case 'collectionReference':
      return <CollectionReferenceModule module={section} />
    case 'productFeatures':
      return <ProductFeaturesModule module={section} />
    case 'instagram':
      return <InstagramModule module={section} />
    default:
      return null
  }
}
