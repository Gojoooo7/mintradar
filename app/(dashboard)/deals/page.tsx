import { Filter, ArrowDownUp, RefreshCcw, Search } from 'lucide-react'

import { PageHeader } from '@/components/page-header'
import { DealCard } from '@/components/deal-card'
import { AddAlertSheet } from '@/components/add-alert-sheet'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  ToggleGroup,
  ToggleGroupItem,
} from '@/components/ui/toggle-group'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group'

import { ALL_DEALS, discountPercent } from '@/lib/mock-data'

export default function DealsPage() {
  const totalSavings = ALL_DEALS.reduce(
    (acc, d) => acc + (d.marketValue - d.price),
    0,
  )
  const avgDiscount = Math.round(
    ALL_DEALS.reduce((acc, d) => acc + discountPercent(d.price, d.marketValue), 0) /
      ALL_DEALS.length,
  )

  return (
    <>
      <PageHeader
        title="Latest Deals"
        subtitle="Live · auto-refresh 5s"
        actions={
          <>
            <Button variant="outline" size="sm" className="gap-1.5">
              <RefreshCcw className="size-3.5" />
              <span className="hidden sm:inline">Refresh</span>
            </Button>
            <AddAlertSheet />
          </>
        }
      />

      <main className="flex-1 space-y-4 p-4 md:p-6">
        {/* Summary strip */}
        <Card className="border-border bg-card p-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
          <SummaryItem label="Matches" value={String(ALL_DEALS.length)} />
          <SummaryItem
            label="Avg. discount"
            value={`-${avgDiscount}%`}
            accent="success"
          />
          <SummaryItem
            label="Potential savings"
            value={`€${totalSavings}`}
            accent="success"
          />
          <SummaryItem label="Window" value="Last 24h" />
          <span className="ml-auto inline-flex items-center gap-1.5 text-[11px] font-mono text-success">
            <span className="size-1.5 rounded-full bg-success animate-pulse" />
            STREAMING
          </span>
        </Card>

        {/* Filter bar */}
        <Card className="border-border bg-card p-3">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <InputGroup className="flex-1 lg:max-w-xs">
              <InputGroupAddon>
                <Search className="size-4 text-muted-foreground" />
              </InputGroupAddon>
              <InputGroupInput
                placeholder="Filter by name, set, seller…"
                aria-label="Search deals"
              />
            </InputGroup>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5 rounded-md border border-border bg-background/40 px-2 py-1">
                <Filter className="size-3 text-muted-foreground" />
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                  TCG
                </span>
                <ToggleGroup
                  type="single"
                  defaultValue="all"
                  size="sm"
                  className="ml-1"
                >
                  <ToggleGroupItem value="all" className="h-6 px-2 text-xs">
                    All
                  </ToggleGroupItem>
                  <ToggleGroupItem value="pkmn" className="h-6 px-2 text-xs">
                    Pokémon
                  </ToggleGroupItem>
                  <ToggleGroupItem value="op" className="h-6 px-2 text-xs">
                    One Piece
                  </ToggleGroupItem>
                </ToggleGroup>
              </div>

              <div className="flex items-center gap-1.5 rounded-md border border-border bg-background/40 px-2 py-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                  Source
                </span>
                <ToggleGroup
                  type="multiple"
                  defaultValue={['ebay', 'vinted', 'leboncoin']}
                  size="sm"
                  className="ml-1"
                >
                  <ToggleGroupItem value="ebay" className="h-6 px-2 text-xs">
                    eBay
                  </ToggleGroupItem>
                  <ToggleGroupItem value="vinted" className="h-6 px-2 text-xs">
                    Vinted
                  </ToggleGroupItem>
                  <ToggleGroupItem value="leboncoin" className="h-6 px-2 text-xs">
                    Lbc
                  </ToggleGroupItem>
                </ToggleGroup>
              </div>

              <div className="flex items-center gap-1.5">
                <ArrowDownUp className="size-3.5 text-muted-foreground" />
                <Select defaultValue="profit">
                  <SelectTrigger className="h-8 w-[160px] text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="profit">Sort: Profit</SelectItem>
                    <SelectItem value="discount">Sort: Discount %</SelectItem>
                    <SelectItem value="time">Sort: Newest</SelectItem>
                    <SelectItem value="price-asc">Sort: Price ↑</SelectItem>
                    <SelectItem value="price-desc">Sort: Price ↓</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </Card>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
          {ALL_DEALS.map((deal) => (
            <DealCard key={deal.id} deal={deal} />
          ))}
        </div>
      </main>
    </>
  )
}

function SummaryItem({
  label,
  value,
  accent,
}: {
  label: string
  value: string
  accent?: 'success'
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <span
        className={`font-mono text-sm font-semibold tabular-nums ${
          accent === 'success' ? 'text-success' : 'text-foreground'
        }`}
      >
        {value}
      </span>
    </div>
  )
}
