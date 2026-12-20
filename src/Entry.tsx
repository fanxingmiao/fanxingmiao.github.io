import { useEffect, useState } from 'react'
import { ArrowUpRight, Github, Languages } from 'lucide-react'
import type { Localized } from './content'
import { applySavedLanguage, getSavedLanguage } from './site-language'
import type { SiteLanguage } from './site-language'

interface PeriodOption {
  id: string
  years: Localized
  name: Localized
  description: Localized
}

const periodOptions: PeriodOption[] = [
  {
    id: 'junior-high',
    years: { zh: '2016—2019', en: '2016–2019' },
    name: { zh: '初中经历', en: 'Junior High' },
    description: { zh: '南宁市第三十七中学', en: 'Nanning No. 37 Middle School' },
  },
  {
    id: 'high-school',
    years: { zh: '2019—2022', en: '2019–2022' },
    name: { zh: '高中经历', en: 'High School' },
    description: { zh: '南宁市第三中学', en: 'Nanning No. 3 High School' },
  },
  {
    id: 'undergraduate',
    years: { zh: '2022—2026', en: '2022–2026' },
    name: { zh: '本科经历', en: 'Undergraduate' },
    description: { zh: '广西大学 · 英语专业', en: 'Guangxi University · English' },
  },
  {
    id: 'graduate',
    years: { zh: '2026—至今', en: '2026–Present' },
    name: { zh: '研究生经历', en: 'Graduate Study' },
    description: { zh: '南京航空航天大学', en: 'Nanjing University of Aeronautics and Astronautics' },
  },
]

const entryCopy = {
  kicker: { zh: 'A QUIET PLACE FOR MY EXPERIENCES', en: 'A QUIET PLACE FOR MY EXPERIENCES' },
  title: { zh: '繁星喵的经历入口', en: 'Fanxingmiao’s Experience Gateway' },
  lede: {
    zh: '这里不堆放原始档案，只保留每个阶段整理后的经历摘要。从初中记录生活开始，到研究生阶段继续探索语言、翻译与应用。',
    en: 'This site does not pile up original archives. It keeps organized summaries of each stage—from recording daily life in junior high to exploring language, translation and application in graduate school.',
  },
  panelKicker: { zh: '选择时期', en: 'CHOOSE A PERIOD' },
  panelTitle: { zh: '打开一段经历', en: 'Open an Experience' },
  selectLabel: { zh: '经历选单', en: 'Experience menu' },
  placeholder: { zh: '请选择：初中／高中／本科／研究生', en: 'Select: Junior High / High School / Undergraduate / Graduate' },
  initialStatus: {
    zh: '选择一段经历后，将在新标签页打开对应页面。',
    en: 'Select a period to open its page in a new tab.',
  },
  footerA: { zh: '学习为经，实践为纬。', en: 'Learning as the warp; practice as the weft.' },
  footerB: {
    zh: '阶段页面仅呈现文字摘要，不上传原始档案。',
    en: 'Stage pages show written summaries only; original archives are not uploaded.',
  },
}

function Entry() {
  const [lang, setLang] = useState<SiteLanguage>(() => getSavedLanguage())
  const [status, setStatus] = useState(entryCopy.initialStatus[lang])
  const text = (value: Localized) => value[lang]

  useEffect(() => {
    applySavedLanguage(lang)
    document.title = lang === 'zh' ? '繁星喵｜经历入口' : 'Fanxingmiao | Experience Gateway'
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (description) {
      description.content = lang === 'zh'
        ? '繁星喵的简洁经历入口，可按时期打开初中、高中、本科和研究生阶段的整理摘要。'
        : 'A clean gateway to Fanxingmiao’s organized experience summaries from junior high, high school, undergraduate and graduate study.'
    }
  }, [lang])

  const getStageUrl = (id: string) => {
    const url = new URL(window.location.href)
    url.search = ''
    url.searchParams.set('stage', id)
    return url.toString()
  }

  const openStage = (id: string) => {
    const selected = periodOptions.find((option) => option.id === id)
    const opened = window.open(getStageUrl(id), '_blank', 'noopener,noreferrer')
    const name = selected ? text(selected.name) : id
    const years = selected ? text(selected.years) : ''
    setStatus(
      opened
        ? lang === 'zh'
          ? `已在新标签页打开：${name}（${years}）`
          : `Opened in a new tab: ${name} (${years})`
        : lang === 'zh'
          ? `浏览器拦截了自动打开，请点击下方的${name}卡片。`
          : `The browser blocked the new tab. Please click the ${name} card below.`,
    )
  }

  return (
    <div className="entry-shell">
      <header className="entry-header" aria-label={lang === 'zh' ? '经历入口页眉' : 'Experience gateway header'}>
        <a className="entry-brand" href="#top" aria-label={lang === 'zh' ? '繁星喵经历入口' : 'Fanxingmiao experience gateway'}>
          FXM<span>·</span>
        </a>
        <div className="entry-header-actions">
          <button
            className="entry-github entry-language-button"
            type="button"
            onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
            aria-label={lang === 'zh' ? '切换为英文' : 'Switch to Chinese'}
          >
            <Languages size={17} aria-hidden="true" />
            {lang === 'zh' ? 'EN' : '中文'}
          </button>
          <a
            className="entry-github"
            href="https://github.com/fanxingmiao"
            target="_blank"
            rel="noreferrer"
            aria-label={lang === 'zh' ? '打开繁星喵的 GitHub 主页' : 'Open Fanxingmiao’s GitHub profile'}
          >
            <Github size={18} aria-hidden="true" />
            GitHub
          </a>
        </div>
      </header>

      <main className="entry-main" id="top">
        <section className="entry-hero" aria-labelledby="entry-title">
          <div className="entry-hero-copy">
            <p className="entry-kicker">{text(entryCopy.kicker)}</p>
            <h1 id="entry-title">{text(entryCopy.title)}</h1>
            <p className="entry-lede">{text(entryCopy.lede)}</p>
          </div>
          <figure className="entry-character" aria-label={lang === 'zh' ? '繁星喵的二次元形象' : 'Fanxingmiao anime character'}>
            <img
              src="./images/fanxingmiao-character.png"
              alt={lang === 'zh' ? '繁星喵的二次元猫耳形象，手持书本与钢笔' : 'Fanxingmiao as an anime catgirl holding a book and fountain pen'}
              width="768"
              height="1152"
            />
            <figcaption>FANXINGMIAO · ORIGINAL CHARACTER</figcaption>
          </figure>
        </section>

        <section className="entry-panel" aria-labelledby="stage-picker-title">
          <div>
            <p className="entry-panel-kicker">{text(entryCopy.panelKicker)}</p>
            <h2 id="stage-picker-title">{text(entryCopy.panelTitle)}</h2>
          </div>
          <label className="entry-select-label" htmlFor="stage-select">{text(entryCopy.selectLabel)}</label>
          <select
            id="stage-select"
            className="entry-select"
            defaultValue=""
            onChange={(event) => {
              const id = event.currentTarget.value
              event.currentTarget.value = ''
              if (id) openStage(id)
            }}
          >
            <option value="" disabled>{text(entryCopy.placeholder)}</option>
            {periodOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {text(option.name)}｜{text(option.years)}｜{text(option.description)}
              </option>
            ))}
          </select>
          <p className="entry-status" role="status" aria-live="polite">{status}</p>
          <div className="entry-period-grid" aria-label={lang === 'zh' ? '各时期经历速览' : 'Period overview'}>
            {periodOptions.map((option) => (
              <a
                key={option.id}
                className="entry-period-card"
                href={getStageUrl(option.id)}
                target="_blank"
                rel="noreferrer"
                aria-label={lang === 'zh' ? `在新标签页打开${text(option.name)}` : `Open ${text(option.name)} in a new tab`}
              >
                <span>{text(option.years)}</span>
                <strong>{text(option.name)}</strong>
                <small>{text(option.description)}</small>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="entry-footer">
        <span>{text(entryCopy.footerA)}</span>
        <span>{text(entryCopy.footerB)}</span>
      </footer>
    </div>
  )
}

export default Entry
