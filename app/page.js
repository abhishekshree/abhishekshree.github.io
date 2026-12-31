import siteMetadata from '@/data/siteMetadata'
import { getAllFilesFrontMatter } from '@/lib/mdx'
import Link from '@/components/Link'

export const metadata = {
  title: 'Abhishek Shree',
  alternates: { canonical: '/' },
  description: siteMetadata.description,
}

const MAX_DISPLAY = 3

function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteMetadata.author,
    url: siteMetadata.siteUrl,
    description: siteMetadata.description,
    image: `${siteMetadata.siteUrl}${siteMetadata.image}`,
    sameAs: [
      siteMetadata.github,
      siteMetadata.twitter,
      siteMetadata.facebook,
      siteMetadata.linkedin,
      siteMetadata.instagram,
    ],
  }
}

export default async function About() {
  const posts = await getAllFilesFrontMatter('blog')
  const jsonLd = personJsonLd()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="profile">
        <div className="sr-only md:not-sr-only">
          <img
            src={siteMetadata.image}
            width="718"
            height="584"
            alt=""
            className="mb-4 size-52 rounded-lg object-cover"
          />
          <div>
            <h1 className="font-serif text-xl min-[360px]:text-2xl font-bold tracking-tight">
              {siteMetadata.author}
            </h1>
            <p className="muted mt-1 text-sm">
              quant at QRT <br />
              prev. undergrad at IITK
            </p>
          </div>
        </div>
        <div className="intro">
          <img
            src={siteMetadata.image}
            width="112"
            height="112"
            alt=""
            className="float-right mb-2 ml-3 size-28 rounded-lg object-cover md:hidden"
          />
          <h2 className="mb-3 font-serif text-[1.65rem] leading-8 font-semibold tracking-tight">
            Namaste!
          </h2>
          <p>
            I’m a quant at QRT. Before that, I was an undergrad at IIT Kanpur, where I studied a bit
            of econ and stats, made robots sink{' '}
            <Link className="dotted-link" href="https://www.youtube.com/watch?v=jmPLSV7gSB0">
              (on purpose)
            </Link>
            , and got into{' '}
            <Link className="dotted-link" href="/ugp">
              optimisation
            </Link>
            .
          </p>
          <p>
            Nowadays, I spend most of my time working with derivatives, particularly options,
            writing Rust, and trying to figure out why markets behave the way they do.
          </p>
          <p>
            I read at a concerningly fast pace. With LLMs doing most of the grunt work these days,
            I’ve had more time for philosophy. Send me your recommendations on{' '}
            <Link
              className="text-link"
              href="https://fable.co/fabler/abhishek-513617155963?referralID=bSgrFbULD7"
            >
              Fable
            </Link>
            .
          </p>
          <p>
            I also consume a lot of pop culture, love to travel and{' '}
            <Link className="dotted-link" href="/art">
              click pictures
            </Link>{' '}
            now and then.
          </p>
        </div>
      </section>
      <div className="home-columns">
        <section>
          <div className="section-head">
            <h2>Lately</h2>
            <Link href="/blog" className="text-link">
              All writing →
            </Link>
          </div>
          <ul>
            {posts.slice(0, MAX_DISPLAY).map(({ slug, title, date }) => (
              <li key={slug} className="ruled">
                <Link className="home-entry" href={`/blog/${slug}`}>
                  <span className="entry-title">{title}</span>
                  <time className="meta shrink-0" dateTime={date}>
                    {new Date(date).toLocaleDateString('en-GB', {
                      month: 'short',
                      year: 'numeric',
                      timeZone: 'UTC',
                    })}
                  </time>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <div className="section-head">
            <h2>Education</h2>
          </div>
          <div className="ruled space-y-3 pt-2 text-[0.9375rem]">
            <p>
              <Link className="entry-title text-link" href="https://iitk.ac.in">
                IIT Kanpur
              </Link>
              <span className="muted block text-sm mt-1">BS in Economic Sciences · 2024</span>
            </p>
            <p>
              <span className="entry-title">Loyola High School, Patna</span>
              <span className="muted block text-sm mt-1">AISSCE XII, 2020 · CBSE X, 2018</span>
            </p>
          </div>
        </section>
      </div>
    </>
  )
}
