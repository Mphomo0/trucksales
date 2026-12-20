export type InlineSegment =
  | { type: 'text'; text: string }
  | { type: 'link'; text: string; href: string; external: boolean }

const LINK = /\[([^\]]+)\]\((https:\/\/[^)\s]+|\/[^)\s/][^)\s]*)\)/g

/**
 * Splits copy written with `[text](https://...)` or `[text](/path)` links
 * into text and link segments, so config strings can cite a source or link
 * a page on this site without holding JSX. Only https URLs and site-relative
 * paths are recognised; anything else stays as plain text.
 */
export function parseInlineLinks(copy: string): InlineSegment[] {
  const segments: InlineSegment[] = []
  let last = 0
  for (const match of copy.matchAll(LINK)) {
    const start = match.index ?? 0
    if (start > last) segments.push({ type: 'text', text: copy.slice(last, start) })
    const href = match[2]
    segments.push({ type: 'link', text: match[1], href, external: href.startsWith('https://') })
    last = start + match[0].length
  }
  if (last < copy.length) segments.push({ type: 'text', text: copy.slice(last) })
  return segments
}
