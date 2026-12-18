import { execFileSync, spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import ghPages from 'gh-pages'

const projectRoot = fileURLToPath(new URL('../', import.meta.url))
const repository = 'yheun03/cloneAsiana'
const baseURL = '/cloneAsiana/'
const buildOnly = process.argv.includes('--build-only')
const pagesEndpoint = `repos/${repository}/pages`

function readPages() {
  const result = spawnSync('gh', ['api', pagesEndpoint], { cwd: projectRoot, encoding: 'utf8' })
  if (result.error)
    throw new Error('GitHub CLI(gh)가 필요합니다. 설치 후 gh auth login을 실행해 주세요.')
  if (result.status !== 0 && !result.stderr.includes('HTTP 404')) {
    throw new Error(
      `GitHub Pages 설정을 확인하지 못했습니다. gh auth login 상태와 저장소 권한을 확인해 주세요.\n${result.stderr}`,
    )
  }
  if (result.status !== 0) return { exists: false, configured: false }
  const pages: unknown = JSON.parse(result.stdout)
  const configured = Boolean(
    pages &&
    typeof pages === 'object' &&
    'source' in pages &&
    pages.source &&
    typeof pages.source === 'object' &&
    'branch' in pages.source &&
    pages.source.branch === 'gh-pages' &&
    'path' in pages.source &&
    pages.source.path === '/',
  )
  return { exists: true, configured }
}

async function deploy() {
  // 인증 문제는 빌드 전에 확인하고, 빌드 전용 실행은 원격 저장소에 접근하지 않습니다.
  const pages = buildOnly ? null : readPages()
  execFileSync(process.execPath, ['scripts/generate-seo.ts'], {
    cwd: projectRoot,
    stdio: 'inherit',
  })
  execFileSync(
    process.execPath,
    ['node_modules/nuxt/bin/nuxt.mjs', 'generate', '--preset', 'github_pages'],
    {
      cwd: projectRoot,
      stdio: 'inherit',
      env: { ...process.env, NITRO_PRESET: 'github_pages', NUXT_APP_BASE_URL: baseURL },
    },
  )

  if (buildOnly) {
    console.log(`GitHub Pages 빌드 완료: .output/public (기본 경로: ${baseURL})`)
    return
  }

  await new Promise<void>((resolve, reject) => {
    ghPages.publish(
      fileURLToPath(new URL('../.output/public/', import.meta.url)),
      {
        repo: `https://github.com/${repository}.git`,
        branch: 'gh-pages',
        dotfiles: true,
        message: 'deploy: GitHub Pages 갱신',
      },
      (error) => (error ? reject(error) : resolve()),
    )
  })

  // 첫 업로드로 브랜치가 생성된 뒤 Pages의 배포 소스를 연결합니다.
  if (!pages?.configured) {
    const configured = spawnSync(
      'gh',
      ['api', '--method', pages?.exists ? 'PUT' : 'POST', pagesEndpoint, '--input', '-'],
      {
        cwd: projectRoot,
        encoding: 'utf8',
        input: JSON.stringify({ build_type: 'legacy', source: { branch: 'gh-pages', path: '/' } }),
      },
    )
    if (configured.status !== 0) {
      throw new Error(
        `gh-pages 업로드는 완료했지만 Pages 설정에 실패했습니다. 저장소 Settings → Pages에서 gh-pages 브랜치의 / (root)를 선택해 주세요.\n${configured.stderr}`,
      )
    }
  }
  console.log('배포 업로드 완료: https://yheun03.github.io/cloneAsiana/')
  console.log('GitHub Pages의 빌드가 끝나면 변경 내용이 공개됩니다.')
}

deploy().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error))
  process.exitCode = 1
})
