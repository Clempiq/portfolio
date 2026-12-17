import { useEffect, useState } from 'react'
import { contact, hero, levels } from './data.js'
import { LevelBadge, LevelSection } from './ui.jsx'
import { EnBref, Parcours, Pikool, FilIa, Revisions, Songe, Methode, IA, Competences } from './sections.jsx'

const content = {
  1: { Comp: EnBref },
  2: { Comp: Parcours, lede: 'La salle, le code, le design : chacun m’a appris quelque chose dont un Product Owner a besoin.' },
  3: { Comp: Pikool, lede: 'Mon app de quiz, sur le Play Store depuis l’été 2026. Le projet où j’ai tout appris du produit, en vrai.' },
  4: { Comp: FilIa },
  5: { Comp: Revisions },
  6: { Comp: Songe },
  7: { Comp: Methode, lede: 'Quatre réflexes de Product Owner, tous tirés de décisions prises sur mes propres projets.' },
  8: { Comp: IA },
  9: { Comp: Competences, lede: 'Ce que j’ai pratiqué en agence, en formation ou sur mes propres produits.' },
}

function useCurrentLevel() {
  const [current, setCurrent] = useState(0)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrent(Number(e.target.dataset.level))
        })
      },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    document.querySelectorAll('[data-level]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return current
}

function scoreText(answers) {
  const answered = Object.keys(answers).length
  const good = levels.filter((l) => answers[l.n] === l.correct).length
  if (answered === 0) return 'Tu as tout lu sans jouer ? Ça compte aussi.'
  if (good === 10) return 'Dix sur dix : niveau Légende. Tu me connais déjà bien.'
  if (good === 0) return `Aucune bonne réponse sur ${answered}, mais tu es arrivé au niveau 10.`
  const s = good > 1 ? 's' : ''
  return `${good} bonne${s} réponse${s} sur ${answered} : niveau ${levels[good - 1].name}.`
}

function Header({ current, good }) {
  const level = levels[current - 1]
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-page/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-4 px-5 sm:px-8">
        <a href="#top" className="font-display text-[15px] font-bold tracking-[-0.01em]">
          Clément Piquenet
        </a>
        <div className="ml-auto flex items-center gap-5">
          {level && (
            <a href={`#${level.id}`} className="hidden items-center gap-2.5 text-[14px] font-semibold md:flex">
              <span
                className="grid size-6 place-items-center rounded-[7px] font-display text-[12px] font-bold"
                style={{ background: level.color, color: level.on }}
                aria-hidden="true"
              >
                {level.n}
              </span>
              {level.title}
            </a>
          )}
          <p className="hidden text-[14px] tabular-nums text-muted sm:block">
            Score <strong className="text-ink">{good}</strong>/10
          </p>
          <a
            href={`mailto:${contact.email}`}
            className="rounded-full bg-ink px-4 py-2 text-[14px] font-semibold text-white hover:bg-violet-ink"
          >
            M’écrire
          </a>
        </div>
      </div>
      <nav aria-label="Niveaux de la page" className="mx-auto grid max-w-[1200px] grid-cols-10 gap-1 px-5 pb-2 sm:px-8">
        {levels.map((l) => (
          <a
            key={l.n}
            href={`#${l.id}`}
            aria-label={`Niveau ${l.n} : ${l.title}`}
            aria-current={current === l.n ? 'location' : undefined}
            className="block h-1.5 rounded-full transition-colors duration-300"
            style={{ background: l.n <= current ? l.color : 'var(--color-line)' }}
          />
        ))}
      </nav>
    </header>
  )
}

function HeroPhone({ src, alt, className = '' }) {
  return (
    <div className={`absolute rounded-[30px] bg-[#0d0816] p-[6px] shadow-[0_40px_80px_-30px_rgba(10,4,30,0.9)] ring-1 ring-white/15 ${className}`}>
      <img src={src} alt={alt} width={818} height={1480} className="block h-auto w-full rounded-[24px]" />
    </div>
  )
}

function Hero() {
  return (
    <section
      id="top"
      data-level="0"
      className="mx-auto grid max-w-[1200px] gap-14 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:pb-20 lg:pt-14"
    >
      <div>
        <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-paper px-4 py-1.5 text-[14px] font-semibold">
          <span className="size-2 rounded-full bg-win" aria-hidden="true" />
          {hero.status}
        </p>
        <h1 className="mt-8 font-display text-[clamp(2.9rem,7.4vw,5.4rem)] font-extrabold leading-[0.94] tracking-[-0.045em]">
          Clément
          <br />
          Piquenet
        </h1>
        <p className="mt-8 max-w-[33rem] text-[clamp(1.15rem,1.7vw,1.35rem)] leading-relaxed text-ink/85">{hero.lead}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#pikool" className="rounded-full bg-ink px-6 py-3.5 font-semibold text-white hover:bg-violet-ink">
            Voir mes projets
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="rounded-full border-2 border-ink px-6 py-3 font-semibold hover:bg-paper"
          >
            M’écrire
          </a>
        </div>
      </div>

      <figure className="on-dark relative aspect-[1/1.02] w-full overflow-hidden rounded-[36px] bg-gradient-to-b from-[#4b288c] via-[#2c1755] to-night">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: 'radial-gradient(60% 45% at 50% 38%, rgba(154,116,255,0.35), transparent 70%)' }}
        />
        <HeroPhone
          src="/img/hero-question.webp"
          alt="Pikool : une question de niveau 5 sur le film Taxi Driver, avec son compte à rebours."
          className="right-[7%] top-[13%] w-[40%] rotate-[7deg]"
        />
        <HeroPhone
          src="/img/hero-niveaux.webp"
          alt="Pikool : le joueur choisit son niveau sur le thème des films cultes, de 1 Facile à 10 Légende."
          className="left-[9%] top-[7%] z-10 w-[46%] -rotate-[3deg]"
        />
        <figcaption className="absolute bottom-5 left-5 right-5 z-20 flex items-center gap-3 rounded-[18px] bg-white/95 px-4 py-3 text-ink shadow-lg sm:bottom-6 sm:left-6 sm:right-auto">
          <img src="/img/pikool-logo.webp" alt="" width={112} height={84} className="h-7 w-auto" />
          <span className="text-[14px] leading-snug">
            <strong className="block">Pikool, mon app de quiz</strong>
            <span className="text-muted">6{'\u202f'}570 questions, sur Google Play</span>
          </span>
        </figcaption>
      </figure>
    </section>
  )
}

function Sommaire() {
  return (
    <section aria-labelledby="sommaire-titre" className="mx-auto max-w-[1200px] px-5 pb-20 sm:px-8 lg:pb-24">
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr] lg:items-end">
        <h2 id="sommaire-titre" className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold leading-tight tracking-[-0.02em]">
          Quel est ton niveau sur Clément{'\u202f'}?
        </h2>
        <p className="leading-relaxed text-muted lg:justify-self-end lg:text-right">{hero.rules}</p>
      </div>
      <nav aria-label="Sommaire" className="mt-8">
        <ol className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {levels.map((l, i) => (
            <li key={l.n}>
              <a
                href={`#${l.id}`}
                className="level-tile flex h-full min-h-[112px] flex-col justify-between rounded-[18px] p-4"
                style={{ background: l.color, color: l.on, '--i': i }}
              >
                <span className="flex items-baseline gap-2">
                  <span className="font-display text-[22px] font-bold tabular-nums">{l.n}</span>
                  <span className="text-[14px] font-semibold opacity-80">{l.name}</span>
                </span>
                <span className="mt-5 font-semibold leading-tight">{l.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </section>
  )
}

function Contact({ answers }) {
  return (
    <div className="on-dark relative overflow-hidden rounded-[34px] bg-night px-6 py-12 text-white sm:px-12 sm:py-16">
      <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="text-[17px] text-white/75" aria-live="polite">
            {scoreText(answers)}
          </p>
          <h3 className="mt-4 font-display text-[clamp(2.2rem,5.4vw,4rem)] font-bold leading-[1] tracking-[-0.03em]">
            On en parle ?
          </h3>
          <p className="mt-5 max-w-[32rem] text-[18px] leading-relaxed text-white/75">
            Le plus simple : un email, ou un message sur LinkedIn.
          </p>
          <a
            href={`mailto:${contact.email}`}
            className="mt-10 inline-block font-display text-[clamp(1rem,3vw,2rem)] font-semibold underline decoration-[3px] underline-offset-[10px] hover:text-violet"
            style={{ textDecorationColor: levels[9].color }}
          >
            {contact.email.split('@')[0]}
            <wbr />@{contact.email.split('@')[1]}
          </a>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-semibold">
            <a href={contact.linkedin} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
              Mon profil LinkedIn
            </a>
            <a href={contact.github} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
              Mon GitHub
            </a>
          </div>
        </div>
        <div aria-hidden="true" className="w-full max-w-[200px]">
          <p className="text-[13px] text-white/55">Tes bonnes réponses</p>
          <ol className="mt-3 flex flex-col gap-[5px]">
            {levels.map((l) => {
              const good = answers[l.n] === l.correct
              return (
                <li key={l.n} className="flex items-center gap-3">
                  <span className="w-5 text-right font-display text-[11px] font-semibold text-white/50 tabular-nums">{l.n}</span>
                  <span
                    className="h-[12px] flex-1 rounded-[5px] transition-opacity duration-500"
                    style={{ background: l.color, opacity: good ? 1 : 0.18 }}
                  />
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [answers, setAnswers] = useState({})
  const current = useCurrentLevel()
  const good = levels.filter((l) => answers[l.n] === l.correct).length

  return (
    <>
      <a
        href="#en-bref"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Aller au contenu
      </a>
      <Header current={current} good={good} />
      <main>
        <Hero />
        <Sommaire />
        {levels.map((l) => {
          const c = content[l.n]
          return (
            <div key={l.n} data-level={l.n}>
              <LevelSection
                level={l}
                picked={answers[l.n]}
                onPick={(i) => setAnswers((a) => ({ ...a, [l.n]: i }))}
                lede={c?.lede}
              >
                {c ? <c.Comp level={l} /> : <Contact answers={answers} />}
              </LevelSection>
            </div>
          )
        })}
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-5 py-8 text-[14px] text-muted sm:px-8">
          <p>Conçu et codé par Clément Piquenet, avec Claude.</p>
          <a href="https://github.com/Clempiq/portfolio" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-ink">
            Code source sur GitHub
          </a>
        </div>
      </footer>
    </>
  )
}
