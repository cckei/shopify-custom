import { IconCamera } from '@tabler/icons-react'
import type { InstagramModule as InstagramModuleType } from '@/lib/sanity/types'

interface Props {
  module: Omit<InstagramModuleType, '_key'>
}

// Extract the post shortcode from an Instagram URL
function getShortcode(url: string): string | null {
  const match = url.match(/instagram\.com\/p\/([^/?#&]+)/)
  return match?.[1] ?? null
}

export default function InstagramModule({ module }: Props) {
  const shortcode = getShortcode(module.url)

  return (
    <div className="flex flex-col items-center gap-6">
      {shortcode ? (
        <div className="w-full max-w-lg mx-auto">
          {/* Native Instagram embed via blockquote + script */}
          <blockquote
            className="instagram-media w-full"
            data-instgrm-permalink={`https://www.instagram.com/p/${shortcode}/`}
            data-instgrm-version="14"
            style={{ border: 0, margin: 0, padding: 0 }}
          >
            <a href={module.url} target="_blank" rel="noopener noreferrer">
              View this post on Instagram
            </a>
          </blockquote>
          {/* Fallback link card shown before the embed script loads */}
          <noscript>
            <a
              href={module.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-5 border border-outline-variant/20 rounded-xl hover:border-primary/30 transition-colors"
            >
              <IconCamera size={24} stroke={1.5} className="text-on-surface-variant" />
              <span className="font-body text-sm text-on-surface-variant">View on Instagram</span>
            </a>
          </noscript>
        </div>
      ) : (
        <a
          href={module.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 p-5 border border-outline-variant/20 rounded-xl hover:border-primary/30 transition-colors max-w-lg w-full"
        >
          <IconCamera size={24} stroke={1.5} className="text-on-surface-variant" />
          <span className="font-body text-sm text-on-surface-variant truncate">{module.url}</span>
        </a>
      )}

      {module.caption && (
        <p className="font-body text-sm text-on-surface-variant/70 text-center max-w-md">
          {module.caption}
        </p>
      )}
    </div>
  )
}
