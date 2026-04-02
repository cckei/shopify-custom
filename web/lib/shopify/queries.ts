import { shopifyFetch } from './client'
import type { Product, Collection, Cart } from './types'

// ---- Fragments ----

const IMAGE_FRAGMENT = `
  fragment ImageFragment on Image {
    url
    altText
    width
    height
  }
`

const MONEY_FRAGMENT = `
  fragment MoneyFragment on MoneyV2 {
    amount
    currencyCode
  }
`

const PRODUCT_CARD_FRAGMENT = `
  fragment ProductCardFragment on Product {
    id
    title
    handle
    availableForSale
    priceRange {
      minVariantPrice { ...MoneyFragment }
      maxVariantPrice { ...MoneyFragment }
    }
    compareAtPriceRange {
      minVariantPrice { ...MoneyFragment }
    }
    images(first: 1) {
      edges {
        node { ...ImageFragment }
      }
    }
  }
`

const PRODUCT_VARIANT_FRAGMENT = `
  fragment ProductVariantFragment on ProductVariant {
    id
    title
    availableForSale
    quantityAvailable
    price { ...MoneyFragment }
    compareAtPrice { ...MoneyFragment }
    selectedOptions { name value }
    image { ...ImageFragment }
  }
`

const CART_LINE_FRAGMENT = `
  fragment CartLineFragment on CartLine {
    id
    quantity
    merchandise {
      ... on ProductVariant {
        id
        title
        product { id title handle }
        image { ...ImageFragment }
        price { ...MoneyFragment }
        selectedOptions { name value }
      }
    }
    cost {
      totalAmount { ...MoneyFragment }
    }
  }
`

// ---- Product Queries ----

const GET_PRODUCTS_QUERY = `
  ${IMAGE_FRAGMENT}
  ${MONEY_FRAGMENT}
  ${PRODUCT_CARD_FRAGMENT}
  query GetProducts($first: Int!, $after: String, $sortKey: ProductSortKeys, $reverse: Boolean) {
    products(first: $first, after: $after, sortKey: $sortKey, reverse: $reverse) {
      pageInfo {
        hasNextPage
        endCursor
      }
      edges {
        node { ...ProductCardFragment }
      }
    }
  }
`

const GET_PRODUCT_QUERY = `
  ${IMAGE_FRAGMENT}
  ${MONEY_FRAGMENT}
  ${PRODUCT_VARIANT_FRAGMENT}
  query GetProduct($handle: String!) {
    product(handle: $handle) {
      id
      title
      handle
      description
      descriptionHtml
      availableForSale
      priceRange {
        minVariantPrice { ...MoneyFragment }
        maxVariantPrice { ...MoneyFragment }
      }
      compareAtPriceRange {
        minVariantPrice { ...MoneyFragment }
      }
      images(first: 10) {
        edges { node { ...ImageFragment } }
      }
      variants(first: 100) {
        edges { node { ...ProductVariantFragment } }
      }
      options { id name values }
      tags
      vendor
      productType
      seo { title description }
    }
  }
`

// ---- Collection Queries ----

const GET_COLLECTIONS_QUERY = `
  ${IMAGE_FRAGMENT}
  query GetCollections($first: Int!) {
    collections(first: $first) {
      edges {
        node {
          id
          title
          handle
          description
          image { ...ImageFragment }
        }
      }
    }
  }
`

const GET_COLLECTION_QUERY = `
  ${IMAGE_FRAGMENT}
  ${MONEY_FRAGMENT}
  ${PRODUCT_CARD_FRAGMENT}
  query GetCollection($handle: String!, $first: Int!, $after: String) {
    collection(handle: $handle) {
      id
      title
      handle
      description
      image { ...ImageFragment }
      products(first: $first, after: $after) {
        pageInfo { hasNextPage endCursor }
        edges { node { ...ProductCardFragment } }
      }
    }
  }
`

// ---- Cart Mutations ----

const CART_FRAGMENT = `
  ${IMAGE_FRAGMENT}
  ${MONEY_FRAGMENT}
  ${CART_LINE_FRAGMENT}
  fragment CartFragment on Cart {
    id
    checkoutUrl
    totalQuantity
    lines(first: 100) {
      edges { node { ...CartLineFragment } }
    }
    cost {
      subtotalAmount { ...MoneyFragment }
      totalAmount { ...MoneyFragment }
      totalTaxAmount { ...MoneyFragment }
    }
  }
`

const CREATE_CART_MUTATION = `
  ${CART_FRAGMENT}
  mutation CreateCart($lines: [CartLineInput!]) {
    cartCreate(input: { lines: $lines }) {
      cart { ...CartFragment }
    }
  }
`

const ADD_TO_CART_MUTATION = `
  ${CART_FRAGMENT}
  mutation AddToCart($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart { ...CartFragment }
    }
  }
`

const UPDATE_CART_MUTATION = `
  ${CART_FRAGMENT}
  mutation UpdateCart($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart { ...CartFragment }
    }
  }
`

const REMOVE_FROM_CART_MUTATION = `
  ${CART_FRAGMENT}
  mutation RemoveFromCart($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart { ...CartFragment }
    }
  }
`

const GET_CART_QUERY = `
  ${CART_FRAGMENT}
  query GetCart($cartId: ID!) {
    cart(id: $cartId) { ...CartFragment }
  }
`

// ---- API Functions ----

export async function getProducts(
  first = 24,
  after?: string
): Promise<{ products: Product[]; hasNextPage: boolean; endCursor?: string }> {
  const { data } = await shopifyFetch<{
    products: { edges: { node: Product }[]; pageInfo: { hasNextPage: boolean; endCursor: string } }
  }>({
    query: GET_PRODUCTS_QUERY,
    variables: { first, after },
    tags: ['products'],
  })

  return {
    products: data.products.edges.map((e) => e.node),
    hasNextPage: data.products.pageInfo.hasNextPage,
    endCursor: data.products.pageInfo.endCursor,
  }
}

export async function getProduct(handle: string): Promise<Product | null> {
  const { data } = await shopifyFetch<{ product: Product | null }>({
    query: GET_PRODUCT_QUERY,
    variables: { handle },
    tags: ['products', `product-${handle}`],
  })
  return data.product
}

export async function getCollections(first = 20): Promise<Collection[]> {
  const { data } = await shopifyFetch<{ collections: { edges: { node: Collection }[] } }>({
    query: GET_COLLECTIONS_QUERY,
    variables: { first },
    tags: ['collections'],
  })
  return data.collections.edges.map((e) => e.node)
}

export async function getCollection(handle: string, first = 24): Promise<Collection | null> {
  const { data } = await shopifyFetch<{ collection: Collection | null }>({
    query: GET_COLLECTION_QUERY,
    variables: { handle, first },
    tags: ['collections', `collection-${handle}`],
  })
  return data.collection
}

export async function createCart(
  lines?: Array<{ merchandiseId: string; quantity: number }>
): Promise<Cart> {
  const { data } = await shopifyFetch<{ cartCreate: { cart: Cart } }>({
    query: CREATE_CART_MUTATION,
    variables: { lines: lines ?? [] },
    cache: 'no-store',
  })
  return data.cartCreate.cart
}

export async function addToCart(
  cartId: string,
  lines: Array<{ merchandiseId: string; quantity: number }>
): Promise<Cart> {
  const { data } = await shopifyFetch<{ cartLinesAdd: { cart: Cart } }>({
    query: ADD_TO_CART_MUTATION,
    variables: { cartId, lines },
    cache: 'no-store',
  })
  return data.cartLinesAdd.cart
}

export async function updateCart(
  cartId: string,
  lines: Array<{ id: string; quantity: number }>
): Promise<Cart> {
  const { data } = await shopifyFetch<{ cartLinesUpdate: { cart: Cart } }>({
    query: UPDATE_CART_MUTATION,
    variables: { cartId, lines },
    cache: 'no-store',
  })
  return data.cartLinesUpdate.cart
}

export async function removeFromCart(cartId: string, lineIds: string[]): Promise<Cart> {
  const { data } = await shopifyFetch<{ cartLinesRemove: { cart: Cart } }>({
    query: REMOVE_FROM_CART_MUTATION,
    variables: { cartId, lineIds },
    cache: 'no-store',
  })
  return data.cartLinesRemove.cart
}

export async function getCart(cartId: string): Promise<Cart | null> {
  const { data } = await shopifyFetch<{ cart: Cart | null }>({
    query: GET_CART_QUERY,
    variables: { cartId },
    cache: 'no-store',
  })
  return data.cart
}
