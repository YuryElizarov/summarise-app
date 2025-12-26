export interface ISummarise {
  id: number
  url: string
  summary: string
  status: 'pending' | 'failed' | 'completed' | 'processing'
  created_at: string
}
