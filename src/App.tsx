import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  Github,
  Languages,
  Menu,
  X,
} from 'lucide-react'
import {
  achievements,
  projects,
  skillGroups,
  timeline,
  ui,
} from './content'
import type { Language, Localized, ProjectCategory } from './content'

const categories: Array<'all' | ProjectCategory> = ['all', 'research', 'teaching', 'practice', 'creative']

function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = window.localStorage.getItem('profile-language')
    return saved === 'en' ? 'en' : 'zh'
  })
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all')
  const [selectedProject, setSelectedProject] = useState<string | null>(null)
  const [activeYear, setActiveYear] = useState(timeline[0].id)
  const [menuOpen, setMenuOpen] = useState(false)
  const [copyStatus, setCopyStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null)
  const t = useCallback((value: Localized) => value[lang], [lang])

  const visibleProjects = useMemo(
    () => filter === 'all' ? projects : projects.filter((project) => project.category === filter),
    [filter],
  )
  const currentProject = projects.find((project) => project.id === selectedProject) ?? null
  const currentYear = timeline.find((item) => item.id === activeYear) ?? timeline[0]

  const navItems = [
    { href: '#about', label: t(ui.navAbout) },
    { href: '#projects', label: t(ui.navProjects) },
    { href: '#timeline', label: t(ui.navTimeline) },
    { href: '#achievements', label: t(ui.navAchievements) },
    { href: '#skills', label: t(ui.navSkills) },
  ]

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
    document.title = lang === 'zh' ? '繁星喵｜语言、研究与实践' : 'Fanxingmiao | Language, Research & Practice'
    window.localStorage.setItem('profile-language', lang)
  }, [lang])

  const closeProject = useCallback(() => setSelectedProject(null), [])

  useEffect(() => {
    if (!currentProject) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeProject()
      if (event.key === 'Tab') {
        event.preventDefault()
        closeButtonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      lastTriggerRef.current?.focus()
    }
  }, [currentProject, closeProject])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  useEffect(() => {
    if (copyStatus === 'idle') return
    const timer = window.setTimeout(() => setCopyStatus('idle'), 2600)
    return () => window.clearTimeout(timer)
  }, [copyStatus])

  const copyProfile = async () => {
    const value = `${lang === 'zh' ? '繁星喵' : 'Fanxingmiao'} — ${t(ui.aboutText)}`
    let copied = false
    try {
      await navigator.clipboard.writeText(value)
      copied = true
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = value
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      copied = document.execCommand('copy')
      textarea.remove()
    }
    setCopyStatus(copied ? 'success' : 'error')
  }

  const openProject = (id: string, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger
    setSelectedProject(id)
  }

  const handleYearKey = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % timeline.length
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + timeline.length) % timeline.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = timeline.length - 1
    else return
    event.preventDefault()
    const id = timeline[next].id
    setActiveYear(id)
    document.getElementById(`tab-${id}`)?.focus()
  }

  const handleArtPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 10
    event.currentTarget.style.setProperty('--art-x', `${x}px`)
    event.currentTarget.style.setProperty('--art-y', `${y}px`)
  }

  return (
    <div className="site-shell" id="top">
      <header className="site-header">
        <a className="brand" href="#top" aria-label={lang === 'zh' ? '繁星喵个人主页' : 'Fanxingmiao home'}>
          FXM<span>·</span>
        </a>
        <nav className="desktop-nav" aria-label={lang === 'zh' ? '主导航' : 'Main navigation'}>
          {navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <div className="header-actions">
          <button
            className="language-button"
            type="button"
            onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
            aria-label={lang === 'zh' ? '切换为英文' : 'Switch to Chinese'}
          >
            <Languages size={16} aria-hidden="true" />
            {lang === 'zh' ? 'EN' : '中文'}
          </button>
          <a
            className="icon-link github-top"
            href="https://github.com/fanxingmiao"
            target="_blank"
            rel="noreferrer"
            aria-label={t(ui.github)}
          >
            <Github size={19} aria-hidden="true" />
          </a>
          <button
            className="icon-link menu-button"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={t(ui.menu)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
        {menuOpen && (
          <nav id="mobile-navigation" className="mobile-nav" aria-label={lang === 'zh' ? '移动端导航' : 'Mobile navigation'}>
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}<ArrowRight size={16} aria-hidden="true" /></a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-kicker">{t(ui.heroKicker)}</p>
            <h1 id="hero-title">
              <span>{t(ui.heroTitleA)}</span>
              <span className="hero-title-accent">{t(ui.heroTitleB)}</span>
            </h1>
            <p className="hero-text">{t(ui.heroText)}</p>
            <div className="hero-actions">
              <a className="primary-button" href="#projects">{t(ui.heroCta)}<ArrowDown size={17} aria-hidden="true" /></a>
              <a className="text-link" href="#timeline">{t(ui.heroSecondary)}<ArrowRight size={17} aria-hidden="true" /></a>
            </div>
            <div className="hero-signature">
              <strong>{lang === 'zh' ? '繁星喵' : 'FANXINGMIAO'}</strong>
              <span>{lang === 'zh' ? 'FANXINGMIAO' : '繁星喵'}</span>
            </div>
          </div>
          <div
            className="hero-art"
            aria-hidden="true"
            onPointerMove={handleArtPointer}
            onPointerLeave={(event) => {
              event.currentTarget.style.setProperty('--art-x', '0px')
              event.currentTarget.style.setProperty('--art-y', '0px')
            }}
          >
            <div className="art-orbit" />
            <div className="paper-sheet sheet-back"><span>READ</span></div>
            <div className="paper-sheet sheet-middle"><span>WRITE</span></div>
            <div className="paper-sheet sheet-front">
              <span className="sheet-caption">LANGUAGE · STRUCTURE · CARE</span>
              <span className="sheet-character">译</span>
              <span className="sheet-translation">TRANSLATE<br />TO UNDERSTAND</span>
              <span className="sheet-seal">FXM</span>
            </div>
            <div className="art-note note-research">RESEARCH</div>
            <div className="art-note note-teaching">TEACHING</div>
          </div>
          <dl className="hero-stats">
            {ui.stats.map((stat) => (
              <div key={stat.label.en}>
                <dt>{stat.value}</dt>
                <dd>{t(stat.label)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="section about-section" id="about" aria-labelledby="about-title">
          <div className="section-heading">
            <span className="section-mark"><BookOpen size={19} aria-hidden="true" /></span>
            <h2 id="about-title">{t(ui.aboutTitle)}</h2>
          </div>
          <div className="about-content">
            <p>{t(ui.aboutText)}</p>
            <div className="about-principles" aria-label={lang === 'zh' ? '工作方式' : 'Working principles'}>
              <span>READ CLOSELY</span>
              <span>WRITE CLEARLY</span>
              <span>WORK CAREFULLY</span>
            </div>
          </div>
          <button className="secondary-button copy-button" type="button" onClick={copyProfile}>
            {copyStatus === 'success' ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
            {copyStatus === 'success' ? t(ui.copied) : t(ui.copy)}
          </button>
        </section>

        <section className="section projects-section" id="projects" aria-labelledby="projects-title">
          <div className="section-intro inverse-intro">
            <div>
              <h2 id="projects-title">{t(ui.projectsTitle)}</h2>
              <p>{t(ui.projectsIntro)}</p>
            </div>
            <span className="project-count">{String(visibleProjects.length).padStart(2, '0')}</span>
          </div>
          <div className="project-filters" role="group" aria-label={lang === 'zh' ? '项目分类筛选' : 'Filter projects'}>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={filter === category ? 'filter-button active' : 'filter-button'}
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
              >
                {t(ui[category])}
              </button>
            ))}
          </div>
          <div className="project-grid" aria-live="polite">
            {visibleProjects.map((project) => (
              <article className="project-card" key={project.id}>
                <div className="project-meta"><span>{project.year}</span><span>{t(project.label)}</span></div>
                <h3>{t(project.title)}</h3>
                <p>{t(project.summary)}</p>
                <div className="keyword-list">
                  {project.keywords.slice(0, 2).map((keyword) => <span key={keyword.en}>{t(keyword)}</span>)}
                </div>
                <button className="project-open" type="button" onClick={(event) => openProject(project.id, event.currentTarget)}>
                  {t(ui.viewProject)}<ArrowUpRight size={18} aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="section timeline-section" id="timeline" aria-labelledby="timeline-title">
          <div className="section-intro">
            <div><h2 id="timeline-title">{t(ui.timelineTitle)}</h2><p>{t(ui.timelineIntro)}</p></div>
          </div>
          <div className="timeline-layout">
            <div className="timeline-tabs" role="tablist" aria-label={lang === 'zh' ? '选择学年' : 'Select academic year'}>
              {timeline.map((item, index) => (
                <button
                  id={`tab-${item.id}`}
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={activeYear === item.id}
                  aria-controls={`panel-${item.id}`}
                  tabIndex={activeYear === item.id ? 0 : -1}
                  className={activeYear === item.id ? 'year-tab active' : 'year-tab'}
                  onClick={() => setActiveYear(item.id)}
                  onKeyDown={(event) => handleYearKey(event, index)}
                >
                  <span>{item.year}</span><span>{t(item.title)}</span>
                </button>
              ))}
            </div>
            <div
              className="timeline-panel"
              id={`panel-${currentYear.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${currentYear.id}`}
            >
              <span className="timeline-big-year">{currentYear.year}</span>
              <h3>{t(currentYear.title)}</h3>
              <p>{t(currentYear.text)}</p>
              <div className="timeline-line" aria-hidden="true"><span /></div>
            </div>
          </div>
        </section>

        <section className="section achievements-section" id="achievements" aria-labelledby="achievements-title">
          <div className="section-intro">
            <div><h2 id="achievements-title">{t(ui.achievementsTitle)}</h2><p>{t(ui.achievementsIntro)}</p></div>
            <Award size={34} strokeWidth={1.4} aria-hidden="true" />
          </div>
          <div className="achievement-list">
            {achievements.map((item) => (
              <article className="achievement-row" key={`${item.year}-${item.title.en}`}>
                <span className="achievement-year">{item.year}</span>
                <h3>{t(item.title)}</h3>
                <p>{t(item.note)}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section skills-section" id="skills" aria-labelledby="skills-title">
          <div className="section-intro">
            <div><h2 id="skills-title">{t(ui.skillsTitle)}</h2><p>{t(ui.skillsIntro)}</p></div>
          </div>
          <div className="skill-grid">
            {skillGroups.map((group) => (
              <article className="skill-group" key={group.title.en}>
                <h3>{t(group.title)}</h3>
                <ul>{group.items.map((item) => <li key={item.en}>{t(item)}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div><span className="footer-brand">FXM·</span><p>{t(ui.footerLine)}</p></div>
        <div className="footer-links">
          <a href="./legacy/" target="_blank" rel="noreferrer">
            <BookOpen size={18} aria-hidden="true" />{t(ui.legacy)}<ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a href="https://github.com/fanxingmiao" target="_blank" rel="noreferrer">
            <Github size={18} aria-hidden="true" />{t(ui.github)}<ExternalLink size={14} aria-hidden="true" />
          </a>
          <a href="#top">{t(ui.backTop)}<ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </footer>

      {copyStatus !== 'idle' && (
        <div className={copyStatus === 'error' ? 'toast error' : 'toast'} role="status">
          {copyStatus === 'success' ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
          {copyStatus === 'success' ? t(ui.copied) : (lang === 'zh' ? '复制失败，请手动选择简介文字' : 'Copy failed; please select the profile text manually')}
        </div>
      )}

      {currentProject && (
        <div className="dialog-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) closeProject()
        }}>
          <div className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" ref={dialogRef}>
            <button className="dialog-close" type="button" onClick={closeProject} ref={closeButtonRef} aria-label={t(ui.close)}>
              <X size={21} aria-hidden="true" />
            </button>
            <p className="dialog-meta">{currentProject.year} · {t(currentProject.label)}</p>
            <h2 id="dialog-title">{t(currentProject.title)}</h2>
            <p className="dialog-summary">{t(currentProject.summary)}</p>
            <h3>{t(ui.process)}</h3>
            <ul className="dialog-details">
              {currentProject.details[lang].map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
            <div className="keyword-list dialog-keywords">
              {currentProject.keywords.map((keyword) => <span key={keyword.en}>{t(keyword)}</span>)}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
