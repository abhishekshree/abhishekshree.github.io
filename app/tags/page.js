import { kebabCase } from '@/lib/utils'
import { getAllTags } from '@/lib/tags'
import Tag from '@/components/Tag'
import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'

export const metadata = {
  title: `Tags - ${siteMetadata.author}`,
  description: siteMetadata.description,
}

export default async function Tags() {
  const tags = await getAllTags('blog')
  const sortedTags = Object.keys(tags).sort((a, b) => tags[b] - tags[a])

  return (
    <>
      <h1 className="page-title">Tags</h1>
      <div className="flex flex-wrap">
        {Object.keys(tags).length === 0 && 'No tags found.'}
        {sortedTags.map((t) => {
          return (
            <div key={t} className="mt-2 mb-2 mr-5">
              <Tag text={t} />
              <Link
                href={`/tags/${kebabCase(t)}`}
                className="-ml-2 text-sm font-semibold text-gray-600 uppercase dark:text-gray-300"
              >
                {` (${tags[t]})`}
              </Link>
            </div>
          )
        })}
      </div>
    </>
  )
}
