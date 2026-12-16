export interface GuideSection {
  title: string
  text?: string
  items?: string[]
  steps?: string[]
  table?: { headers: string[]; rows: string[][] }
  images?: { file: string; alt: string }[]
  links?: { label: string; to: string }[]
  faq?: { question: string; answer: string }[]
}
export interface GuidePage {
  slug: string
  title: string
  section: string
  group: string
  source: string
  intro: string
  hero?: string
  widget?: string
  tabs: { label: string; sections: GuideSection[] }[]
}
export interface NavigationItem {
  slug: string
  title: string
  section: string
  group: string
  path: string
  source: string
}
