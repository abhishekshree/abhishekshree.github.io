'use client'

import { usePathname } from 'next/navigation'
import headerNavLinks from '@/data/headerNavLinks'
import Link from './Link'
import Footer from './Footer'
import ThemeSwitch from './ThemeSwitch'

export default function LayoutWrapper({ children }) {
  const pathname = usePathname()
  const isPhotography = pathname === '/art'
  return (
    <div
      className={`mx-auto flex min-h-screen flex-col px-5 sm:px-6 ${
        isPhotography ? 'photography-layout' : 'max-w-[896px] lg:has-[.post-layout]:max-w-[1008px]'
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only">
        Skip to content
      </a>
      <header className="masthead">
        <nav
          aria-label="Main"
          className="flex gap-3 min-[360px]:gap-5 sm:gap-7 text-sm font-medium"
        >
          {headerNavLinks.map(({ title, href }) => (
            <Link
              key={href}
              className={href === '/' ? 'mr-auto' : undefined}
              href={href}
              aria-current={
                pathname === href
                  ? 'page'
                  : pathname.startsWith(href + '/')
                    ? 'location'
                    : undefined
              }
            >
              {title}
            </Link>
          ))}
        </nav>
        <ThemeSwitch />
      </header>
      <main id="main" className="grow">
        {children}
      </main>
      <Footer />
    </div>
  )
}
