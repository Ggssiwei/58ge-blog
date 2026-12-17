import { slug } from 'github-slugger'
import tagData from 'app/tag-data.json'
import Link from '@/components/Link'
import { Icon } from './PixelArt'

export const topics = Object.entries(tagData).sort((a, b) => b[1] - a[1])

const names: Record<string, string> = {
  typescript: 'TypeScript',
  javascript: 'JavaScript',
  html: 'HTML',
  useref: 'useRef',
  usecallback: 'useCallback',
  useeffect: 'useEffect',
}
export function topicName(tag: string, fallback = tag.charAt(0).toUpperCase() + tag.slice(1)) {
  return Object.hasOwn(names, tag) ? names[tag] : fallback
}

export function Topics({ active }: { active?: string }) {
  return (
    <>
      {topics.map(([tag, count]) => (
        <Link
          key={tag}
          href={`/tags/${slug(tag)}`}
          aria-label={`View posts tagged ${tag} (${count})`}
          aria-current={active === slug(tag) ? 'page' : undefined}
        >
          <Icon name="tag" />
          <span>{topicName(tag)}</span>
          <b>{count}</b>
        </Link>
      ))}
    </>
  )
}
