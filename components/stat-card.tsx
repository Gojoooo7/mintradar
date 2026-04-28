import type { LucideIcon } from 'lucide-react'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'

import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

export function StatCard({
  label,
  value,
  delta,
  icon: Icon,
  accent = 'primary',
  hint,
}: {
  label: string
  value: string
  delta?: { value: string; positive?: boolean }
  icon: LucideIcon
  accent?: 'primary' | 'success' | 'destructive'
  hint?: string
}) {
  const accentCls = {
    primary: 'bg-primary/10 text-primary',
    success: 'bg-success/15 text-success',
    destructive: 'bg-destructive/15 text-destructive',
  }[accent]

  return (
    <Card className="relative flex flex-col gap-3 border-border bg-card p-4 overflow-hidden">
      <div className="flex items-start justify-between">
        <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
          {label}
        </span>
        <div
          className={cn(
            'flex size-8 items-center justify-center rounded-md',
            accentCls,
          )}
        >
          <Icon className="size-4" />
        </div>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="font-mono text-2xl font-semibold tracking-tight tabular-nums">
          {value}
        </span>
        {delta && (
          <span
            className={cn(
              'inline-flex items-center gap-0.5 text-xs font-mono font-medium',
              delta.positive ? 'text-success' : 'text-destructive',
            )}
          >
            {delta.positive ? (
              <ArrowUpRight className="size-3" />
            ) : (
              <ArrowDownRight className="size-3" />
            )}
            {delta.value}
          </span>
        )}
      </div>
      {hint && (
        <p className="text-[11px] text-muted-foreground font-mono">{hint}</p>
      )}
    </Card>
  )
}
