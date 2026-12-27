import Link from './Link'
import site from '@/data/siteMetadata'

export default function Footer() {
  return (
    <footer className="ruled muted mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 py-2 text-xs">
      <Link href="/contact">Contact</Link>
      <Link href="/tags">Tags</Link>
      <Link href="/index.xml">RSS</Link>
      <span className="ml-auto">
        © {new Date().getFullYear()} {site.author}
      </span>
    </footer>
  )
}
