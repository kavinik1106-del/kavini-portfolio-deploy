import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  BrainCircuit,
  Briefcase,
  Check,
  Code2,
  Database,
  Download,
  FolderGit2,
  GitFork,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Palette,
  ShoppingCart,
  Sparkles,
  Trophy,
  X,
  Waves,
  Hospital,
} from 'lucide-react'
import './App.css'

const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Resume', id: 'resume' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Education', id: 'education' },
  { label: 'Experience', id: 'experience' },
  
]

const skillIconMap = {
  Java: Code2,
  JavaScript: Code2,
  'React.js': Sparkles,
  HTML5: Code2,
  CSS3: Palette,
  'Tailwind CSS': Sparkles,
  SQL: Database,
  DBMS: Database,
  Git: FolderGit2,
  GitHub: GitFork,
  Vercel: Code2,
  Render: Sparkles,
  OOPS: BookOpenText,
}

const interestIconMap = {
  'Java Programming & Core Java': Code2,
  'Object-Oriented Programming (OOP)': BookOpenText,
  'Data Structures & Algorithms': GitFork,
  'Problem Solving & Logical Thinking': BrainCircuit,
  'Full-Stack Web Development': Database,
  'Front-End & Back-End Development': Briefcase,
  'Database Management & SQL': Database,
  'Software Engineering': FolderGit2,
  'Artificial Intelligence & Machine Learning': BrainCircuit,
}

const projectIconMap = {
  'E-Commerce Website': ShoppingCart,
  'AquaAlert – AI-Based Dam Safety System': Waves,
  'Hospital Management System': Hospital,
  'Motobond Industries – Inventory Management System': Database,
}

function SectionHeader({ eyebrow, title, description }) {
  return (
    <div className="section-shell">
      <span className="section-kicker">{eyebrow}</span>
      <h2 className="section-title">{title}</h2>
      {description ? <p className="max-w-2xl text-base text-slate-300 md:text-lg">{description}</p> : null}
    </div>
  )
}

function ProjectCard({ project, githubRepo, githubRepoLoading, githubRepoError }) {
  const [descriptionExpanded, setDescriptionExpanded] = useState(false)
  const ProjectIcon = projectIconMap[project.title] || Code2
  const hasRepository = typeof project.github === 'string'
    && /^https:\/\/github\.com\/[^/]+\/[^/]+\/?$/.test(project.github)
  const descriptionLimit = 200
  const descriptionPreview = project.description
    .slice(0, descriptionLimit)
    .replace(/\s+\S*$/, '')
  const descriptionId = `project-description-${project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

  return (
    <article className="glass-panel group flex h-full flex-col rounded-3xl border border-white/10 p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:shadow-xl hover:shadow-violet-950/20">
      <div className="mb-4 flex items-start justify-between gap-3">
        <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1.5 text-xs font-bold leading-4 text-cyan-200">
          <Briefcase size={14} className="shrink-0" aria-hidden="true" />
          {project.type}
        </span>
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-200 transition duration-300 group-hover:bg-violet-500/20 group-hover:text-cyan-200">
          <ProjectIcon size={21} aria-hidden="true" />
        </span>
      </div>

      <h3 className="text-xl font-bold leading-tight text-white sm:text-2xl">{project.title}</h3>

      <div className="mt-4">
        <p id={descriptionId} className="whitespace-pre-line text-sm leading-7 text-slate-300">
          {descriptionExpanded || project.description.length <= descriptionLimit
            ? project.description
            : `${descriptionPreview}…`}
        </p>
        {project.description.length > descriptionLimit ? (
          <button
            type="button"
            aria-expanded={descriptionExpanded}
            aria-controls={descriptionId}
            onClick={() => setDescriptionExpanded((expanded) => !expanded)}
            className="mt-2 text-sm font-semibold text-cyan-200 transition hover:text-white"
          >
            Read {descriptionExpanded ? 'Less' : 'More'}
          </button>
        ) : null}
      </div>

      {project.features?.length ? (
        <div className="mt-6">
          <h4 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-slate-200">
            <Sparkles size={15} className="text-cyan-300" aria-hidden="true" />
            Key Features
          </h4>
          <ul className="grid gap-3 sm:grid-cols-2">
            {project.features.map((feature) => (
              <li key={feature.title} className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-slate-950/25 p-3">
                <Check size={16} className="mt-0.5 shrink-0 text-cyan-300" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold leading-5 text-slate-100">{feature.title}</p>
                  <p className="mt-0.5 text-xs leading-5 text-slate-400">{feature.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-6">
        <h4 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-slate-200">
          <Code2 size={15} className="text-violet-200" aria-hidden="true" />
          Technologies
        </h4>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((technology) => (
            <span key={technology} className="rounded-full border border-violet-400/20 bg-violet-500/8 px-3 py-1.5 text-xs font-medium text-violet-100">
              {technology}
            </span>
          ))}
        </div>
      </div>

      {hasRepository ? (
        <>
          <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/35 p-4" aria-live="polite">
            <h4 className="text-sm font-semibold text-white">GitHub Repository</h4>
            {githubRepoLoading ? (
              <p className="mt-2 text-sm text-slate-400">Loading repository details...</p>
            ) : githubRepoError ? (
              <p className="mt-2 text-sm text-slate-400">Repository details are temporarily unavailable.</p>
            ) : githubRepo ? (
              <div className="mt-2 space-y-2 text-sm text-slate-300">
                <p className="font-medium text-cyan-100">{githubRepo.name}</p>
                <p>{githubRepo.description || 'No repository description provided.'}</p>
                <p><span className="text-slate-400">Languages:</span> {githubRepo.languages.join(', ') || 'Not specified'}</p>
                <p><span className="text-slate-400">Stars:</span> {githubRepo.stars}</p>
                <p><span className="text-slate-400">Last updated:</span> {new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(new Date(githubRepo.updatedAt))}</p>
              </div>
            ) : null}
          </div>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:border-cyan-200/60 hover:bg-cyan-400/15 sm:w-auto"
          >
            <GitFork size={17} aria-hidden="true" />
            View Source Code
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </>
      ) : null}
    </article>
  )
}

function App() {
  const [portfolio, setPortfolio] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [githubRepo, setGithubRepo] = useState(null)
  const [githubRepoLoading, setGithubRepoLoading] = useState(true)
  const [githubRepoError, setGithubRepoError] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const loadPortfolio = async () => {
      try {
        const response = await fetch('/data/portfolio.json')
        if (!response.ok) {
          throw new Error('Portfolio data could not be loaded.')
        }

        const data = await response.json()
        setPortfolio(data)
      } catch (loadError) {
        console.error('Portfolio fetch error:', loadError)
        setError('Unable to load portfolio data at the moment.')
      } finally {
        setLoading(false)
      }
    }

    loadPortfolio()
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    const loadGithubRepo = async () => {
      try {
        const response = await fetch('https://api.github.com/repos/kavinik1106-del/E-cart-project', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error('GitHub repository details are unavailable.')
        }

        const repo = await response.json()
        let languages = repo.language ? [repo.language] : []

        try {
          const languagesResponse = await fetch(repo.languages_url, { signal: controller.signal })
          if (languagesResponse.ok) {
            languages = Object.keys(await languagesResponse.json())
          }
        } catch (languagesError) {
          if (languagesError.name === 'AbortError') throw languagesError
        }

        setGithubRepo({
          name: repo.name,
          description: repo.description,
          languages,
          stars: repo.stargazers_count,
          updatedAt: repo.updated_at,
        })
      } catch (loadError) {
        if (loadError.name !== 'AbortError') {
          setGithubRepoError(loadError.message || 'GitHub repository details could not be loaded.')
        }
      } finally {
        if (!controller.signal.aborted) setGithubRepoLoading(false)
      }
    }

    loadGithubRepo()
    return () => controller.abort()
  }, [])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-100">
        <div className="flex flex-col items-center gap-4">
          <div className="loader" aria-label="Loading portfolio" />
          <p className="text-sm uppercase tracking-[0.2em] text-slate-300">Loading portfolio...</p>
        </div>
      </div>
    )
  }

  if (error || !portfolio) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-100">
        <div className="glass-panel rounded-2xl border border-red-500/30 bg-red-500/5 px-8 py-6 text-center">
          <p className="text-lg font-medium text-red-200">{error || 'Unable to load portfolio data.'}</p>
        </div>
      </div>
    )
  }

  const { profile, stats, projects, skills, education, internships, achievements, interests, resume, contact } = portfolio
  const skillCategories = [...new Set(skills.map((skill) => skill.category))]

  return (
    <div className="portfolio-shell">
      <div className="hero-orb left-[-90px] top-12 h-56 w-56 bg-violet-500/35" />
      <div className="hero-orb right-0 top-8 h-64 w-64 bg-cyan-500/25" />

      <header className="sticky top-4 z-50 pt-2">
        <div className="glass-panel mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-white/10 px-4 py-3 sm:px-6">
          <a href="#home" className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 text-sm font-black text-white shadow-lg shadow-violet-500/30">
            {profile.initials}
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-200 md:flex">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a href="#contact" className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 transition hover:-translate-y-0.5">
              Contact Me
            </a>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-slate-900/60 text-slate-100 md:hidden"
            onClick={() => setMobileMenuOpen((current) => !current)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileMenuOpen ? (
          <div className="glass-panel mx-auto mt-3 max-w-6xl rounded-2xl border border-white/10 p-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-slate-200">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-2 transition hover:bg-slate-800/60 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </header>

      <main className="mx-auto max-w-6xl pt-8 md:pt-12">
        <section id="home" className="grid min-h-[80vh] items-center gap-10 py-8 md:grid-cols-[1.2fr_0.8fr] md:py-12">
          <div className="space-y-7">
            <span className="inline-flex items-center rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-cyan-200">
              {profile.tagline}
            </span>

            <div className="space-y-4">
              <h1 className="text-4xl font-black tracking-[-0.06em] text-white sm:text-5xl lg:text-7xl">
                Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
                <br />
                <span className="text-slate-100">{profile.title}</span>
              </h1>

              <p className="max-w-2xl text-base leading-8 text-slate-300 md:text-lg">{profile.bio}</p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 transition hover:-translate-y-0.5">
                View Projects <ArrowRight size={16} />
              </a>

              <a href="#resume" className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/60 hover:text-white">
                View Resume
              </a>

              <a href={contact.resumeUrl} download className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/60 hover:text-white">
                <Download size={16} /> Download PDF
              </a>
            </div>

            <ul className="flex flex-wrap gap-x-6 gap-y-3 pt-2 text-sm text-slate-300">
              {profile.points.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel relative overflow-hidden rounded-[28px] border border-white/10 p-6 sm:p-7">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/12 via-transparent to-cyan-500/10" />
            <div className="relative">
              <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-[28px] bg-gradient-to-br from-violet-500 via-indigo-500 to-cyan-400 text-3xl font-black text-white shadow-2xl shadow-violet-500/35">
                {profile.initials}
              </div>

              <div className="mt-5 flex items-center justify-center gap-2 text-sm text-cyan-100">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.9)]" />
                {profile.availability}
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3 text-left">
                <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                  <div className="text-2xl font-black text-white">{profile.graduation}</div>
                  <div className="mt-2 text-sm text-slate-300">Graduation</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                  <div className="text-2xl font-black text-white">{profile.projectCount}</div>
                  <div className="mt-2 text-sm text-slate-300">Projects</div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-violet-400/20 bg-violet-500/5 p-4 text-sm text-slate-300">
                <div className="mb-2 flex items-center gap-2 text-violet-200">
                  <Sparkles size={16} />
                  <span className="font-medium">Current focus</span>
                </div>
                <p>Full-stack development, AI-driven ideas, and polished product design.</p>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Key statistics" className="grid gap-4 py-6 md:grid-cols-3">
          {stats.map((item) => (
            <div key={item.label} className="glass-panel rounded-2xl border border-white/10 p-5 text-left">
              <div className="text-3xl font-black text-white">{item.value}</div>
              <div className="mt-2 text-sm text-slate-300">{item.label}</div>
            </div>
          ))}
        </section>

        <section id="about" className="py-16 md:py-20">
          <SectionHeader eyebrow="About" title={profile.aboutTitle} description="I am a final-year Information Technology student focused on building impactful software and creating thoughtful digital experiences." />

          <div className="mt-7 grid gap-6 md:grid-cols-2">
            {profile.about.map((paragraph) => (
              <div key={paragraph} className="glass-panel rounded-3xl border border-white/10 p-6 text-base leading-8 text-slate-300">
                {paragraph}
              </div>
            ))}
          </div>
        </section>

        <section id="resume" className="py-16 md:py-20">
          <SectionHeader eyebrow="Resume" title="Professional Resume" description="One-page, ATS-friendly resume summarizing skills, work experience, education, and project impact." />

          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#resume-preview" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 transition hover:-translate-y-0.5">
              View Resume <ArrowRight size={16} />
            </a>
            <a href={contact.resumeUrl} download className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/60 hover:text-white">
              <Download size={16} /> Download Resume PDF
            </a>
          </div>

          <div id="resume-preview" className="mt-7 rounded-[30px] border border-slate-200 bg-white p-5 text-slate-800 shadow-2xl shadow-slate-950/20 md:p-8">
            <div className="border-b border-slate-200 pb-5">
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <h3 className="text-3xl font-bold tracking-tight text-slate-900">{resume.name}</h3>
                  <p className="mt-2 text-base font-semibold text-slate-700">{resume.degree}</p>
                  <p className="text-sm text-slate-600">{resume.college}</p>
                </div>

                <div className="text-sm text-slate-700 md:text-right">
                  <p>Graduation: {resume.graduation}</p>
                  <p>CGPA: {resume.cgpa}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-5">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-[0.14em] text-slate-700">Career Objective</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{resume.objective}</p>
                </div>

                <div>
                  <h4 className="text-sm font-bold uppercase tracking-[0.14em] text-slate-700">Internship</h4>
                  <div className="mt-2">
                    <p className="text-base font-semibold text-slate-900">{resume.internship.role}</p>
                    <p className="text-sm font-medium text-slate-700">{resume.internship.company}</p>
                    <p className="text-xs uppercase tracking-[0.12em] text-slate-500">{resume.internship.duration}</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-700">
                      {resume.internship.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold uppercase tracking-[0.14em] text-slate-700">Projects</h4>
                  <div className="mt-2 space-y-3">
                    {resume.projects.map((project) => (
                      <div key={project.title} className="text-sm text-slate-700">
                        <p className="font-semibold text-slate-900">{project.title}</p>
                        <p className="mt-1 text-slate-600">{project.technology}</p>
                        <p className="mt-1 leading-6">{project.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-[0.14em] text-slate-700">Technical Skills</h4>
                  <div className="mt-2 space-y-3">
                    {resume.technicalSkills.map((group) => (
                      <div key={group.category}>
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{group.category}</p>
                        <p className="mt-1 text-sm leading-6 text-slate-700">{group.items.join(', ')}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold uppercase tracking-[0.14em] text-slate-700">Education</h4>
                  <div className="mt-2 space-y-2 text-sm text-slate-700">
                    {resume.education.map((item) => (
                      <div key={item.program}>
                        <p className="font-semibold text-slate-900">{item.program}</p>
                        <p>{item.college}</p>
                        <p>{item.period}</p>
                        {item.cgpa ? <p>{item.cgpa}</p> : null}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold uppercase tracking-[0.14em] text-slate-700">Achievements</h4>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-700">
                    {resume.achievements.map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-bold uppercase tracking-[0.14em] text-slate-700">Strengths</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{resume.strengths.join(' • ')}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="py-16 md:py-20">
          <SectionHeader eyebrow="Projects" title={profile.projectsTitle} description="Selected work focused on practical problem solving, clean UI, and reliable software design." />

          <div className="mt-7 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                githubRepo={githubRepo}
                githubRepoLoading={githubRepoLoading}
                githubRepoError={githubRepoError}
              />
            ))}
          </div>
        </section>

        <section id="skills" className="py-16 md:py-20">
          <SectionHeader eyebrow="Skills" title={profile.skillsTitle} />

          <div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {skillCategories.map((category) => (
              <div
                key={category}
                className="glass-panel rounded-3xl border border-white/10 p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-xl hover:shadow-cyan-950/20"
              >
                <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.14em] text-cyan-200">
                  {category}
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {skills.filter((skill) => skill.category === category).map((skill) => {
                    const Icon = skillIconMap[skill.name] || Code2

                    return (
                      <div
                        key={skill.name}
                        className="flex min-h-14 items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/50 px-3 py-3 text-sm font-medium text-slate-100 transition duration-200 hover:-translate-y-0.5 hover:border-violet-400/40 hover:bg-slate-800/70"
                      >
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-200">
                          <Icon size={18} />
                        </span>
                        <span>{skill.name}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="achievements" className="py-16 md:py-20">
          <SectionHeader eyebrow="Achievements & Leadership" title={profile.achievementsTitle} description={profile.achievementsDescription} />

          <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {achievements.map((achievement) => (
              <div key={achievement.title} className="glass-panel rounded-3xl border border-white/10 p-5">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-400/20 text-violet-200">
                  <Trophy size={20} />
                </div>
                <h3 className="text-xl font-bold text-white">{achievement.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{achievement.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="interests" className="py-16 md:py-20">
          <SectionHeader eyebrow="Interests" title={profile.interestsTitle} />

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {interests.map((interest) => {
              const Icon = interestIconMap[interest] || Sparkles

              return (
                <div
                  key={interest}
                  className="glass-panel group flex min-h-20 items-center gap-4 rounded-2xl border border-white/10 p-4 text-sm font-medium text-slate-200 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-lg hover:shadow-cyan-950/20"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-400/20 text-cyan-200 transition group-hover:text-white">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span>{interest}</span>
                </div>
              )
            })}
          </div>
        </section>

        <section id="education" className="py-16 md:py-20">
          <SectionHeader eyebrow="Education" title={profile.educationTitle} />

          <div className="mt-7 space-y-5">
            {education.map((item) => (
              <div key={item.role} className="glass-panel relative rounded-3xl border border-white/10 p-6 pl-8">
                <div className="absolute left-[-7px] top-8 h-4 w-4 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="mb-2 inline-flex items-center gap-2 text-cyan-200">
                      <GraduationCap size={16} />
                      <span className="font-medium">{item.role}</span>
                    </div>
                    <p className="text-xl font-semibold text-white">{item.company}</p>
                  </div>
                  <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-violet-100">
                    {item.period}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-300">{item.summary}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="py-16 md:py-20">
          <SectionHeader eyebrow="Experience" title={profile.experienceTitle} />

          <div className="mt-7 space-y-5">
            {internships.map((item) => (
              <div key={item.company} className="glass-panel relative rounded-3xl border border-white/10 p-6 pl-8">
                <div className="absolute left-[-7px] top-8 h-4 w-4 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="mb-2 inline-flex items-center gap-2 text-cyan-200">
                      <Briefcase size={16} />
                      <span className="font-medium">{item.role}</span>
                    </div>
                    <p className="text-xl font-semibold text-white">{item.company}</p>
                  </div>
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-cyan-100">
                    {item.period}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-300">{item.summary}</p>
                {item.responsibilities?.length ? (
                  <div className="mt-6">
                    <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-slate-200">Key Responsibilities</h4>
                    <ul className="grid gap-3 md:grid-cols-2">
                      {item.responsibilities.map((responsibility) => (
                        <li key={responsibility} className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-slate-950/25 p-3 text-sm leading-6 text-slate-300">
                          <Check size={16} className="mt-1 shrink-0 text-cyan-300" aria-hidden="true" />
                          <span>{responsibility}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {item.project ? (
                  <div className="mt-5 flex items-center gap-3 rounded-2xl border border-violet-400/20 bg-violet-500/10 p-4">
                    <FolderGit2 size={19} className="shrink-0 text-violet-200" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">Internship Project</p>
                      <p className="mt-1 font-semibold text-violet-100">{item.project}</p>
                    </div>
                  </div>
                ) : null}
                {item.technologies?.length ? (
                  <div className="mt-5">
                    <h4 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-slate-200">
                      <Code2 size={15} className="text-cyan-300" aria-hidden="true" />
                      Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((technology) => (
                        <span key={technology} className="rounded-full border border-violet-400/20 bg-violet-500/8 px-3 py-1.5 text-xs font-medium text-violet-100">
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="py-16 md:py-20">
          <div className="glass-panel rounded-[30px] border border-white/10 p-6 md:p-8">
            <div className="space-y-5">
            <span className="section-kicker">Contact</span>
            <h2 className="section-title mb-0 text-3xl md:text-4xl">{contact.title}</h2>

            <div className="grid gap-3 text-slate-300 sm:grid-cols-2">
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contact.email)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/40 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:text-white"
                aria-label={`Open Gmail compose to ${contact.email}`}
              >
                <Mail size={18} className="text-cyan-300" />
                <span className="min-w-0 flex-1 truncate">{contact.email}</span>
                <ArrowUpRight size={15} />
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/40 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-violet-400/40 hover:text-white"
              >
                <FolderGit2 size={18} />
                GitHub
                <ArrowUpRight size={15} />
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/40 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:text-white"
              >
                <Briefcase size={18} />
                LinkedIn
                <ArrowUpRight size={15} />
              </a>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.location)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/40 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-violet-400/40 hover:text-white"
              >
                <MapPin size={18} />
                {contact.location}
                <ArrowUpRight size={15} />
              </a>
            </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl border-t border-white/10 py-8 text-center text-sm text-slate-400">
        © 2026 {profile.name}. Built with passion and curiosity.
      </footer>

      {showBackToTop ? (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="back-to-top"
          aria-label="Back to top"
        >
          <ArrowUpRight size={18} />
        </button>
      ) : null}
    </div>
  )
}

export default App
