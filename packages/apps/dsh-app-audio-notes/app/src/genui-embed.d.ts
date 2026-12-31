export interface GenuiEmbedMountOptions {
  container: HTMLElement
  code: string
  theme?: 'light' | 'dark'
  onError?: (err: Error) => void
}

export function mountGenuiVisual(opts: GenuiEmbedMountOptions): () => void
