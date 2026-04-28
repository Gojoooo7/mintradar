'use client'

import * as React from 'react'
import { Plus, Search, Save, BellRing } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Input } from '@/components/ui/input'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
  FieldSet,
  FieldLegend,
} from '@/components/ui/field'
import { Separator } from '@/components/ui/separator'

type Props = {
  trigger?: React.ReactNode
}

export function AddAlertSheet({ trigger }: Props) {
  const [open, setOpen] = React.useState(false)
  const [platforms, setPlatforms] = React.useState<string[]>(['eBay', 'Vinted'])

  function togglePlatform(p: string) {
    setPlatforms((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p],
    )
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setOpen(false)
    toast.success('Alert created', {
      description: 'Scanner will start matching deals within 60 seconds.',
    })
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        {trigger ?? (
          <Button className="gap-2 font-medium">
            <Plus className="size-4" />
            Add New Alert
          </Button>
        )}
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md flex flex-col gap-0 p-0 bg-card"
      >
        <SheetHeader className="border-b border-border px-6 py-5">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-md bg-primary/15 text-primary">
              <BellRing className="size-4" />
            </div>
            <div>
              <SheetTitle className="text-base">New Deal Alert</SheetTitle>
              <SheetDescription className="text-xs">
                Get notified the second a card matches your criteria.
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        <form
          onSubmit={onSubmit}
          className="flex-1 overflow-y-auto px-6 py-5"
        >
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="card-name">Card name</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <Search className="size-4 text-muted-foreground" />
                </InputGroupAddon>
                <InputGroupInput
                  id="card-name"
                  placeholder="e.g. Charizard ex, Luffy Leader…"
                  required
                />
              </InputGroup>
              <FieldDescription>
                We match against title and listing description.
              </FieldDescription>
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <Field>
                <FieldLabel htmlFor="tcg">TCG</FieldLabel>
                <Select defaultValue="Pokémon">
                  <SelectTrigger id="tcg">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pokémon">Pokémon</SelectItem>
                    <SelectItem value="One Piece">One Piece</SelectItem>
                  </SelectContent>
                </Select>
              </Field>

              <Field>
                <FieldLabel htmlFor="set">Set / Card #</FieldLabel>
                <Input
                  id="set"
                  placeholder="151 / 199-165"
                />
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="condition">Condition</FieldLabel>
              <Select defaultValue="Raw NM">
                <SelectTrigger id="condition">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Raw NM">Raw — Near Mint</SelectItem>
                  <SelectItem value="Raw LP">Raw — Lightly Played</SelectItem>
                  <SelectItem value="PSA 9">PSA 9</SelectItem>
                  <SelectItem value="PSA 10">PSA 10</SelectItem>
                  <SelectItem value="BGS 9.5">BGS 9.5</SelectItem>
                  <SelectItem value="CGC 9">CGC 9</SelectItem>
                </SelectContent>
              </Select>
            </Field>

            <Field>
              <FieldLabel htmlFor="max-price">Max price</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <span className="text-sm font-medium text-muted-foreground">
                    €
                  </span>
                </InputGroupAddon>
                <InputGroupInput
                  id="max-price"
                  type="number"
                  inputMode="decimal"
                  placeholder="180"
                  defaultValue="180"
                  required
                />
              </InputGroup>
              <FieldDescription>
                Trigger only when listing price ≤ this amount.
              </FieldDescription>
            </Field>

            <Separator />

            <FieldSet>
              <FieldLegend>Platforms to scan</FieldLegend>
              <FieldDescription>
                We poll selected marketplaces every few seconds.
              </FieldDescription>
              <div className="grid grid-cols-1 gap-2 pt-2">
                {(['eBay', 'Vinted', 'Leboncoin'] as const).map((p) => {
                  const checked = platforms.includes(p)
                  return (
                    <label
                      key={p}
                      htmlFor={`pf-${p}`}
                      className="flex items-center gap-3 rounded-md border border-border bg-background/40 px-3 py-2.5 cursor-pointer transition hover:border-primary/40 has-[[data-state=checked]]:border-primary/60 has-[[data-state=checked]]:bg-primary/5"
                    >
                      <Checkbox
                        id={`pf-${p}`}
                        checked={checked}
                        onCheckedChange={() => togglePlatform(p)}
                      />
                      <span className="text-sm font-medium flex-1">{p}</span>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {p === 'eBay'
                          ? 'EU + global'
                          : p === 'Vinted'
                            ? 'EU'
                            : 'FR only'}
                      </span>
                    </label>
                  )
                })}
              </div>
            </FieldSet>
          </FieldGroup>
        </form>

        <SheetFooter className="border-t border-border bg-card px-6 py-4 flex-row gap-2">
          <SheetClose asChild>
            <Button variant="ghost" className="flex-1">
              Cancel
            </Button>
          </SheetClose>
          <Button onClick={onSubmit} className="flex-1 gap-2 font-medium">
            <Save className="size-4" />
            Save Alert
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
