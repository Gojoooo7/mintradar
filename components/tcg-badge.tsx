import { cn } from '@/lib/utils'
import type { TCG } from '@/lib/mock-data'

export function TcgBadge({
  tcg,
  className,
}: {
  tcg: TCG
  className?: string
}) {
  const isPokemon = tcg === 'Pokémon'
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-sm border px-1.5 py-0.5 text-[10px] font-mono uppercase tracking-wider',
        isPokemon
          ? 'border-primary/40 bg-primary/10 text-primary'
          : 'border-destructive/40 bg-destructive/10 text-destructive',
        className,
      )}
    >
      <span
        className={cn(
          'size-1.5 rounded-full',
          isPokemon ? 'bg-primary' : 'bg-destructive',
        )}
      />
      {isPokemon ? 'PKMN' : 'OP'}
    </span>
  )
}
