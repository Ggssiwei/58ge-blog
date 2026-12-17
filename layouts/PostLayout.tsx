import { ReactNode } from 'react'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog, Authors } from 'contentlayer/generated'
import Comments from '@/components/Comments'
import Link from '@/components/Link'
import { Icon } from '@/components/world/PixelArt'
import Image from '@/components/Image'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'
import ScrollTopAndComment from '@/components/ScrollTopAndComment'

const editUrl = (path) => `${siteMetadata.siteRepo}/blob/main/data/${path}`

const postDateTemplate: Intl.DateTimeFormatOptions = {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
}

interface LayoutProps {
  content: CoreContent<Blog>
  authorDetails: CoreContent<Authors>[]
  next?: { path: string; title: string }
  prev?: { path: string; title: string }
  children: ReactNode
}

export default function PostLayout({ content, authorDetails, next, prev, children }: LayoutProps) {
  const { filePath, path, slug, date, title, tags } = content
  const basePath = path.split('/')[0]

  return (
    <>
      <ScrollTopAndComment />
      <article className="reading">
        <header className="chapter game-frame" data-scene="Blog">
          <Link href={`/${basePath}`} aria-label="Back to the blog">
            <Icon name="book" />
            返回文章列表
          </Link>
          <h1>{title}</h1>
        </header>
        <div className="paper manuscript">
          <div className="byline">
            {authorDetails.map((author) => (
              <div key={author.name}>
                {author.avatar && <Image src={author.avatar} width={36} height={36} alt="" />}
                {author.name}
                {author.twitter && (
                  <Link href={author.twitter}>
                    {author.twitter
                      .replace('https://twitter.com/', '@')
                      .replace('https://x.com/', '@')}
                  </Link>
                )}
              </div>
            ))}
            <time dateTime={date} suppressHydrationWarning>
              {new Date(date).toLocaleDateString(siteMetadata.locale, postDateTemplate)}
            </time>
            <div className="flex flex-wrap">
              {tags?.map((tag) => (
                <Tag key={tag} text={tag} />
              ))}
            </div>
          </div>
          <div className="journal-prose prose dark:prose-invert max-w-none">{children}</div>
          <div className="mt-8 mb-6 flex flex-wrap justify-between gap-4 text-sm">
            <Link href={editUrl(filePath)}>View on GitHub ↗</Link>
            <Link href={`/${basePath}`}>← 返回文章列表</Link>
          </div>
          <footer className="post-nav">
            {prev?.path && (
              <Link href={`/${prev.path}`} rel="prev">
                <span>← 上一篇</span>
                {prev.title}
              </Link>
            )}
            {next?.path && (
              <Link href={`/${next.path}`} rel="next">
                <span>下一篇 →</span>
                {next.title}
              </Link>
            )}
          </footer>
          {siteMetadata.comments && (
            <div id="comment">
              <Comments slug={slug} />
            </div>
          )}
        </div>
      </article>
    </>
  )
}
