import Image from 'next/image'
import { ArrowUpRight, Clock, Flame, TrendingDown } from 'lucide-react'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { TcgBadge } from '@/components/tcg-badge'
import { PlatformIcon } from '@/components/platform-icon'
import {
  type Deal,
  formatTimeAgo,
  discountPercent,
} from '@/lib/mock-data'
import { cn } from '@/lib/utils'

export function DealCard({
  deal,
  variant = 'default',
}: {
  deal: Deal
  variant?: 'default' | 'compact'
}) {
  const discount = discountPercent(deal.price, deal.marketValue)
  const profit = deal.marketValue - deal.price

  return (
    <Card className="group relative flex flex-col overflow-hidden border-border bg-card p-0 transition hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
      {deal.hot && (
        <div className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-sm bg-destructive px-1.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider text-destructive-foreground">
          <Flame className="size-3" />
          Hot
        </div>
      )}
      <div className="absolute right-3 top-3 z-10">
        <PlatformIcon platform={deal.platform} />
      </div>

      <div className="relative aspect-[3/4] w-full bg-secondary/40 overflow-hidden">
        <Image
          src={deal.imageUrl || '/placeholder.svg'}
          alt={`${deal.cardName} from ${deal.set}`}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-card to-transparent" />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 mb-1">
              <TcgBadge tcg={deal.tcg} />
              <span className="font-mono text-[10px] text-muted-foreground truncate">
                {deal.cardNumber}
              </span>
            </div>
            <h3 className="font-medium text-sm leading-tight truncate text-pretty">
              {deal.cardName}
            </h3>
            <p className="text-xs text-muted-foreground truncate mt-0.5">
              {deal.set}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 rounded-md border border-border bg-background/40 p-2">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
              Listed
            </p>
            <p className="font-mono text-base font-semibold tabular-nums">
              €{deal.price}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
              Market
            </p>
            <p className="font-mono text-base text-muted-foreground line-through tabular-nums">
              €{deal.marketValue}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs">
          <span
            className={cn(
              'inline-flex items-center gap-1 rounded-sm px-1.5 py-0.5 font-mono font-semibold',
              discount >= 30
                ? 'bg-success/15 text-success'
                : 'bg-success/10 text-success',
            )}
          >
            <TrendingDown className="size-3" />-{discount}%
          </span>
          <span className="font-mono text-success">+€{profit}</span>
        </div>

        <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3" />
            {formatTimeAgo(deal.foundMinutesAgo)}
          </span>
          <Badge
            variant="outline"
            className="font-mono text-[9px] h-5 px-1.5 border-border"
          >
            {deal.condition}
          </Badge>
        </div>

        <Button
          size="sm"
          className="w-full gap-1.5 font-medium mt-auto"
          asChild
        >
          <a
            href={deal.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Go to deal for ${deal.cardName}`}
          >
            Go to Deal
            <ArrowUpRight className="size-3.5" />
          </a>
        </Button>
      </div>
    </Card>
  )
}
