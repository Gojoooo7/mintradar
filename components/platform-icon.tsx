import { cn } from '@/lib/utils'
import type { Platform } from '@/lib/mock-data'

const PLATFORM_STYLES: Record<
  Platform,
  { label: string; bg: string; text: string }
> = {
  eBay: {
    label: 'eB',
    bg: 'bg-[oklch(0.78_0.16_82)]',
    text: 'text-[oklch(0.18_0.005_240)]',
  },
  Vinted: {
    label: 'Vt',
    bg: 'bg-[oklch(0.65_0.13_175)]',
    text: 'text-[oklch(0.18_0.005_240)]',
  },
  Leboncoin: {
    label: 'Lb',
    bg: 'bg-[oklch(0.62_0.22_25)]',
    text: 'text-foreground',
  },
}

export function PlatformIcon({
  platform,
  size = 'sm',
  className,
}: {
  platform: Platform
  size?: 'sm' | 'md'
  className?: string
}) {
  const s = PLATFORM_STYLES[platform]
  const sizeCls = size === 'sm' ? 'size-5 text-[9px]' : 'size-6 text-[10px]'
  return (
    <span
      title={platform}
      aria-label={platform}
      className={cn(
        'inline-flex items-center justify-center rounded font-mono font-bold tracking-tight',
        sizeCls,
        s.bg,
        s.text,
        className,
      )}
    >
      {s.label}
    </span>
  )
}

export function PlatformBadge({ platform }: { platform: Platform }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary/40 px-2 py-0.5 text-xs">
      <PlatformIcon platform={platform} size="sm" className="size-4 text-[8px]" />
      <span className="font-medium">{platform}</span>
    </span>
  )
}
