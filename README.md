# Shopify Headless Store

A headless e-commerce storefront built with Next.js 15, Sanity CMS, Tailwind CSS v4, and Shopify Storefront API.

## Stack

| Layer | Tech |
|---|---|
| Frontend | Next.js 15 (App Router, TypeScript) |
| Styling | Tailwind CSS v4 |
| CMS | Sanity v3 |
| Commerce | Shopify Storefront API (GraphQL) |

## Project Structure

```
shopify/
├── web/      ← Next.js app (port 3000)
└── studio/   ← Sanity Studio (port 3333)
```

## Getting Started

### 1. Clone and install

```bash
cd web && npm install
cd ../studio && npm install
```

### 2. Configure environment variables

**web/**
```bash
cp .env.local.example .env.local
# Fill in your Shopify and Sanity credentials
```

**studio/**
```bash
cp .env.example .env
# Fill in your Sanity project ID
```

### 3. Shopify setup

1. In your Shopify Admin → **Apps → Develop apps**
2. Create a new app, enable Storefront API access
3. Grant scopes: `unauthenticated_read_product_listings`, `unauthenticated_read_checkouts`, `unauthenticated_write_checkouts`
4. Copy the **Storefront API access token** to `web/.env.local`

### 4. Sanity setup

1. Run `npx sanity init` in the `studio/` folder (or create a project at sanity.io)
2. Copy the **Project ID** to both env files
3. Create a read API token at sanity.io/manage → API → Tokens

### 5. Run development servers

```bash
# Terminal 1 - Next.js
cd web && npm run dev

# Terminal 2 - Sanity Studio
cd studio && npm run dev
```

- Frontend: http://localhost:3000
- Studio: http://localhost:3333

## Pages

| Route | Source | Description |
|---|---|---|
| `/` | Sanity + Shopify | Homepage with hero and featured products |
| `/products` | Shopify | All products |
| `/products/[handle]` | Shopify | Product detail + variant picker |
| `/collections` | Shopify | All collections |
| `/collections/[handle]` | Shopify | Collection product listing |
| `/blog` | Sanity | Blog post listing |
| `/blog/[slug]` | Sanity | Blog post detail |

## Revalidation Webhooks

The `/api/revalidate` endpoint handles on-demand ISR:

**Sanity webhook** (sanity.io/manage → API → Webhooks):
```
POST https://your-domain.com/api/revalidate?secret=YOUR_SECRET&source=sanity
```

**Shopify webhook** (Shopify Admin → Settings → Notifications):
```
POST https://your-domain.com/api/revalidate?secret=YOUR_SECRET&source=shopify
```
