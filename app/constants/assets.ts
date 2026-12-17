import manifest from '~/data/assets.json'
import guideAssets from '~/data/guide-assets.json'
import originalAssets from '~/data/original-assets.json'

const assets: Record<string, string> = {
  ...manifest,
  ...originalAssets,
  ...Object.fromEntries(
    Object.entries(guideAssets).map(([name, asset]) => [name, `/${asset.path}`]),
  ),
}

// 보존한 원본 파일명으로 public 자산을 조회합니다.
export const image = (name: string): string => {
  const path = assets[name]
  if (!path) return ''
  const { baseURL } = useRuntimeConfig().app
  return `${baseURL}${path.replace(/^\/+/, '')}`
}
