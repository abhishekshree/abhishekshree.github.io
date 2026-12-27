import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'

export const metadata = {
  title: `Art/No-Art? - ${siteMetadata.author}`,
  description: 'The camera and lenses I use for photography.',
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
      <table className="w-full text-left text-[0.9375rem]">
        <caption className="pb-2 text-left font-serif text-2xl font-semibold tracking-tight">
          Gear
        </caption>
        <tbody>
          {gear.map(({ type, name, href }) => (
            <tr key={href} className="ruled align-baseline">
              <th scope="row" className="muted w-1/3 py-3 pr-4 text-sm font-normal sm:w-44">
                {type}
              </th>
              <td className="py-3">
                <Link className="dotted-link" href={href}>
                  {name}
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="ruled muted pt-5 font-serif text-lg italic">More coming soon…</p>
    </>
  )
}
