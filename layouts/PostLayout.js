import Link from '@/components/Link'
import PageTitle from '@/components/PageTitle'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'
import ScrollToTop from '@/components/ScrollToTop'
import PageCounter from '@/components/PageCounter'
import UpvoteCounter from '@/components/UpvoteCounter'
import WalineComments from '@/components/WalineComments'

const postDateTemplate = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }

export default function PostLayout({ children, frontMatter, next, prev }) {
  const { slug, date, title, tags } = frontMatter

  return (
    <>
      <ScrollToTop />
      <article className="post-layout lg:grid lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-x-12">
        <header className="text-center">
          <div className="meta mb-2">
            <time dateTime={date}>
              {new Date(date).toLocaleDateString(siteMetadata.locale, postDateTemplate)}
            </time>
            <span className="mx-2">|</span>
            <PageCounter path={`/blog/${slug}`} className="inline text-xs" />
            <span className="mx-2">|</span>
            <UpvoteCounter path={`/blog/${slug}`} />
          </div>
          <PageTitle>{title}</PageTitle>
        </header>
        <div className="lg:col-start-1 min-w-0 ruled prose prose-lg max-w-none py-5 dark:prose-invert">
          {children}
        </div>
        <nav
          aria-label="Article navigation"
          className="ruled space-y-5 py-5 text-sm lg:sticky lg:top-6 lg:col-start-2 lg:row-start-2 lg:self-start"
        >
          {tags?.length > 0 && (
            <div>
              <h2 className="muted mb-1">Tags</h2>
              <div className="flex flex-wrap">
                {tags.map((tag) => (
                  <Tag key={tag} text={tag} />
                ))}
              </div>
            </div>
          )}
          {[
            [prev, 'Previous Article'],
            [next, 'Next Article'],
          ].map(
            ([post, label]) =>
              post && (
                <div key={label}>
                  <h2 className="muted mb-1">{label}</h2>
                  <Link className="text-link" href={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </div>
              )
          )}
          <Link href="/blog" className="text-link block">
            &larr; Back to the blog
          </Link>
        </nav>
        <div className="ruled py-6 lg:col-start-1">
          <WalineComments path={`/blog/${slug}`} />
        </div>
      </article>
    </>
  )
}
