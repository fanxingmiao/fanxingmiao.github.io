import { useEffect } from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import type { ExperienceStage } from './stage-data'

interface StageExperienceProps {
  stage: ExperienceStage
}

function StageExperience({ stage }: StageExperienceProps) {
  useEffect(() => {
    document.documentElement.lang = 'zh-CN'
    document.title = `${stage.shortName}经历｜繁星喵`
  }, [stage])

  return (
    <div className="period-shell">
      <header className="period-header" aria-label={`${stage.shortName}经历页眉`}>
        <a className="period-brand" href="./" aria-label="返回经历入口">
          <ArrowLeft size={17} aria-hidden="true" />
          FXM<span>·</span>经历入口
        </a>
        <a
          className="period-github"
          href="https://github.com/fanxingmiao"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </header>

      <main>
        <section className="period-hero" aria-labelledby="period-title">
          <p className="period-kicker">{stage.school} · {stage.period}</p>
          <h1 id="period-title">{stage.title}</h1>
          <p className="period-lede">{stage.lede}</p>
          <dl className="period-stats" aria-label="阶段材料概览">
            {stage.stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.value}</dt>
                <dd>{stat.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="period-section" aria-labelledby="period-sections-title">
          <div className="period-section-heading">
            <p>ARCHIVE THREADS</p>
            <h2 id="period-sections-title">经历线索</h2>
          </div>
          <div className="period-card-grid">
            {stage.sections.map((section) => (
              <article className="period-card" key={section.title}>
                <h3>{section.title}</h3>
                <p>{section.text}</p>
                <ul>
                  {section.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="period-takeaways" aria-labelledby="period-takeaways-title">
          <div>
            <p>WHAT REMAINS</p>
            <h2 id="period-takeaways-title">这段经历留下了什么</h2>
          </div>
          <ol>
            {stage.takeaways.map((item) => <li key={item}>{item}</li>)}
          </ol>
        </section>
      </main>

      <footer className="period-footer">
        <a href="./"><ArrowLeft size={16} aria-hidden="true" />返回经历入口</a>
        <span>本页仅展示整理后的经历摘要；原始档案与个人信息不上传。</span>
      </footer>
    </div>
  )
}

export default StageExperience
