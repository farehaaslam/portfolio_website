export interface ResearchPaper {
  title: string
  authors: string
  publication: string
  type: 'Book' | 'Paper'
  url?: string
  description: string
}

export interface ResearchArea {
  title: string
  subtitle: string
  order: number
  status: 'draft' | 'published'
  entries: ResearchPaper[]
}
