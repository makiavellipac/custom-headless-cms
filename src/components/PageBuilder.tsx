import type { ComponentType } from 'react'
import type { CmsBlock } from '../types/cms'
import BlockErrorBoundary from './BlockErrorBoundary'
import FeaturesBlock from './FeaturesBlock'
import HeroBlock from './HeroBlock'
import PricingBlock from './PricingBlock'

type BlockComponent = ComponentType<Record<string, unknown>>

// Props are validated by the CMS contract, so each component is widened here once.
const COMPONENT_MAP: Record<string, BlockComponent> = {
  hero: HeroBlock as unknown as BlockComponent,
  features: FeaturesBlock as unknown as BlockComponent,
  pricing: PricingBlock as unknown as BlockComponent,
}

interface PageBuilderProps {
  blocks: CmsBlock[]
}

export default function PageBuilder({ blocks }: PageBuilderProps) {
  return (
    <>
      {blocks.map((block, index) => {
        const Component = Object.hasOwn(COMPONENT_MAP, block.tipo)
          ? COMPONENT_MAP[block.tipo]
          : undefined

        if (!Component) {
          console.warn(`PageBuilder: unknown block type "${block.tipo}" (index ${index}), skipping.`)
          return import.meta.env.DEV ? (
            <div
              key={index}
              className="mx-auto my-2 max-w-6xl rounded-md bg-amber-50 px-4 py-2 text-sm text-amber-700"
            >
              Unknown block type: "{block.tipo}"
            </div>
          ) : null
        }

        return (
          <BlockErrorBoundary key={index} blockType={block.tipo}>
            <Component {...block.propiedades} />
          </BlockErrorBoundary>
        )
      })}
    </>
  )
}
