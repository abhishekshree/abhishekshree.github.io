import Link from '@/components/Link'
import PhotographyGallery from '@/components/PhotographyGallery'
import photos from '@/data/photography.json'
import siteMetadata from '@/data/siteMetadata'

export const metadata = {
  title: `Art/No-Art? - ${siteMetadata.author}`,
  description: 'Photographs and the camera and lenses I use.',
  alternates: { canonical: '/photography' },
}

const gear = [
  {
    type: 'Camera',
    name: 'Fujifilm X-T30 III',
    href: 'https://www.fujifilm-x.com/en-us/products/cameras/x-t30-iii/',
  },
  {
    type: 'Standard zoom',
    name: 'Sigma 18–50mm F2.8 DC DN',
    href: 'https://www.sigma-global.com/en/lenses/c021_18_50_28/',
  },
  {
    type: 'Telephoto zoom',
    name: 'Fujinon XF 70–300mm F4–5.6 R LM OIS WR',
    href: 'https://www.fujifilm-x.com/en-us/products/lenses/xf70-300mmf4-56-r-lm-ois-wr/',
  },
]

export default function Photography() {
  return (
    <>
      <h1 className="page-title">Art/No-Art?</h1>
      <ul aria-label="Gear" className="photography-gear muted">
        {gear.map(({ type, name, href }) => (
          <li key={href}>
            <Link className="dotted-link" href={href}>
              <span className="sr-only">{type} </span>
              {name}
            </Link>
          </li>
        ))}
      </ul>
      <PhotographyGallery photos={photos} />
    </>
  )
}
