import projectsData from '@/data/projectsData'
import Card from '@/components/Card'
import Chapter from '@/components/world/Chapter'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'Projects' })

export default function Projects() {
  return (
    <>
      <Chapter name="Projects">项目工坊 · {projectsData.length} 个项目</Chapter>
      <div className="grid gap-6 md:grid-cols-2">
        {projectsData.map((project) => (
          <Card key={project.title} {...project} />
        ))}
      </div>
    </>
  )
}
