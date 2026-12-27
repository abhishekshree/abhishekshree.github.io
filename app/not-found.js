import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'

export const metadata = {
  title: `404 - ${siteMetadata.author}`,
  description: 'Page not found',
}

export default function NotFound() {
  return (
    <div className="flex flex-col items-start justify-start md:justify-center md:items-center md:flex-row md:space-x-6 md:mt-24">
      <div className="pt-6 pb-8 space-x-2 md:space-y-5">
        <h1 className="font-serif text-5xl font-semibold leading-tight tracking-tight md:border-r md:px-6">
          404
        </h1>
      </div>
      <div className="max-w-md">
        <p className="mb-4 font-serif text-2xl font-semibold">
          Sorry I haven't made this page, yet.
        </p>
        <p className="mb-8">But dont worry, you can find plenty of other things on my homepage.</p>
        <Link href="/">
          <button className="inline px-4 py-2 text-sm font-medium leading-5 text-white transition-colors duration-150 bg-blue-600 border border-transparent rounded-lg shadow focus:outline-none focus:shadow-outline-blue hover:bg-blue-700 dark:hover:bg-blue-500">
            Back to homepage
          </button>
        </Link>
      </div>
    </div>
  )
}
