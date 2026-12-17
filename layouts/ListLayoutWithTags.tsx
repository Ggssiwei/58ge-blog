'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { formatDate } from 'pliny/utils/formatDate'
import type { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import Link from '@/components/Link'
import Tag from '@/components/Tag'
import Chapter from '@/components/world/Chapter'
import { Topics, topicName } from '@/components/world/Topics'
import { Icon } from '@/components/world/PixelArt'
import siteMetadata from '@/data/siteMetadata'

interface PaginationProps {
  totalPages: number
  currentPage: number
}
interface ListLayoutProps {
  posts: CoreContent<Blog>[]
  title: string
  initialDisplayPosts?: CoreContent<Blog>[]
  pagination?: PaginationProps
}

function Pagination({ totalPages, currentPage }: PaginationProps) {
  const base = usePathname()
    .replace(/\/page\/\d+\/?$/, '')
    .replace(/\/$/, '')
  return (
    <nav className="journal-pages" aria-label="文章分页">
      {currentPage > 1 ? (
        <Link rel="prev" href={currentPage === 2 ? base : `${base}/page/${currentPage - 1}`}>
          ← 上一页
        </Link>
      ) : (
        <button disabled>← 上一页</button>
      )}
      <span>
        {currentPage} / {totalPages}
      </span>
      {currentPage < totalPages ? (
        <Link rel="next" href={`${base}/page/${currentPage + 1}`}>
          下一页 →
        </Link>
      ) : (
        <button disabled>下一页 →</button>
      )}
    </nav>
  )
}

export default function ListLayoutWithTags({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
}: ListLayoutProps) {
  const tag = decodeURIComponent(usePathname().split('/tags/')[1]?.split('/')[0] || '')
  const filters = useRef<HTMLElement>(null)
  useEffect(() => {
    const list = filters.current
    const selected = list?.querySelector<HTMLElement>('[aria-current]')
    if (!list || !selected) return
    const reveal = () => {
      list.scrollLeft = selected.offsetLeft - (list.clientWidth - selected.offsetWidth) / 2
      list.scrollTop = selected.offsetTop - (list.clientHeight - selected.offsetHeight) / 2
    }
    const observer = new ResizeObserver(reveal)
    observer.observe(list)
    return () => observer.disconnect()
  }, [tag])
  const displayPosts = initialDisplayPosts.length ? initialDisplayPosts : posts
  return (
    <>
      <Chapter name={tag ? 'Tags' : 'Blog'}>
        {tag ? '# ' + topicName(tag, title) : '全部文章'} · {posts.length} 篇
      </Chapter>
      <div className="archive">
        <aside className="game-frame topics">
          <nav ref={filters} className="topic-links" aria-label="文章分类">
            <Link href="/blog" aria-current={!tag ? 'page' : undefined}>
              <Icon name="book" />
              全部文章
            </Link>
            <Topics active={tag} />
          </nav>
        </aside>
        <div className="paper entries">
          {displayPosts.length === 0 && <p className="py-10">No posts found.</p>}
          {displayPosts.map(({ path, date, title, summary, tags }) => (
            <article key={path}>
              <time dateTime={date} suppressHydrationWarning>
                <Icon name="calendar" />
                {formatDate(date, siteMetadata.locale)}
              </time>
              <h2>
                <Link href={`/${path}`}>
                  {title}
                  <Icon name="arrow" />
                </Link>
              </h2>
              <p>{summary}</p>
              <div className="flex flex-wrap">
                {tags?.map((tag) => (
                  <Tag key={tag} text={tag} />
                ))}
              </div>
            </article>
          ))}
          {pagination && pagination.totalPages > 1 && <Pagination {...pagination} />}
        </div>
      </div>
    </>
  )
}
