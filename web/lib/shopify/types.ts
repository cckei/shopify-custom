export interface ShopifyImage {
  url: string
  altText: string | null
  width: number
  height: number
}

export interface MoneyV2 {
  amount: string
  currencyCode: string
}

export interface ProductVariant {
  id: string
  title: string
  availableForSale: boolean
  quantityAvailable: number
  price: MoneyV2
  compareAtPrice: MoneyV2 | null
  selectedOptions: Array<{
    name: string
    value: string
  }>
  image?: ShopifyImage
}

export interface ProductOption {
  id: string
  name: string
  values: string[]
}

export interface Product {
  id: string
  title: string
  handle: string
  description: string
  descriptionHtml: string
  availableForSale: boolean
  priceRange: {
    minVariantPrice: MoneyV2
    maxVariantPrice: MoneyV2
  }
  compareAtPriceRange: {
    minVariantPrice: MoneyV2
  }
  images: {
    edges: Array<{ node: ShopifyImage }>
  }
  variants: {
    edges: Array<{ node: ProductVariant }>
  }
  options: ProductOption[]
  tags: string[]
  vendor: string
  productType: string
  seo: {
    title: string | null
    description: string | null
  }
}

export interface Collection {
  id: string
  title: string
  handle: string
  description: string
  image?: ShopifyImage
  products: {
    edges: Array<{ node: Product }>
  }
}

export interface CartLine {
  id: string
  quantity: number
  merchandise: {
    id: string
    title: string
    product: {
      id: string
      title: string
      handle: string
    }
    image?: ShopifyImage
    price: MoneyV2
    selectedOptions: Array<{
      name: string
      value: string
    }>
  }
  cost: {
    totalAmount: MoneyV2
  }
}

export interface Cart {
  id: string
  checkoutUrl: string
  totalQuantity: number
  lines: {
    edges: Array<{ node: CartLine }>
  }
  cost: {
    subtotalAmount: MoneyV2
    totalAmount: MoneyV2
    totalTaxAmount: MoneyV2 | null
  }
}

export interface ShopifyFetchOptions {
  query: string
  variables?: Record<string, unknown>
  cache?: RequestCache
  tags?: string[]
}

export interface ShopifyResponse<T> {
  data: T
  errors?: Array<{ message: string }>
}
