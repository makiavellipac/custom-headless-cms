export interface CmsBlock {
  tipo: string
  propiedades: Record<string, unknown>
}

export interface HeroProps {
  title: string
  subtitle: string
  ctaLabel: string
  ctaUrl: string
  imageUrl?: string
}

export interface FeatureItem {
  icon: string
  title: string
  description: string
}

export interface FeaturesProps {
  title: string
  items: FeatureItem[]
}

export interface PricingPlan {
  name: string
  price: number
  currency: string
  period: string
  features: string[]
  highlighted?: boolean
  ctaLabel: string
}

export interface PricingProps {
  title: string
  plans: PricingPlan[]
}
