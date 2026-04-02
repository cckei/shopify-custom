import { revalidateTag } from 'next/cache'
import { type NextRequest, NextResponse } from 'next/server'

// Sanity webhook revalidation
export async function POST(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get('secret')
  const source = req.nextUrl.searchParams.get('source') ?? 'sanity'

  if (source === 'sanity' && secret !== process.env.SANITY_REVALIDATE_SECRET) {
    return NextResponse.json({ message: 'Invalid secret' }, { status: 401 })
  }

  if (source === 'shopify' && secret !== process.env.SHOPIFY_REVALIDATION_SECRET) {
    return NextResponse.json({ message: 'Invalid secret' }, { status: 401 })
  }

  try {
    const body = (await req.json()) as { _type?: string; type?: string }

    if (source === 'sanity') {
      const type = body._type
      if (type === 'post') revalidateTag('post')
      else if (type === 'page') revalidateTag('page')
      else if (type === 'siteSettings') revalidateTag('siteSettings')
      else {
        // Revalidate all Sanity tags
        revalidateTag('post')
        revalidateTag('page')
        revalidateTag('siteSettings')
      }
    }

    if (source === 'shopify') {
      revalidateTag('products')
      revalidateTag('collections')
    }

    return NextResponse.json({ revalidated: true, now: Date.now() })
  } catch {
    return NextResponse.json({ message: 'Error revalidating' }, { status: 500 })
  }
}
