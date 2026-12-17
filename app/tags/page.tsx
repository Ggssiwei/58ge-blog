import { genPageMetadata } from 'app/seo'
import Chapter from '@/components/world/Chapter'
import { Topics, topics } from '@/components/world/Topics'

export const metadata = genPageMetadata({ title: 'Tags', description: 'Things I blog about' })

export default function Page() {
  return (
    <>
      <Chapter name="Tags">标签收藏 · {topics.length} 个标签</Chapter>
      <nav aria-label="按标签查看文章" className="paper topic-grid topic-links">
        {topics.length ? <Topics /> : 'No tags found.'}
      </nav>
    </>
  )
}
