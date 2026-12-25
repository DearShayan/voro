import { Fragment, type ReactNode } from 'react'

type Delim = {
  open: string
  close: string
  wrap: (key: string, children: ReactNode) => ReactNode
}

/** Discord profile / status text: **bold**, *italic*, __underline__, ~~strike~~, ||spoiler||, `code` */
const DELIMS: Delim[] = [
  {
    open: '**',
    close: '**',
    wrap: (key, children) => <strong key={key}>{children}</strong>,
  },
  {
    open: '~~',
    close: '~~',
    wrap: (key, children) => (
      <del key={key} className="opacity-80">
        {children}
      </del>
    ),
  },
  {
    open: '||',
    close: '||',
    wrap: (key, children) => (
      <span
        key={key}
        className="rounded bg-ink/10 px-0.5 text-transparent transition-colors hover:text-inherit dark:bg-ink-inverse/15"
      >
        {children}
      </span>
    ),
  },
  {
    open: '__',
    close: '__',
    wrap: (key, children) => <u key={key}>{children}</u>,
  },
  {
    open: '`',
    close: '`',
    wrap: (key, children) => (
      <code
        key={key}
        className="rounded bg-surface-muted px-1 py-px font-mono text-[0.9em] dark:bg-surface-dark-muted"
      >
        {children}
      </code>
    ),
  },
  {
    open: '*',
    close: '*',
    wrap: (key, children) => <em key={key}>{children}</em>,
  },
  {
    open: '_',
    close: '_',
    wrap: (key, children) => <em key={key}>{children}</em>,
  },
]

function findEarliestDelimiter(input: string): { delim: Delim; index: number } | null {
  let best: { delim: Delim; index: number } | null = null

  for (const delim of DELIMS) {
    let from = 0
    while (from < input.length) {
      const index = input.indexOf(delim.open, from)
      if (index === -1) break

      if (delim.open.length === 1) {
        const prev = index > 0 ? input[index - 1] : ''
        const next = input[index + 1] ?? ''
        if (prev === delim.open || next === delim.open) {
          from = index + 1
          continue
        }
      }

      if (!best || index < best.index) {
        best = { delim, index }
      }
      break
    }
  }

  return best
}

function parseDiscordMarkdown(input: string, keyPrefix = 'd'): ReactNode[] {
  if (!input) return []

  const hit = findEarliestDelimiter(input)
  if (!hit) return [input]

  const { delim, index } = hit
  const before = input.slice(0, index)
  const innerStart = index + delim.open.length
  const closeIndex = input.indexOf(delim.close, innerStart)
  if (closeIndex === -1) return [input]

  const inner = input.slice(innerStart, closeIndex)
  const after = input.slice(closeIndex + delim.close.length)

  const nodes: ReactNode[] = []
  if (before) nodes.push(...parseDiscordMarkdown(before, `${keyPrefix}b`))
  const childKey = `${keyPrefix}w`
  nodes.push(delim.wrap(childKey, <Fragment key={`${childKey}-c`}>{parseDiscordMarkdown(inner, `${childKey}i`)}</Fragment>))
  if (after) nodes.push(...parseDiscordMarkdown(after, `${keyPrefix}a`))

  return nodes
}

export function renderDiscordMarkdown(text: string): ReactNode {
  return <>{parseDiscordMarkdown(text)}</>
}

export function DiscordMarkdown({
  text,
  className,
}: {
  text: string
  className?: string
}) {
  if (!text) return null
  if (className) return <span className={className}>{renderDiscordMarkdown(text)}</span>
  return renderDiscordMarkdown(text)
}