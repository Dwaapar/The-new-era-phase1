export interface User {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  role: 'owner' | 'user'
}

export interface AutomationService {
  id: string
  owner_id: string
  title: string
  description: string
  price_cents: number
  duration_minutes: number
  active: boolean
  created_at: string
}

export interface Workflow {
  id: string
  owner_id: string
  name: string
  description: string
  config: any
  published: boolean
  price_cents: number
  created_at: string
}

export interface DigitalAsset {
  id: string
  owner_id: string
  title: string
  description: string
  slug: string
  price_cents: number
  file_path?: string
  file_size?: number
  download_count: number
  created_at: string
}

export interface AIAgent {
  id: string
  owner_id: string
  name: string
  description: string
  prompt: string
  tools: string[]
  requires_api_key: boolean
  active: boolean
  created_at: string
}

export interface AffiliateLink {
  id: string
  owner_id: string
  code: string
  target_url: string
  title: string
  description?: string
  click_count: number
  created_at: string
}

export interface DecisionGuide {
  id: string
  owner_id: string
  title: string
  description: string
  slug: string
  tree: any
  view_count: number
  created_at: string
}

export interface ProductivityTool {
  id: string
  name: string
  description: string
  category: string
  active: boolean
}