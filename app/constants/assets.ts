import manifest from '~/data/assets.json'

const assets: Record<string, string> = manifest

// 보존한 원본 파일명으로 public 자산을 조회합니다.
export const image = (name: string): string => {
  const path = assets[name]
  if (!path) return ''
  const { baseURL } = useRuntimeConfig().app
  return `${baseURL}${path.replace(/^\/+/, '')}`
}
