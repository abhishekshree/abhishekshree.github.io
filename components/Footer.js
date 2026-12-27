import Link from './Link'
import site from '@/data/siteMetadata'

export default function Footer() {
  return (
    <footer className="ruled muted mt-6 flex flex-wrap gap-x-5 gap-y-3 py-4 text-sm">
      <Link href={site.github}>GitHub</Link>
      <Link href={site.twitter}>X</Link>
      <Link href={site.linkedin}>LinkedIn</Link>
      <Link href={`mailto:${site.email}`}>Email</Link>
      <Link href="/contact">Contact</Link>
      <Link href="/tags">Tags</Link>
      <Link href="/index.xml">RSS</Link>
      <span className="sm:ml-auto">
        © {new Date().getFullYear()} {site.author}
      </span>
    </footer>
  )
}
