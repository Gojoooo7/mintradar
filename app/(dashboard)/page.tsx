import {
  BellRing,
  Flame,
  Wallet,
  ArrowRight,
  Activity,
} from 'lucide-react'
import Link from 'next/link'

import { PageHeader } from '@/components/page-header'
import { StatCard } from '@/components/stat-card'
import { RecentDealRow } from '@/components/recent-deal-row'
import { AddAlertSheet } from '@/components/add-alert-sheet'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

import { HOT_DEALS } from '@/lib/mock-data'

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="TCG_DEAL_ALERT // overview"
        actions={<AddAlertSheet />}
      />

      <main className="flex-1 space-y-6 p-4 md:p-6">
        {/* Stat row */}
        <section
          aria-label="Key metrics"
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          <StatCard
            label="Active alerts"
            value="24"
            icon={BellRing}
            accent="primary"
            delta={{ value: '+3', positive: true }}
            hint="2 paused · 22 scanning"
          />
          <StatCard
            label="Matches today"
            value="148"
            icon={Flame}
            accent="destructive"
            delta={{ value: '+22%', positive: true }}
            hint="vs. 7-day average"
          />
          <StatCard
            label="Estimated savings"
            value="€340"
            icon={Wallet}
            accent="success"
            delta={{ value: '+€84', positive: true }}
            hint="month-to-date · realised"
          />
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Recent hot deals */}
          <Card className="lg:col-span-2 border-border bg-card p-0 overflow-hidden">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <Flame className="size-4 text-destructive" />
                <h2 className="text-sm font-semibold tracking-tight">
                  Recent Hot Deals
                </h2>
                <Badge
                  variant="secondary"
                  className="h-5 px-1.5 text-[10px] font-mono"
                >
                  Last 30 min
                </Badge>
              </div>
              <Button
                size="sm"
                variant="ghost"
                className="h-7 gap-1 text-xs text-muted-foreground"
                asChild
              >
                <Link href="/deals">
                  View all
                  <ArrowRight className="size-3" />
                </Link>
              </Button>
            </div>
            <div className="flex flex-col divide-y divide-border/60 p-2">
              {HOT_DEALS.map((deal) => (
                <RecentDealRow key={deal.id} deal={deal} />
              ))}
            </div>
          </Card>

          {/* Live scanner status */}
          <div className="space-y-4">
            <Card className="border-border bg-card p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold tracking-tight">
                  Live Scanner
                </h3>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-success">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-success" />
                  </span>
                  ONLINE
                </span>
              </div>
              <div className="space-y-2.5 font-mono text-[11px]">
                <ScannerRow label="eBay" latency="2.1s" count="84" />
                <ScannerRow label="Vinted" latency="3.4s" count="52" />
                <ScannerRow label="Leboncoin" latency="4.0s" count="12" />
              </div>
              <Separator className="my-3" />
              <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                <span>Avg. response</span>
                <span className="text-foreground">3.2s</span>
              </div>
            </Card>

            <Card className="border-border bg-card p-4">
              <div className="flex items-center gap-2 mb-3">
                <Activity className="size-4 text-primary" />
                <h3 className="text-sm font-semibold tracking-tight">
                  Today's flow
                </h3>
              </div>
              <div className="space-y-2 text-xs">
                <FlowRow label="Listings scanned" value="12,408" />
                <FlowRow label="Matched against alerts" value="148" />
                <FlowRow label="Above threshold" value="34" accent />
                <FlowRow label="Sniped (clicked)" value="9" />
              </div>
            </Card>
          </div>
        </div>
      </main>
    </>
  )
}

function ScannerRow({
  label,
  latency,
  count,
}: {
  label: string
  latency: string
  count: string
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="size-1.5 rounded-full bg-success" />
        <span className="text-foreground">{label}</span>
      </div>
      <div className="flex items-center gap-3 text-muted-foreground">
        <span>{count}/m</span>
        <span className="text-foreground tabular-nums">{latency}</span>
      </div>
    </div>
  )
}

function FlowRow({
  label,
  value,
  accent,
}: {
  label: string
  value: string
  accent?: boolean
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span
        className={`font-mono tabular-nums ${
          accent ? 'text-primary font-semibold' : 'text-foreground'
        }`}
      >
        {value}
      </span>
    </div>
  )
}
