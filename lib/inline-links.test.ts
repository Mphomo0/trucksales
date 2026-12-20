import { describe, it, expect } from 'vitest'
import { parseInlineLinks } from './inline-links'

describe('parseInlineLinks', () => {
  it('returns plain copy as one text segment', () => {
    expect(parseInlineLinks('No links here.')).toEqual([
      { type: 'text', text: 'No links here.' },
    ])
  })

  it('splits text and links in order', () => {
    expect(
      parseInlineLinks('The [Canter](https://www.fuso.co.za/a/) is light, the [FJ](https://www.fuso.co.za/b/) is not.')
    ).toEqual([
      { type: 'text', text: 'The ' },
      { type: 'link', text: 'Canter', href: 'https://www.fuso.co.za/a/' },
      { type: 'text', text: ' is light, the ' },
      { type: 'link', text: 'FJ', href: 'https://www.fuso.co.za/b/' },
      { type: 'text', text: ' is not.' },
    ])
  })

  it('handles a link at the start of the copy', () => {
    expect(parseInlineLinks('[FUSO](https://www.fuso.co.za/) rates it.')).toEqual([
      { type: 'link', text: 'FUSO', href: 'https://www.fuso.co.za/' },
      { type: 'text', text: ' rates it.' },
    ])
  })

  it('leaves non-https links as text', () => {
    expect(parseInlineLinks('See [this](javascript:alert(1)).')).toEqual([
      { type: 'text', text: 'See [this](javascript:alert(1)).' },
    ])
  })
})
