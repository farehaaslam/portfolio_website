export interface PortfolioProject {
  title: string
  status: 'draft' | 'published'
  featured: boolean
  tech: string[]
  description: string[]
  link?: string
}
