// Newest first. Use the first public mention when a repository date is unavailable.
const projectsData = [
  {
    title: 'The Food Safety Record',
    label: 'Maharashtra FDA',
    description:
      'Track food safety inspections, licence suspensions and reopenings across Maharashtra, with links to the original reports.',
    href: 'https://fda.abhishekshree.xyz',
    sourceHref: 'https://github.com/abhishekshree/pwned-butter',
    sourceLabel: 'pwned-butter source',
    year: '2026',
  },
  {
    title: 'tokio-fsm',
    label: 'Rust state machines',
    description:
      'Write async state machines in Rust. A macro checks which states are reachable at compile time.',
    href: 'https://crates.io/crates/tokio-fsm',
    year: '2026',
  },
  {
    title: 'Microbench',
    label: 'Runtime costs',
    description:
      'Experiments in Python, C++ and Rust on the cost of reference counting, indirection and cache misses.',
    href: 'https://abhishekshree.github.io/microbench/',
    year: '2026',
  },
  {
    title: 'Ted',
    description: 'A Vim replacement written with a friend.',
    href: 'https://github.com/abhishekshree/ted',
    year: '2023',
  },
  {
    title: 'GrowSimplee Route Optimization',
    description:
      'An end-to-end product for a travelling-salesperson problem with real-world constraints.',
    href: 'https://github.com/abhishekshree/GrowSimplee',
    year: '2023',
  },
  {
    title: 'Fcache',
    description: 'A distributed cache in Go that uses a custom protocol.',
    href: 'https://github.com/abhishekshree/fcache',
    year: '2023',
  },
  {
    title: 'Feral',
    description:
      'A Giter8 template that generates a simple Scala Lambda for the Feral serverless project.',
    href: 'https://github.com/typelevel/feral.g8',
    year: '2023',
  },
  {
    title: 'Engn',
    description: 'A Rust trading and order-matching engine built while learning the language.',
    href: 'https://github.com/abhishekshree/engn',
    year: '2023',
  },
  {
    title: 'Immutable SegTrees',
    description: 'A Scala implementation of segment trees with immutable node states.',
    href: 'https://github.com/spo-iitk/immutable-segment-tree',
    year: '2023',
  },
  {
    title: 'Firewall Filtering and FHE',
    description:
      'Firewall packet filtering and a prototype of fully homomorphic encryption with the Paillier cryptosystem.',
    href: 'https://github.com/abhishekshree/cybersecurity-engage',
    year: '2022',
  },
  {
    title: 'Simulating MultiNode Communication',
    description: 'A C++ simulation of vectors sent by one or more senders to multiple receivers.',
    href: 'https://github.com/abhishekshree/SKA',
    year: '2022',
  },
  {
    title: 'PubSub',
    description:
      'An in-process publish-subscribe system for communication between Go goroutines over channels.',
    href: 'https://github.com/abhishekshree/pubsub',
    year: '2022',
  },
  {
    title: 'Container Zoo',
    description: 'A collection of useful containers.',
    href: 'https://github.com/abhishekshree/container-zoo',
    year: '2022',
  },
  {
    title: 'RAS-CDN',
    description:
      'An attempt to build a self-hosted content delivery system with a focus on latency and correctness.',
    href: 'https://github.com/spo-iitk/ras-cdn',
    year: '2022',
  },
  {
    title: 'Digital Alpha SaaS Analyzer',
    description:
      'A proposed web application to analyze SEC filings and extract SaaS metrics with a custom machine-learning model.',
    href: 'https://docs.google.com/presentation/d/1zgRrYwIt0juemg0FGrPXUjsLX2gD7f9wmv1iU7j4Gxo/edit?usp=sharing',
    year: '2022',
  },
  {
    title: 'Webserver in C++',
    description:
      'A simple C++ web server using WebSockets, built to learn how servers process client requests.',
    href: 'https://github.com/abhishekshree/webserver-cpp',
    year: '2021',
  },
  {
    title: 'Handpose detection using TensorFlow',
    description:
      'A MediaPipe hand-pose demo that detects thumbs-up and peace gestures, exploring convolutional neural networks and augmented reality.',
    href: 'https://abhishekshree.github.io/handpose-emote-detection/',
    year: '2021',
  },
  {
    title: 'IITK Coin',
    description:
      'A centralised pseudo-coin system for IIT Kanpur, built with Go and Fiber, with authentication, sessions, and concurrency controls.',
    href: 'https://github.com/abhishekshree/iitk-coin',
    year: '2021',
  },
  {
    title: 'Gnix',
    description: 'Go implementations of Unix shell commands such as ls and grep.',
    href: 'https://github.com/abhishekshree/gnix',
    year: '2021',
  },
  {
    title: 'Chat Application',
    description:
      'An Android chat app built with Java and Firebase authentication, storage, and database services.',
    href: 'https://github.com/abhishekshree/Android-Project',
    year: '2021',
  },
  {
    title: 'CTF',
    description:
      "A web-exploit CTF challenge built as an entry point to cookies, HTTP requests, and crawlers for ACA's full-stack web development project.",
    href: 'http://aca.pythonanywhere.com/',
    year: '2021',
  },
  {
    title: 'Sudoku Solver',
    description: 'A Sudoku solver that uses backtracking.',
    href: 'https://solve-sudoku-fast.herokuapp.com/',
    year: '2021',
  },
]

export default projectsData
