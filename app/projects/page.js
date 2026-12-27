import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'
import projects from '@/data/projectsData'

export const metadata = {
  title: `Projects - ${siteMetadata.author}`,
  description: 'Software, experiments and open-source contributions by Abhishek Shree.',
}

export default function Projects() {
  const byYear = Object.groupBy(projects, (project) => project.year)
  return (
    <>
      <h1 className="page-title">Projects</h1>
      {Object.keys(byYear)
        .sort((a, b) => b - a)
        .map((year) => (
          <section key={year} className="ruled grid gap-3 py-6 sm:grid-cols-[5rem_1fr]">
            <h2 className="meta pt-1">{year}</h2>
            <ul className="space-y-5">
              {byYear[year].map((project) => (
                <li key={project.href}>
                  <h3 className="entry-title">
                    <Link className="text-link" href={project.href}>
                      {project.title}
                    </Link>
                  </h3>
                  <p className="muted mt-1">{project.description}</p>
                  {project.sourceHref && (
                    <Link className="text-link mt-1 inline-block text-sm" href={project.sourceHref}>
                      {project.sourceLabel} ↗
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
    </>
  )
}
