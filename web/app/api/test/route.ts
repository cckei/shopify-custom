import { NextResponse } from 'next/server'
import { shopifyFetch } from '@/lib/shopify/client'
import { sanityClient } from '@/lib/sanity/client'

export const dynamic = 'force-dynamic'

export async function GET() {
  const results: Record<string, unknown> = {}

  // ---- Test Shopify ----
  try {
    const { data } = await shopifyFetch<{
      shop: { name: string; primaryDomain: { url: string } }
      products: { edges: { node: { id: string; title: string; status?: string; availableForSale: boolean } }[] }
    }>({
      query: `{
        shop { name primaryDomain { url } }
        products(first: 10) {
          edges {
            node {
              id
              title
              availableForSale
            }
          }
        }
      }`,
      cache: 'no-store',
    })
    results.shopify = {
      ok: true,
      shop: data.shop.name,
      domain: data.shop.primaryDomain.url,
      productCount: data.products.edges.length,
      products: data.products.edges.map((e) => ({
        title: e.node.title,
        availableForSale: e.node.availableForSale,
      })),
    }
  } catch (err) {
    results.shopify = { ok: false, error: String(err) }
  }

  // ---- Test Sanity ----
  try {
    const data = await sanityClient.fetch(`*[_type in ["page","post","siteSettings"]] {
      _type, _id
    }`)
    results.sanity = {
      ok: true,
      projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
      dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
      documentCount: data.length,
      types: [...new Set((data as { _type: string }[]).map((d) => d._type))],
    }
  } catch (err) {
    results.sanity = { ok: false, error: String(err) }
  }

  return NextResponse.json(results, { status: 200 })
}
