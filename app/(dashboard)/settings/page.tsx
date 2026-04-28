import { Bell, Mail, Smartphone, Webhook, Shield, Coins } from 'lucide-react'

import { PageHeader } from '@/components/page-header'
import { Card } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
} from '@/components/ui/field'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" subtitle="Account · notifications · billing" />
      <main className="flex-1 space-y-4 p-4 md:p-6 max-w-4xl">
        {/* Notifications */}
        <Card className="border-border bg-card p-0 overflow-hidden">
          <SectionHeader
            icon={<Bell className="size-4 text-primary" />}
            title="Notifications"
            description="How and when we ping you about new deals."
          />
          <div className="p-5 space-y-4">
            <NotifyRow
              icon={<Mail className="size-4" />}
              label="Email alerts"
              description="Daily digest + instant for Hot deals."
              defaultChecked
            />
            <Separator />
            <NotifyRow
              icon={<Smartphone className="size-4" />}
              label="Push notifications"
              description="iOS + Android via TCG Deal Alert app."
              defaultChecked
            />
            <Separator />
            <NotifyRow
              icon={<Webhook className="size-4" />}
              label="Discord webhook"
              description="Ping your private flipper server."
            />
          </div>
        </Card>

        {/* Defaults */}
        <Card className="border-border bg-card p-0 overflow-hidden">
          <SectionHeader
            icon={<Coins className="size-4 text-primary" />}
            title="Trading defaults"
            description="Pre-fill new alerts with your usual preferences."
          />
          <div className="p-5">
            <FieldGroup>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field>
                  <FieldLabel htmlFor="currency">Currency</FieldLabel>
                  <Select defaultValue="EUR">
                    <SelectTrigger id="currency">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="EUR">EUR — €</SelectItem>
                      <SelectItem value="USD">USD — $</SelectItem>
                      <SelectItem value="GBP">GBP — £</SelectItem>
                      <SelectItem value="JPY">JPY — ¥</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="threshold">Hot deal threshold</FieldLabel>
                  <Select defaultValue="30">
                    <SelectTrigger id="threshold">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="20">≥ 20% under market</SelectItem>
                      <SelectItem value="30">≥ 30% under market</SelectItem>
                      <SelectItem value="40">≥ 40% under market</SelectItem>
                      <SelectItem value="50">≥ 50% under market</SelectItem>
                    </SelectContent>
                  </Select>
                  <FieldDescription>
                    Deals at or beyond this discount get the Hot tag.
                  </FieldDescription>
                </Field>
                <Field>
                  <FieldLabel htmlFor="region">Default region</FieldLabel>
                  <Select defaultValue="EU">
                    <SelectTrigger id="region">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="EU">European Union</SelectItem>
                      <SelectItem value="FR">France</SelectItem>
                      <SelectItem value="DE">Germany</SelectItem>
                      <SelectItem value="UK">United Kingdom</SelectItem>
                      <SelectItem value="WORLD">Worldwide</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="market-source">Market price source</FieldLabel>
                  <Select defaultValue="cardmarket">
                    <SelectTrigger id="market-source">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cardmarket">Cardmarket avg.</SelectItem>
                      <SelectItem value="tcgplayer">TCGPlayer mid.</SelectItem>
                      <SelectItem value="ebay-sold">eBay sold (30d)</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
              </div>
            </FieldGroup>
          </div>
        </Card>

        {/* Account */}
        <Card className="border-border bg-card p-0 overflow-hidden">
          <SectionHeader
            icon={<Shield className="size-4 text-primary" />}
            title="Account"
            description="Profile and authentication."
            badge={
              <Badge className="bg-primary/15 text-primary hover:bg-primary/15">
                Pro Flipper
              </Badge>
            }
          />
          <div className="p-5">
            <FieldGroup>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field>
                  <FieldLabel htmlFor="display-name">Display name</FieldLabel>
                  <Input id="display-name" defaultValue="K. Tanaka" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input id="email" type="email" defaultValue="k.tanaka@flipmail.eu" />
                </Field>
              </div>
            </FieldGroup>
          </div>
          <div className="flex items-center justify-end gap-2 border-t border-border bg-background/30 px-5 py-3">
            <Button variant="ghost">Cancel</Button>
            <Button className="font-medium">Save changes</Button>
          </div>
        </Card>
      </main>
    </>
  )
}

function SectionHeader({
  icon,
  title,
  description,
  badge,
}: {
  icon: React.ReactNode
  title: string
  description: string
  badge?: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3.5">
      <div className="flex items-center gap-2.5">
        <div className="flex size-8 items-center justify-center rounded-md bg-primary/10">
          {icon}
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-tight">{title}</h2>
          <p className="text-[11px] font-mono text-muted-foreground">
            {description}
          </p>
        </div>
      </div>
      {badge}
    </div>
  )
}

function NotifyRow({
  icon,
  label,
  description,
  defaultChecked,
}: {
  icon: React.ReactNode
  label: string
  description: string
  defaultChecked?: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-start gap-3 min-w-0">
        <div className="flex size-8 items-center justify-center rounded-md bg-secondary/60 text-muted-foreground shrink-0">
          {icon}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium">{label}</p>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
      </div>
      <Switch defaultChecked={defaultChecked} aria-label={label} />
    </div>
  )
}
