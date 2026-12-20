export type InlineSegment =
  | { type: 'text'; text: string }
  | { type: 'link'; text: string; href: string }

const LINK = /\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g

/**
 * Splits copy written with `[text](https://...)` links into text and link
 * segments, so config strings can cite a source inline without holding JSX.
 * Only https links are recognised; anything else stays as plain text.
 */
export function parseInlineLinks(copy: string): InlineSegment[] {
  const segments: InlineSegment[] = []
  let last = 0
  for (const match of copy.matchAll(LINK)) {
    const start = match.index ?? 0
    if (start > last) segments.push({ type: 'text', text: copy.slice(last, start) })
    segments.push({ type: 'link', text: match[1], href: match[2] })
    last = start + match[0].length
  }
  if (last < copy.length) segments.push({ type: 'text', text: copy.slice(last) })
  return segments
}
