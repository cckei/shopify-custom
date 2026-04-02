// Documents
import { pageType } from './documents/page'
import { postType } from './documents/post'
import { authorType } from './documents/author'
import { categoryType } from './documents/category'
import { siteSettingsType } from './documents/siteSettings'
import { moduleShowcaseType } from './documents/moduleShowcase'

// Objects — link
import { linkExternalType } from './objects/link/linkExternal'
import { linkInternalType } from './objects/link/linkInternal'

// Objects — portable text
import { portableTextType } from './objects/portableText'
import { portableTextSimpleType } from './objects/portableTextSimple'

// Objects — shared
import { heroType } from './objects/hero'

// Objects — modules
import { accordionGroupModuleType } from './objects/module/accordionGroup'
import { accordionModuleType } from './objects/module/accordion'
import { calloutModuleType } from './objects/module/callout'
import { callToActionModuleType } from './objects/module/callToAction'
import { collectionReferenceModuleType } from './objects/module/collectionReference'
import { gridItemType } from './objects/module/gridItem'
import { gridModuleType } from './objects/module/grid'
import { imageCallToActionType } from './objects/module/imageCallToAction'
import { imageFeatureModuleType } from './objects/module/imageFeature'
import { imagesModuleType } from './objects/module/images'
import { instagramModuleType } from './objects/module/instagram'
import { productFeaturesModuleType } from './objects/module/productFeatures'

export const schemaTypes = [
  // Documents
  pageType,
  postType,
  authorType,
  categoryType,
  siteSettingsType,
  moduleShowcaseType,

  // Link objects
  linkExternalType,
  linkInternalType,

  // Portable text
  portableTextType,
  portableTextSimpleType,

  // Shared objects
  heroType,

  // Module objects (order matters for array member display)
  accordionGroupModuleType,   // child — must come before accordion
  accordionModuleType,
  calloutModuleType,
  callToActionModuleType,
  collectionReferenceModuleType,
  gridItemType,               // child — must come before grid
  gridModuleType,
  imageCallToActionType,      // child — must come before imageFeature
  imageFeatureModuleType,
  imagesModuleType,
  instagramModuleType,
  productFeaturesModuleType,
]
