import { ImageIcon } from 'lucide-react'

/**
 * Renders a photo if `src` is provided, otherwise a tasteful gradient
 * placeholder telling you exactly where to drop the image. Lazy-loads.
 */
export default function PhotoFrame({ src, alt = '', caption, className = '', rounded = 'rounded-2xl' }) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt || caption || 'Our memory'}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover ${rounded} ${className}`}
      />
    )
  }

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary/25 via-navy2 to-sky/20 text-center ${rounded} ${className}`}
    >
      <ImageIcon className="h-7 w-7 text-sky/70" />
      <span className="px-3 text-xs font-medium text-silver/70">
        {caption || 'Add your photo'}
      </span>
    </div>
  )
}
