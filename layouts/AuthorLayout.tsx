import Chapter from '@/components/world/Chapter'
import { ReactNode } from 'react'
import type { Authors } from 'contentlayer/generated'
import SocialIcon from '@/components/social-icons'
import Image from '@/components/Image'

interface Props {
  children: ReactNode
  content: Omit<Authors, '_id' | '_raw' | 'body'>
}

export default function AuthorLayout({ children, content }: Props) {
  const { name, avatar, occupation, company, email, twitter, bluesky, linkedin, github } = content

  return (
    <>
      <Chapter name="About">关于我 · {name}</Chapter>
      <div className="paper biography">
        <div className="flex flex-col items-center text-center">
          {avatar && (
            <Image src={avatar} alt="avatar" width={192} height={192} className="author-image" />
          )}
          <h3 className="pt-4 pb-2 text-2xl leading-8 font-bold tracking-tight">{name}</h3>
          <div className="journal-muted">{occupation}</div>
          <div className="journal-muted">{company}</div>
          <div className="flex space-x-3 pt-6">
            <SocialIcon kind="mail" href={`mailto:${email}`} />
            <SocialIcon kind="github" href={github} />
            <SocialIcon kind="linkedin" href={linkedin} />
            <SocialIcon kind="x" href={twitter} />
            <SocialIcon kind="bluesky" href={bluesky} />
          </div>
        </div>
        <div className="journal-prose prose dark:prose-invert max-w-none">{children}</div>
      </div>
    </>
  )
}
