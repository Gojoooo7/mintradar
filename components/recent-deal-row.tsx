import Image from 'next/image'
import { ArrowUpRight, Clock, Flame, TrendingDown } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { TcgBadge } from '@/components/tcg-badge'
import { PlatformIcon } from '@/components/platform-icon'
import {
  type Deal,
  formatTimeAgo,
  discountPercent,
} from '@/lib/mock-data'
import { cn } from '@/lib/utils'

export function RecentDealRow({ deal }: { deal: Deal }) {
  const discount = discountPercent(deal.price, deal.marketValue)
  return (
    <div className="group flex items-center gap-3 rounded-md border border-transparent bg-background/0 px-2.5 py-2.5 transition hover:border-border hover:bg-card">
      <div className="relative size-14 shrink-0 overflow-hidden rounded-md bg-secondary/40 border border-border">
        <Image
          src={deal.imageUrl || '/placeholder.svg'}
          alt={deal.cardName}
          fill
          sizes="56px"
          className="object-cover"
        />
        {deal.hot && (
          <div className="absolute -right-px -top-px rounded-bl-md rounded-tr-sm bg-destructive p-0.5">
            <Flame className="size-2.5 text-destructive-foreground" />
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5 mb-0.5">
          <TcgBadge tcg={deal.tcg} />
          <span className="font-mono text-[10px] text-muted-foreground truncate">
            {deal.set} · {deal.cardNumber}
          </span>
        </div>
        <p className="text-sm font-medium leading-tight truncate">
          {deal.cardName}
        </p>
        <div className="mt-1 flex items-center gap-2 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <PlatformIcon
              platform={deal.platform}
              size="sm"
              className="size-3.5 text-[8px]"
            />
            {deal.platform}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3" />
            {formatTimeAgo(deal.foundMinutesAgo)}
          </span>
          <span className="font-mono">{deal.condition}</span>
        </div>
      </div>

      <div className="hidden sm:flex flex-col items-end gap-0.5 pr-1">
        <span className="font-mono text-base font-semibold tabular-nums">
          €{deal.price}
        </span>
        <span className="font-mono text-[11px] text-muted-foreground line-through tabular-nums">
          €{deal.marketValue}
        </span>
      </div>

      <div className="flex flex-col items-end gap-1.5">
        <span
          className={cn(
            'inline-flex items-center gap-0.5 rounded-sm bg-success/15 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-success',
          )}
        >
          <TrendingDown className="size-3" />-{discount}%
        </span>
        <Button
          size="sm"
          variant="outline"
          className="h-7 gap-1 px-2 text-xs"
          asChild
        >
          <a
            href={deal.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open deal for ${deal.cardName}`}
          >
            Open
            <ArrowUpRight className="size-3" />
          </a>
        </Button>
      </div>
    </div>
  )
}
