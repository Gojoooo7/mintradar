import { Search, BellRing, Pencil, Trash2, MoreHorizontal } from 'lucide-react'

import { PageHeader } from '@/components/page-header'
import { AddAlertSheet } from '@/components/add-alert-sheet'
import { TcgBadge } from '@/components/tcg-badge'
import { PlatformIcon } from '@/components/platform-icon'

import { Card } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'

import { ALERTS } from '@/lib/mock-data'

export default function AlertsPage() {
  const activeCount = ALERTS.filter((a) => a.status).length
  const pausedCount = ALERTS.length - activeCount

  return (
    <>
      <PageHeader
        title="Active Alerts"
        subtitle={`${activeCount} scanning · ${pausedCount} paused`}
        actions={<AddAlertSheet />}
      />

      <main className="flex-1 space-y-4 p-4 md:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <InputGroup className="w-full sm:max-w-sm">
            <InputGroupAddon>
              <Search className="size-4 text-muted-foreground" />
            </InputGroupAddon>
            <InputGroupInput
              placeholder="Search alerts by card, set, query…"
              aria-label="Search alerts"
            />
          </InputGroup>

          <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2 py-1">
              <span className="size-1.5 rounded-full bg-success" />
              {activeCount} active
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2 py-1">
              <span className="size-1.5 rounded-full bg-muted-foreground" />
              {pausedCount} paused
            </span>
          </div>
        </div>

        <Card className="border-border bg-card p-0 overflow-hidden">
          <TooltipProvider delayDuration={150}>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="w-[60px] text-[10px] font-mono uppercase tracking-wider">
                      On
                    </TableHead>
                    <TableHead className="text-[10px] font-mono uppercase tracking-wider">
                      Query
                    </TableHead>
                    <TableHead className="text-[10px] font-mono uppercase tracking-wider">
                      Set
                    </TableHead>
                    <TableHead className="text-[10px] font-mono uppercase tracking-wider">
                      Condition
                    </TableHead>
                    <TableHead className="text-right text-[10px] font-mono uppercase tracking-wider">
                      Max €
                    </TableHead>
                    <TableHead className="text-[10px] font-mono uppercase tracking-wider">
                      Platforms
                    </TableHead>
                    <TableHead className="text-right text-[10px] font-mono uppercase tracking-wider">
                      Today
                    </TableHead>
                    <TableHead className="text-right w-[100px] text-[10px] font-mono uppercase tracking-wider">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ALERTS.map((alert) => (
                    <TableRow
                      key={alert.id}
                      className="border-border group/row hover:bg-secondary/40 data-[state=off]:opacity-60"
                      data-state={alert.status ? 'on' : 'off'}
                    >
                      <TableCell>
                        <Switch
                          defaultChecked={alert.status}
                          aria-label={`Toggle alert for ${alert.query}`}
                        />
                      </TableCell>
                      <TableCell className="max-w-[260px]">
                        <div className="flex items-center gap-2">
                          <TcgBadge tcg={alert.tcg} />
                          <span className="font-medium text-sm truncate">
                            {alert.query}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-xs text-muted-foreground">
                        {alert.set}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className="font-mono text-[10px] border-border"
                        >
                          {alert.condition}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right font-mono tabular-nums text-sm">
                        €{alert.maxPrice}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          {alert.platforms.map((p) => (
                            <Tooltip key={p}>
                              <TooltipTrigger asChild>
                                <span className="inline-flex">
                                  <PlatformIcon platform={p} size="sm" />
                                </span>
                              </TooltipTrigger>
                              <TooltipContent>{p}</TooltipContent>
                            </Tooltip>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            alert.matchesToday > 0
                              ? 'text-success font-semibold'
                              : 'text-muted-foreground'
                          }`}
                        >
                          {alert.matchesToday}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-end gap-0.5">
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="size-7 text-muted-foreground hover:text-foreground"
                                aria-label="Edit alert"
                              >
                                <Pencil className="size-3.5" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Edit</TooltipContent>
                          </Tooltip>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="size-7 text-muted-foreground hover:text-destructive"
                                aria-label="Delete alert"
                              >
                                <Trash2 className="size-3.5" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Delete</TooltipContent>
                          </Tooltip>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-7 text-muted-foreground hover:text-foreground"
                            aria-label="More options"
                          >
                            <MoreHorizontal className="size-3.5" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TooltipProvider>
        </Card>

        <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <BellRing className="size-3" />
            Showing {ALERTS.length} of {ALERTS.length} alerts
          </span>
          <span>Updated 2s ago</span>
        </div>
      </main>
    </>
  )
}
