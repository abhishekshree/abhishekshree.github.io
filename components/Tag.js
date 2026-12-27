import Link from 'next/link'
import { kebabCase } from '@/lib/utils'

const Tag = ({ text }) => {
  return (
    <Link href={`/tags/${kebabCase(text)}`} className="text-link mr-3 text-sm">
      {text.split(' ').join('-')}
    </Link>
  )
}

export default Tag
