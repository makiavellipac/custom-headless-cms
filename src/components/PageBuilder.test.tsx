import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import PageBuilder from './PageBuilder'
import type { CmsBlock } from '../types/cms'

const heroBlock: CmsBlock = {
  tipo: 'hero',
  propiedades: {
    title: 'Hero title',
    subtitle: 'Hero subtitle',
    ctaLabel: 'Hero CTA',
    ctaUrl: '#pricing',
  },
}

const featuresBlock: CmsBlock = {
  tipo: 'features',
  propiedades: {
    title: 'Features title',
    items: [{ icon: '⚡', title: 'Fast', description: 'Very fast' }],
  },
}

const pricingBlock: CmsBlock = {
  tipo: 'pricing',
  propiedades: {
    title: 'Pricing title',
    plans: [
      {
        name: 'Starter',
        price: 0,
        currency: '$',
        period: 'month',
        features: ['1 project'],
        ctaLabel: 'Start now',
      },
    ],
  },
}

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe('PageBuilder', () => {
  it('renders known blocks', () => {
    render(<PageBuilder blocks={[heroBlock, featuresBlock, pricingBlock]} />)

    expect(screen.getByRole('heading', { name: 'Hero title' })).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'Features title' })).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'Pricing title' })).toBeTruthy()
  })

  it('warns and skips unknown block types without breaking the rest', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const blocks: CmsBlock[] = [
      heroBlock,
      { tipo: 'slider', propiedades: { slides: [] } },
      pricingBlock,
    ]

    expect(() => render(<PageBuilder blocks={blocks} />)).not.toThrow()

    expect(warn).toHaveBeenCalledTimes(1)
    expect(warn.mock.calls[0][0]).toContain('slider')
    expect(screen.getByRole('heading', { name: 'Hero title' })).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'Pricing title' })).toBeTruthy()
  })

  it('handles an empty array', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const { container } = render(<PageBuilder blocks={[]} />)

    expect(container.innerHTML).toBe('')
    expect(warn).not.toHaveBeenCalled()
  })

  it('isolates a block that throws while rendering', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    // Missing "plans" makes PricingBlock throw during render.
    const brokenPricing: CmsBlock = { tipo: 'pricing', propiedades: { title: 'Broken' } }

    expect(() =>
      render(<PageBuilder blocks={[heroBlock, brokenPricing, featuresBlock]} />),
    ).not.toThrow()

    expect(screen.getByRole('heading', { name: 'Hero title' })).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'Features title' })).toBeTruthy()
    expect(screen.queryByRole('heading', { name: 'Broken' })).toBeNull()
    expect(error).toHaveBeenCalled()
  })
})
