import { useCallback, useEffect, useState } from 'react'
import { ArrowLeft, ArrowUpRight, Languages } from 'lucide-react'
import type { ExperienceStage } from './stage-data'
import type { Localized } from './content'
import { applySavedLanguage, getSavedLanguage } from './site-language'
import type { SiteLanguage } from './site-language'

interface StageExperienceProps {
  stage: ExperienceStage
}

const pageCopy = {
  backToGateway: { zh: '返回经历入口', en: 'Back to Gateway' },
  switchToEnglish: { zh: '切换为英文', en: 'Switch to Chinese' },
  archiveThreads: { zh: '经历线索', en: 'EXPERIENCE THREADS' },
  whatRemains: { zh: '这段经历留下了什么', en: 'What This Stage Left Me' },
  remainsKicker: { zh: 'WHAT REMAINS', en: 'WHAT REMAINS' },
  footerNote: {
    zh: '本页仅展示整理后的经历摘要；原始档案与个人信息不上传。',
    en: 'This page shows an organized written summary only; original archives and personal information are not uploaded.',
  },
}

function StageExperience({ stage }: StageExperienceProps) {
  const [lang, setLang] = useState<SiteLanguage>(() => getSavedLanguage())
  const text = useCallback((value: Localized) => value[lang], [lang])

  useEffect(() => {
    applySavedLanguage(lang)
    document.title = lang === 'zh'
      ? `${text(stage.shortName)}经历｜繁星喵`
      : `${text(stage.shortName)} Experience | Fanxingmiao`
  }, [lang, stage, text])

  return (
    <div className="period-shell">
      <header className="period-header" aria-label={lang === 'zh' ? `${text(stage.shortName)}经历页眉` : `${text(stage.shortName)} experience header`}>
        <a className="period-brand" href="./" aria-label={text(pageCopy.backToGateway)}>
          <ArrowLeft size={17} aria-hidden="true" />
          FXM<span>·</span>{text(pageCopy.backToGateway)}
        </a>
        <div className="period-header-actions">
          <button
            className="period-github period-language-button"
            type="button"
            onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
            aria-label={text(pageCopy.switchToEnglish)}
          >
            <Languages size={16} aria-hidden="true" />
            {lang === 'zh' ? 'EN' : '中文'}
          </button>
          <a
            className="period-github"
            href="https://github.com/fanxingmiao"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </header>

      <main>
        <section className="period-hero" aria-labelledby="period-title">
          <p className="period-kicker">{text(stage.school)} · {text(stage.period)}</p>
          <h1 id="period-title">{text(stage.title)}</h1>
          <p className="period-lede">{text(stage.lede)}</p>
          <dl className="period-stats" aria-label={lang === 'zh' ? '阶段材料概览' : 'Stage material overview'}>
            {stage.stats.map((stat) => (
              <div key={stat.label.en}>
                <dt>{stat.value}</dt>
                <dd>{text(stat.label)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="period-section" aria-labelledby="period-sections-title">
          <div className="period-section-heading">
            <p>ARCHIVE THREADS</p>
            <h2 id="period-sections-title">{text(pageCopy.archiveThreads)}</h2>
          </div>
          <div className="period-card-grid">
            {stage.sections.map((section) => (
              <article className="period-card" key={section.title.en}>
                <h3>{text(section.title)}</h3>
                <p>{text(section.text)}</p>
                <ul>
                  {section.points.map((point) => <li key={point.en}>{text(point)}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="period-takeaways" aria-labelledby="period-takeaways-title">
          <div>
            <p>{text(pageCopy.remainsKicker)}</p>
            <h2 id="period-takeaways-title">{text(pageCopy.whatRemains)}</h2>
          </div>
          <ol>
            {stage.takeaways.map((item) => <li key={item.en}>{text(item)}</li>)}
          </ol>
        </section>
      </main>

      <footer className="period-footer">
        <a href="./"><ArrowLeft size={16} aria-hidden="true" />{text(pageCopy.backToGateway)}</a>
        <span>{text(pageCopy.footerNote)}</span>
      </footer>
    </div>
  )
}

export default StageExperience
