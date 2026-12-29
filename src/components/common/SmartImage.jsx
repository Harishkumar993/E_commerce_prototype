import { useState } from 'react'
import { Package } from 'lucide-react'

export default function SmartImage({
  src,
  alt,
  className = '',
  fallbackLabel = '',
}) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-surface-alt text-ink-muted p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Package className="w-8 h-8 mb-2 opacity-50" />
        <span className="text-xs font-medium leading-tight opacity-75 line-clamp-2">
          {fallbackLabel || alt}
        </span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  )
}
