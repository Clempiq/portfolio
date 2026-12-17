// Briques visuelles partagées par toutes les sections.

export function LevelBadge({ level, size = 'md' }) {
  const dims = size === 'lg' ? 'size-14 text-2xl rounded-[16px]' : 'size-11 text-lg rounded-[13px]'
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center font-display font-bold tabular-nums ${dims}`}
      style={{ background: level.color, color: level.on }}
    >
      {level.n}
    </span>
  )
}

export function QuestionCard({ level, picked, onPick }) {
  const answered = picked !== undefined
  const right = answered && picked === level.correct
  return (
    <div className="on-dark rounded-[22px] bg-night p-5 text-white sm:p-6">
      <p className="flex items-center gap-2 text-[13px] text-white/65">
        <span className="size-2 rounded-full" style={{ background: level.color }} aria-hidden="true" />
        Question du niveau {level.n}
      </p>
      <p className="mt-2 text-[17px] font-semibold leading-snug">{level.q}</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {level.choices.map((c, i) => {
          const isRight = answered && i === level.correct
          const isWrongPick = answered && picked === i && !right
          return (
            <button
              key={c}
              type="button"
              disabled={answered}
              onClick={() => onPick(i)}
              aria-pressed={picked === i}
              className={`rounded-[12px] px-3 py-2.5 text-[15px] font-semibold leading-tight transition-colors disabled:cursor-default ${
                isRight
                  ? 'bg-win text-ink'
                  : isWrongPick
                    ? 'bg-night-3 text-white/55 line-through'
                    : answered
                      ? 'bg-night-2 text-white/45'
                      : 'bg-night-3 text-white hover:bg-[#43376e]'
              }`}
            >
              {c}
            </button>
          )
        })}
      </div>
      <div aria-live="polite">
        {answered && (
          <p className="reveal mt-4 text-[15px] leading-relaxed text-white/85">
            <strong className={right ? 'text-win' : 'text-lose'}>{right ? 'Bien joué !' : 'Raté.'}</strong> {level.a}
          </p>
        )}
      </div>
    </div>
  )
}

export function LevelSection({ level, picked, onPick, lede, children }) {
  return (
    <section id={level.id} aria-labelledby={`${level.id}-titre`} className="scroll-mt-24 border-t border-line">
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:items-start lg:gap-16">
          <div>
            <div className="flex items-center gap-3">
              <LevelBadge level={level} />
              <p className="text-[15px] font-semibold text-muted">
                Niveau {level.n} : {level.name}
              </p>
            </div>
            <h2
              id={`${level.id}-titre`}
              className="mt-5 font-display text-[clamp(2rem,4.4vw,3.4rem)] font-bold leading-[1.04] tracking-[-0.025em]"
            >
              {level.title}
            </h2>
            {lede && <p className="mt-5 max-w-[38rem] text-[19px] leading-relaxed text-ink/85">{lede}</p>}
          </div>
          <QuestionCard level={level} picked={picked} onPick={onPick} />
        </div>
        <div className="mt-12 lg:mt-16">{children}</div>
      </div>
    </section>
  )
}

export function PhoneFrame({ src, alt, width, height, className = '' }) {
  return (
    <div className={`frame-shadow rounded-[36px] bg-[#0d0816] p-[7px] ${className}`}>
      <img src={src} alt={alt} width={width} height={height} loading="lazy" className="block h-auto w-full rounded-[30px]" />
    </div>
  )
}

export function BrowserFrame({ src, alt, url, width = 1266, height = 800, className = '' }) {
  return (
    <figure className={`frame-shadow overflow-hidden rounded-[18px] border border-line bg-paper ${className}`}>
      <div className="flex h-9 items-center border-b border-line bg-[#faf9fd] px-4">
        <span className="mx-auto max-w-full truncate rounded-full bg-page px-4 py-0.5 text-[12px] text-muted">{url}</span>
      </div>
      <img src={src} alt={alt} width={width} height={height} loading="lazy" className="block h-auto w-full" />
    </figure>
  )
}

export function ExtLink({ href, children, className = '' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center gap-2 font-semibold text-violet-ink underline decoration-2 underline-offset-[5px] hover:decoration-[3px] ${className}`}
    >
      {children}
    </a>
  )
}

export function CaseStudy({ data, color }) {
  return (
    <dl className="space-y-7">
      <div>
        <dt className="font-display text-[15px] font-semibold">Le problème</dt>
        <dd className="mt-2 leading-relaxed text-muted">{data.problem}</dd>
      </div>
      <div>
        <dt className="font-display text-[15px] font-semibold">Mes décisions</dt>
        <dd className="mt-2">
          <ul className="space-y-2.5">
            {data.decisions.map((d) => (
              <li key={d} className="flex gap-3 leading-relaxed text-muted">
                <span className="mt-[0.62em] h-[3px] w-3 shrink-0 rounded-full" style={{ background: color }} aria-hidden="true" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </dd>
      </div>
      <div>
        <dt className="font-display text-[15px] font-semibold">Le résultat</dt>
        <dd className="mt-2 leading-relaxed text-ink">{data.result}</dd>
      </div>
    </dl>
  )
}
