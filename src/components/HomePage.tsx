import { useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react'

function openChatbot() {
  const host = document.getElementById('portfolio-chatbot-widget')
  const launcher = host?.shadowRoot?.querySelector<HTMLElement>('.pcw-launcher')
  launcher?.click()
}

const heroHeading = "Hi, I'm Jason"

type ProjectCard = {
  title: string
  eyebrow: string
  href?: string
  hrefLabel?: string
  demoAction?: () => void
  /** Optional screenshot or frame from the project, served from /public. 16:10 works best. */
  image?: { src: string; alt: string }
  description: string
  highlights: string[]
  tech: string[]
}

// Lead with the projects featured on the November 2026 résumé, followed by earlier work.
const projectCards: ProjectCard[] = [
  {
    title: 'Weave',
    eyebrow: 'Sep 2026 to present',
    description:
      'An AI video production pipeline that generates short clips, maintains continuity across scenes, and assembles video and audio into longer sequences.',
    highlights: [
      'Built a preview and finishing workflow that reuses generated latents and conditioning to refine approved takes, with 2× latent upscaling and output up to 1536 × 1024 at 30 FPS.',
      'Added prompt cards accessible to agents, revision history, and automated previews. Used caching, disk-backed processing, and memory limits to support longer runs on local hardware.',
    ],
    tech: ['Python', 'JavaScript', 'ComfyUI', 'MiniMax H3', 'PyTorch', 'REST APIs'],
  },
  {
    title: 'Prairie Amber Cattery',
    eyebrow: 'Mar 2026 to present',
    href: 'https://prairieambercattery.com',
    hrefLabel: 'prairieambercattery.com',
    image: {
      src: '/projects/prairie-amber-cattery.webp',
      alt: 'Home page of prairieambercattery.com with an Abyssinian cat beside the headline',
    },
    description:
      'A live business site that helps prospective customers find contact information and submit kitten applications.',
    highlights: [
      'Built and deployed the site on Cloudflare using a low-cost serverless setup.',
      'Implemented role-based administration, session authentication, rate limiting, and audit logging for applications and site content.',
    ],
    tech: ['TypeScript', 'React', 'TanStack Start', 'Cloudflare Workers', 'D1', 'R2'],
  },
  {
    title: '2D Action RPG',
    eyebrow: 'Nov 2026 to present',
    description:
      'A playable Godot prototype with five character classes, crafting, quests, and a vendor economy. Used written specs and code review to guide AI-assisted development.',
    highlights: [
      'Separated deterministic game rules from presentation and used automated tests and byte-identical replays to catch regressions. Documented a server-authoritative design for future multiplayer.',
      'Profiled and fixed object leaks, exported Windows, Linux, and web builds, and maintained save compatibility through 12 chained migrations.',
    ],
    tech: ['Godot 4', 'GDScript', 'WebAssembly'],
  },
  {
    title: 'SignalAttention',
    eyebrow: 'May 2026 to Sep 2026',
    href: 'https://github.com/isthisjason/signal-attention',
    hrefLabel: 'github.com/isthisjason/signal-attention',
    description:
      'A three-service ML research workbench for comparing attention-based market regime analysis with rule-based baselines.',
    highlights: [
      'Built persistent backtests and paper-trading simulations so experiments could be reviewed and replayed.',
      'Added 150+ automated tests and an end-to-end smoke test covering 20+ workflow steps.',
    ],
    tech: ['Java', 'Spring Boot', 'Python', 'FastAPI', 'PyTorch', 'React', 'PostgreSQL', 'Docker'],
  },
  {
    title: 'Portfolio LLM Assistant',
    eyebrow: 'Apr 2026',
    href: 'https://github.com/isthisjason/portfolio-chatbot',
    hrefLabel: 'github.com/isthisjason/portfolio-chatbot',
    demoAction: openChatbot,
    description:
      'A standalone portfolio chatbot and embeddable widget that answers recruiter questions using structured portfolio context.',
    highlights: [
      'Built 14 Worker modules, 8 structured portfolio context modules, and a Shadow DOM widget embeddable independently from the main portfolio site.',
      'Designed chat, events, and health endpoints with CORS allowlists, request validation, Turnstile support, rate limits, duplicate-message checks, provider fallbacks, and structured logging.',
    ],
    tech: ['Python', 'TypeScript', 'Anthropic Claude API', 'OpenAI API', 'Node.js', 'Cloudflare Workers', 'REST APIs', 'CI/CD'],
  },
  {
    title: 'CashFlowGo',
    eyebrow: 'Sep 2024 to Dec 2024',
    href: 'https://github.com/isthisjason/cashflowgo',
    hrefLabel: 'github.com/isthisjason/cashflowgo',
    description:
      'A full-stack personal finance app for authentication, dashboard summaries, transaction tracking, budgeting, subscriptions, and reports.',
    highlights: [
      'Implemented 3 Django apps, 19 URL patterns, and 34 database migrations for authenticated finance workflows.',
      'Designed profile-aware relational models with uniqueness constraints, transaction-hash deduplication, reminders, and CSV reports.',
    ],
    tech: ['React', 'TypeScript', 'Python', 'Django', 'PostgreSQL', 'AWS ECS/Fargate', 'S3', 'CloudFront', 'RDS', 'Docker', 'REST APIs'],
  },
]

const workExperience = [
  {
    title: 'Video Editor',
    dates: 'Sep 2018 to Dec 2021',
    company: 'Case Media',
    location: 'Calgary, AB',
    bullets: [
      'Edited client videos and made creative decisions about visual style and sound design.',
      'Coordinated multiple projects with clients and delivered edits under tight deadlines.',
    ],
  },
  {
    title: 'Associate',
    dates: 'May 2017 to Mar 2020',
    company: 'Walmart Inc.',
    location: 'Calgary, AB',
    bullets: [
      'Helped customers on the sales floor, stocked shelves, and checked inventory counts.',
      'Trained and mentored new associates during high-volume periods.',
    ],
  },
]

const skillGroups = [
  { label: 'Languages', items: ['Python', 'Java', 'TypeScript', 'JavaScript', 'GDScript'] },
  { label: 'Frameworks and data', items: ['React', 'TanStack Start', 'Spring Boot', 'FastAPI', 'Django', 'PostgreSQL', 'Godot 4'] },
  { label: 'Cloud and tools', items: ['Cloudflare Workers', 'Cloudflare D1', 'Cloudflare R2', 'AWS', 'Docker', 'Git', 'CI/CD'] },
  { label: 'AI video and ML', items: ['ComfyUI', 'PyTorch'] },
]

const navLinks = [
  ['About', 'about'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Skills', 'skills'],
  ['Contact', 'contact'],
] as const

// The try/catch card is the site's voice. Comment lines render muted.
const heroCode = `try {
  dreamJob.apply();
  dreamJob.get();
} catch (OverqualifiedException e) {
  // add more side projects
} catch (UnderqualifiedException e) {
  // also add more side projects
} finally {
  keepBuilding();
}`

const ICON = 'h-4 w-4 shrink-0'
const SECTION = 'border-t border-line py-20 md:py-24'
const CONTAINER = 'mx-auto max-w-6xl px-6 md:px-8'
const SECTION_LABEL = 'mb-8 text-sm font-medium text-ink-2'
const CARD = 'rounded-2xl border border-line bg-surface p-6'
const BULLET = 'mt-[11px] h-px w-2 shrink-0 bg-ink-3'
const META = 'font-mono text-xs text-ink-3 tabular-nums'
const BUTTON_BASE =
  'inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-[15px] font-medium no-underline transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.98]'
const BUTTON_PRIMARY = `${BUTTON_BASE} bg-accent text-on-accent hover:bg-accent-hover`
const BUTTON_SECONDARY = `${BUTTON_BASE} border border-line-strong bg-raised text-ink hover:border-ink-3`

export function HomePage() {
  const [activeSection, setActiveSection] = useState('top')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const ids = navLinks.map(([, id]) => id)
    let frame = 0
    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.4
      let current = 'top'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      setActiveSection(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <>
      {/* ── NAV ─────────────────────────────────────────────── */}
      <nav className="fixed top-0 z-50 w-full border-b border-line bg-page/90 backdrop-blur-md">
        <div className={`${CONTAINER} relative flex h-16 items-center`}>
          <a href="#top" className="text-base font-medium text-ink no-underline">
            Jason Peng
          </a>
          <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
            {navLinks.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={activeSection === id ? 'location' : undefined}
                className={`text-sm no-underline transition-colors duration-150 ease-out hover:text-ink ${
                  activeSection === id ? 'text-ink' : 'text-ink-2'
                }`}
              >
                {label}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line-strong bg-raised text-ink md:hidden"
          >
            {menuOpen ? <X className={ICON} strokeWidth={1.5} aria-hidden="true" /> : <Menu className={ICON} strokeWidth={1.5} aria-hidden="true" />}
          </button>
        </div>

        {/* ── MOBILE MENU ─────────────────────────────────────── */}
        {menuOpen && (
          <div className="border-t border-line bg-page md:hidden">
            <div className="mx-auto max-w-6xl px-6 py-2">
              {navLinks.map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex h-12 items-center text-[15px] text-ink-2 no-underline transition-colors duration-150 ease-out hover:text-ink"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      <main id="top" className="pt-16">
        {/* ── HERO ────────────────────────────────────────────── */}
        <section className={`${CONTAINER} flex min-h-[calc(100svh-4rem)] items-center py-16 md:py-20`}>
          <div className="grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_400px]">
            <div className="enter">
              <h1 className="text-[40px] leading-[1.04] font-medium tracking-[-0.02em] text-ink sm:text-[56px] lg:text-[72px] lg:tracking-[-0.03em]">
                {heroHeading}
              </h1>
              <p className="mt-6 max-w-[36rem] text-lg leading-[1.6] text-ink-2 sm:text-xl">
                Full-stack developer and University of Saskatchewan Computer Science graduate. I build AI video tools, ML research software and production web apps.
              </p>

              <pre className="mt-8 max-w-md overflow-x-auto rounded-xl border border-line bg-surface px-5 py-4 font-mono text-[13px] leading-6 text-ink-2">
                <code>
                  {heroCode.split('\n').map((line, i) => (
                    <span key={i} className={`block ${line.trim().startsWith('//') ? 'text-ink-3' : ''}`}>
                      {line}
                    </span>
                  ))}
                </code>
              </pre>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#projects" className={BUTTON_PRIMARY}>
                  View projects
                  <ArrowRight className={ICON} strokeWidth={1.5} aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/isthisjason"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={BUTTON_SECONDARY}
                >
                  GitHub
                  <ArrowUpRight className={`${ICON} text-ink-3`} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="enter enter-delay mx-auto w-full max-w-[400px] lg:mx-0">
              <img
                src="/photos/IMG_49582.png"
                alt="Jason Peng standing outdoors with arms crossed"
                width={1700}
                height={2100}
                className="block aspect-[4/5] w-full rounded-2xl border border-line object-cover object-center"
                loading="eager"
              />
            </div>
          </div>
        </section>

        {/* ── EDUCATION ───────────────────────────────────────── */}
        <section id="about" className={SECTION}>
          <div className={CONTAINER}>
            <p className={SECTION_LABEL}>Education</p>
            <div className="grid gap-6 md:grid-cols-12">
              <h2 className="text-[28px] leading-[1.15] font-medium tracking-[-0.01em] text-ink md:col-span-5 md:text-[36px]">
                University of Saskatchewan
              </h2>
              <div className="space-y-2 md:col-span-7 md:pt-2">
                <p className="text-lg text-ink">Bachelor of Science in Computer Science</p>
                <p className="text-sm text-ink-2">
                  <span className="tabular-nums">GPA 3.54</span>
                  <span aria-hidden="true" className="mx-2 text-ink-3">·</span>
                  Graduated with Great Distinction
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── PROJECTS ────────────────────────────────────────── */}
        <section id="projects" className={SECTION}>
          <div className={CONTAINER}>
            <p className={SECTION_LABEL}>Projects</p>
            <div className="grid gap-4 md:grid-cols-2">
              {projectCards.map((project, index) => (
                <ProjectArticle key={project.title} project={project} featured={index < FEATURED_COUNT} />
              ))}
            </div>
          </div>
        </section>

        {/* ── EXPERIENCE ──────────────────────────────────────── */}
        <section id="experience" className={SECTION}>
          <div className={CONTAINER}>
            <p className={SECTION_LABEL}>Experience</p>
            <div className="grid gap-4 md:grid-cols-2">
              {workExperience.map((role) => (
                <article key={role.title} className={`${CARD} flex flex-col gap-4`}>
                  <div className="space-y-1">
                    <p className={META}>{role.dates}</p>
                    <h3 className="text-xl font-medium text-ink">{role.title}</h3>
                    <p className="text-sm text-ink-2">
                      {role.company}
                      <span aria-hidden="true" className="mx-2 text-ink-3">·</span>
                      {role.location}
                    </p>
                  </div>
                  <ul className="space-y-2">
                    {role.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 text-sm leading-[22px] text-ink-2">
                        <span className={BULLET} aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── TECHNICAL SKILLS ────────────────────────────────── */}
        <section id="skills" className={SECTION}>
          <div className={CONTAINER}>
            <p className={SECTION_LABEL}>Technical skills</p>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {skillGroups.map(({ label, items }) => (
                <div key={label}>
                  <h3 className="mb-3 text-[15px] font-medium text-ink">{label}</h3>
                  <ul className="text-sm leading-6 text-ink-2">
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONTACT ─────────────────────────────────────────── */}
        <section id="contact" className={`${SECTION} pb-32 md:pb-40`}>
          <div className={CONTAINER}>
            <p className={SECTION_LABEL}>Contact</p>
            <h2 className="text-[40px] leading-[1.04] font-medium tracking-[-0.02em] text-ink md:text-[56px] md:tracking-[-0.03em]">
              Let&apos;s connect
            </h2>
            <ul className="mt-8 flex flex-col gap-4 text-lg sm:flex-row sm:flex-wrap sm:gap-x-8">
              <li>
                <a href="mailto:shuangzp@gmail.com" className="text-link break-all text-ink sm:break-normal">
                  shuangzp@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/in/isthisjason"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link inline-flex items-center gap-1 text-ink"
                >
                  linkedin.com/in/isthisjason
                  <ArrowUpRight className={`${ICON} text-ink-3`} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/isthisjason"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link inline-flex items-center gap-1 text-ink"
                >
                  github.com/isthisjason
                  <ArrowUpRight className={`${ICON} text-ink-3`} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>
    </>
  )
}

// The first projects get a full-width row; the rest share a two-column grid.
const FEATURED_COUNT = 2

function ProjectArticle({ project, featured }: { project: ProjectCard; featured: boolean }) {
  const header = (
    <div className="flex items-start justify-between gap-4">
      <div className="space-y-1">
        <p className={META}>{project.eyebrow}</p>
        <h3 className="text-xl font-medium text-ink">{project.title}</h3>
      </div>
      {project.demoAction ? (
        <button
          type="button"
          onClick={project.demoAction}
          className="inline-flex h-9 shrink-0 cursor-pointer items-center rounded-lg border border-line-strong bg-raised px-3 text-sm font-medium text-ink transition-[border-color,transform] duration-150 ease-out hover:border-ink-3 active:scale-[0.98]"
        >
          Try the demo
        </button>
      ) : null}
    </div>
  )

  const link = project.href ? (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-link inline-flex items-center gap-1 self-start text-sm text-ink-2"
    >
      {project.hrefLabel ?? project.href}
      <ArrowUpRight className={`${ICON} text-ink-3`} strokeWidth={1.5} aria-hidden="true" />
    </a>
  ) : null

  const description = <p className="text-[15px] leading-[1.6] text-ink">{project.description}</p>

  const highlights = (
    <ul className="space-y-2">
      {project.highlights.map((highlight) => (
        <li key={highlight} className="flex gap-3 text-sm leading-[22px] text-ink-2">
          <span className={BULLET} aria-hidden="true" />
          <span>{highlight}</span>
        </li>
      ))}
    </ul>
  )

  const stack = (
    <ul aria-label="Built with" className={`stack-list mt-auto flex flex-wrap gap-x-2 gap-y-1 border-t border-line pt-4 ${META}`}>
      {project.tech.map((tech) => (
        <li key={tech}>{tech}</li>
      ))}
    </ul>
  )

  const image = project.image ? (
    <img
      src={project.image.src}
      alt={project.image.alt}
      width={1200}
      height={750}
      loading="lazy"
      className="block aspect-[16/10] w-full rounded-lg border border-line object-cover object-top"
    />
  ) : null

  const cardClass = `${CARD} transition-colors duration-150 ease-out hover:border-line-strong`

  if (!featured) {
    return (
      <article className={`${cardClass} flex h-full flex-col gap-4`}>
        {image}
        {header}
        {link}
        {description}
        {highlights}
        {stack}
      </article>
    )
  }

  // Featured: the image (or the summary, when there is no image yet) takes the left half.
  return (
    <article className={`${cardClass} grid gap-6 md:col-span-2 md:grid-cols-2 md:gap-8`}>
      {image ? (
        <>
          {image}
          <div className="flex flex-col gap-4">
            {header}
            {link}
            {description}
            {highlights}
            {stack}
          </div>
        </>
      ) : (
        <>
          <div className="flex flex-col gap-4">
            {header}
            {link}
            {description}
          </div>
          <div className="flex flex-col gap-4 md:pt-1">
            {highlights}
            {stack}
          </div>
        </>
      )}
    </article>
  )
}

export { heroHeading, projectCards, skillGroups }
