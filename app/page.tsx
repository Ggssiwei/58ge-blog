import Main from './Main'
import siteMetadata from '@/data/siteMetadata'

export default function Page() {
  return <Main title={siteMetadata.title} />
}
