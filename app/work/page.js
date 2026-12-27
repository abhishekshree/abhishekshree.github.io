import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'

export const metadata = {
  title: `Work - ${siteMetadata.author}`,
  description: 'Work experience and professional background.',
}

const workExperience = [
  {
    company: 'Qube Research & Technologies',
    dates: 'Jun 2024 - Present',
    summary:
      'I build low-latency trading systems in Rust and work mostly with options. I interned here in 2023.',
    roles: [
      {
        role: 'Quantitative Technologist',
        dates: 'Jun 2024 - Present',
        description: [
          'Building proprietary low-latency algorithmic trading infrastructure, mostly in Rust.',
        ],
        tags: ['Rust', 'Python', 'Quantitative Systems', 'Low Latency'],
      },
      {
        role: 'Quantitative Technology Intern',
        dates: 'May 2023 - Jul 2023',
        description: ['Building latency sensitive software for the hedge fund.'],
        tags: ['C++', 'Low Latency', 'Systems Programming', 'Hedge Fund'],
      },
    ],
  },
  {
    company: 'WorldQuant',
    dates: 'Nov 2023 - May 2024',
    summary:
      'I researched trading signals in news and other alternative data, and automated the search for new ideas.',
    roles: [
      {
        role: 'Research Consultant',
        dates: 'Nov 2023 - May 2024',
        description: [
          'Built signals around some themes I found interesting, alt, news, etc.',
          'Some alphas reached to a pretty decent sharpe and made sense to me statistically, about why they worked at that time.',
          'Wrote an automation based on genetic algorithms and clustering ideas to speed up idea generation.',
        ],
        tags: ['Python', 'Genetic Algorithms', 'Clustering', 'Alpha Research', 'Data Analysis'],
      },
    ],
  },
  {
    company: 'paradime.io',
    dates: 'Aug 2022 - Mar 2023',
    summary: 'I built tools to monitor Kubernetes clusters and scan them for vulnerabilities.',
    roles: [
      {
        role: 'Graduate Product Engineer',
        dates: 'Aug 2022 - Mar 2023',
        description: [
          'Built Kubernetes Vulnerability Scanner for automated weekly vulnerability assessments using tools including Trivy, Kubeaudit, and Kube_bench, deployed to airflow. Developed a way to securely connect to the production clusters.',
          'Implemented a web-based Kubernetes user interface with multiple-level role access, attached a Tailscale sidecar for the interface to be accessible just via internal VPN using Terraform.',
          'Implemented alarms for failed Kubernetes nodes (failing status check) in ASG (auto-scaling groups) and per node.',
          'Built new monitoring infrastructure: installed cluster-level Prometheus instances, AWS-managed Grafana, and Prometheus (AMP) using Terraform.',
          'Built a pipeline to transfer data related to metrics from cluster-level Prometheus instances to AWS-managed Prometheus instance, utilized those to generate dashboards in Grafana using AMP as the primary data source using Terraform and Helm.',
          'Built custom dashboards to generate meaningful insights from the collected metrics.',
          'Worked on adding support for Hightouch integration in the Paradime Ecosystem.',
        ],
        tags: [
          'Kubernetes',
          'Terraform',
          'Prometheus',
          'Grafana',
          'AWS',
          'Airflow',
          'Helm',
          'Tailscale',
          'DevOps',
        ],
      },
    ],
  },
  {
    blogLink: '/blog/engineering-ras',
    company: 'Students\u2019 Placement Office, IIT Kanpur',
    dates: 'Mar 2022 - Apr 2023',
    summary: 'I led the web team and helped build IIT Kanpur’s recruitment platform.',
    roles: [
      {
        role: 'Web Head, Students\u2019 Placement Office',
        dates: 'Mar 2022 - Apr 2023',
        description: [
          'Leading a team of 5 Web Executives.',
          'Maintaining the organization\u2019s servers and VM, designed new infrastructure including the website, CDN, and portals.',
          'Solved critical networking challenges while various deployments within IITK and SPO internal networks.',
        ],
        tags: ['Linux', 'Nginx', 'System Administration', 'Network Engineering'],
      },
      {
        role: 'Product Engineer',
        dates: 'Mar 2022 - Jun 2022',
        description: [
          'Created Recruitment Automation System for use in IITK by about 500 companies and 1700 students in the coming recruitment phase this year.',
          'Enhanced security and achieved an improvement in response time by approximately 60%.',
          'Spearheaded a team of 2 Lead and 6 Junior developers.',
          'Designed and built a microservice based backend with more than 150 endpoints in Go including context models, an async mailing system, a Content Delivery System.',
          'Built a responsive frontend in Next.js, with features including type-based API calls, notifications, data filtering, a persistent store, Lazy Loading, page-level auth and RTE.',
        ],
        tags: ['Go', 'Next.js', 'Nginx', 'Docker', 'Microservices', 'CI/CD', 'SQL'],
      },
    ],
  },
  {
    company: 'AUV, IITK',
    dates: 'Apr 2021 - Apr 2023',
    summary: 'I led a team of over 50 students building an autonomous underwater vehicle.',
    roles: [
      {
        role: 'Team Head, AUV-IITK',
        dates: 'May 2022 - Apr 2023',
        description: [
          'Leading a team of 50+ undergraduates to participate in international marine robotics competitions like RoboSub 2023.',
          'Responsible for improving the software stack and design of our 3rd generation AUV-Tarang.',
        ],
        tags: ['Robotics', 'C++', 'ROS', 'Systems Engineering', 'Leadership'],
      },
      {
        role: 'Team Member, AUV-IITK',
        dates: 'Apr 2021 - Apr 2023',
        description: [
          'Improved the team website, which ranked 3rd amongst 52 participating teams in Robosub, 2021, the largest competition for student-built AUVs in the world.',
          'Utilized Extended Kalman Filters based SLAM algorithm to enhance pose estimation and navigation.',
          'Implemented and researched the efficiency of graph-based, probabilistic, and deep learning-based SLAM algorithms like FastSLAM and RatSLAM in underwater conditions.',
        ],
        tags: ['SLAM', 'Kalman Filters', 'Python', 'Computer Vision', 'Robotics'],
      },
    ],
  },
  {
    company: 'Programming Club, IITK',
    dates: 'Sep 2021 - Apr 2022',
    summary:
      'I wrote Linux Demystified, a series on the low-level components of a Linux distribution.',
    roles: [
      {
        role: 'Secretary, Programming Club',
        dates: 'Sep 2021 - Apr 2022',
        description: [
          'Among the 25 selected secretaries responsible for various activities of the club.',
          'Wrote a multi-part blog series aimed as an explainer about the various low-level components of a Linux Distribution (Linux Demystified).',
        ],
        tags: ['Linux', 'Bash', 'Community', 'Technical Writing'],
      },
    ],
  },
]

export default function Work() {
  return (
    <>
      <h1 className="page-title">Work</h1>

      {workExperience.map((firm) => (
        <div key={firm.company} className="ruled py-4">
          <details className="group">
            <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <div className="grid grid-cols-[4rem_1fr] items-baseline gap-x-3 gap-y-1 sm:grid-cols-[5rem_1fr_auto]">
                <span className="text-link flex items-center gap-1 text-sm">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 12 12"
                    className="size-3 group-open:rotate-90"
                  >
                    <path d="M4 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  </svg>
                  Details
                </span>
                <h2 className="entry-title">{firm.company}</h2>
                <span className="meta col-start-2 sm:col-start-3">{firm.dates}</span>
                <p className="muted col-start-2 col-end-[-1]">{firm.summary}</p>
              </div>
            </summary>

            <div className="mt-5 space-y-6 sm:pl-[5.75rem]">
              {firm.roles.map((role) => (
                <section
                  key={`${role.role}-${role.dates}`}
                  className="border-l border-gray-200 pl-4 dark:border-neutral-700"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="entry-title">{role.role}</h3>
                    <span className="meta">{role.dates}</span>
                  </div>
                  <ul className="muted mt-3 list-disc space-y-1 pl-5 leading-relaxed">
                    {role.description.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <p className="meta mt-3 leading-relaxed">{role.tags.join(' · ')}</p>
                </section>
              ))}
            </div>
          </details>
          {firm.blogLink && (
            <p className="mt-2 ml-[4.75rem] sm:ml-[5.75rem]">
              <Link href={firm.blogLink} className="text-link">
                How we built the recruitment platform →
              </Link>
            </p>
          )}
        </div>
      ))}
    </>
  )
}
