import siteMetadata from '@/data/siteMetadata'
import Link from '@/components/Link'

export const metadata = {
  title: `Contact - ${siteMetadata.author}`,
  description: 'Get in touch with me.',
}

export default function Contact() {
  return (
    <>
      <h1 className="page-title">Contact</h1>
      <p className="leading-7">
        Email me at{' '}
        <Link className="text-link" href={`mailto:${siteMetadata.email}`}>
          {siteMetadata.email}
        </Link>{' '}
        or{' '}
        <Link className="text-link" href="https://forms.gle/vh7DzwMwKxGXXKiB9">
          send a message
        </Link>
        .
      </p>
      <p className="muted mt-2 text-sm">
        My old IITK address, shreea20[at]iitk[dot]ac[dot]in, is inactive.
      </p>
      <ul className="mt-8 flex flex-wrap gap-5">
        {['GitHub', 'LinkedIn', 'X', 'Instagram', 'Facebook', 'Discord'].map((name) => (
          <li key={name}>
            <Link
              className="text-link"
              href={siteMetadata[name === 'X' ? 'twitter' : name.toLowerCase()]}
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
