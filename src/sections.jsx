import { CaseStudy, ExtLink, PhoneFrame, BrowserFrame } from './ui.jsx'
import { enBref, parcours, pikool, filIa, revisions, songe, methode, ia, competences, langue } from './data.js'

export function EnBref({ level }) {
  return (
    <div className="grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
      <dl className="divide-y divide-line border-y border-line">
        {enBref.facts.map((f) => (
          <div key={f.k} className="grid gap-1 py-5 sm:grid-cols-[150px_1fr] sm:gap-6">
            <dt className="font-semibold">{f.k}</dt>
            <dd className="text-muted">{f.v}</dd>
          </div>
        ))}
      </dl>
      <div>
        <h3 className="font-display text-xl font-semibold">Ce que j’apporte</h3>
        <ul className="mt-6 space-y-7">
          {enBref.strengths.map((s) => (
            <li key={s.t} className="grid grid-cols-[4px_1fr] gap-5">
              <span className="rounded-full" style={{ background: level.color }} aria-hidden="true" />
              <div>
                <p className="font-semibold">{s.t}</p>
                <p className="mt-1 leading-relaxed text-muted">{s.d}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function Parcours({ level }) {
  return (
    <ol className="relative grid gap-10 md:grid-cols-4 md:gap-8">
      <span className="absolute bottom-2 left-[7px] top-2 w-[2px] bg-line md:bottom-auto md:left-0 md:right-0 md:top-[7px] md:h-[2px] md:w-auto" aria-hidden="true" />
      {parcours.map((p) => (
        <li key={p.title} className="relative pl-10 md:pl-0 md:pt-10">
          <span
            className="absolute left-0 top-1 size-4 rounded-full border-[3px] border-page md:top-0"
            style={{ background: level.color, boxShadow: `0 0 0 2px ${level.color}` }}
            aria-hidden="true"
          />
          <p className="text-[14px] font-semibold text-muted">{p.when}</p>
          <h3 className="mt-1.5 font-display text-[19px] font-semibold leading-snug">{p.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{p.d}</p>
        </li>
      ))}
    </ol>
  )
}

export function Pikool({ level }) {
  return (
    <div className="grid gap-14 lg:grid-cols-[1fr_minmax(0,540px)] lg:gap-16">
      <div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8">
          {pikool.stats.map((s) => (
            <div key={s.l} className="flex flex-col-reverse justify-end border-l-[3px] pl-4" style={{ borderColor: level.color }}>
              <dt className="mt-2 text-[14px] leading-snug text-muted">{s.l}</dt>
              <dd className="whitespace-nowrap font-display text-[clamp(1.7rem,3.2vw,2.4rem)] font-bold leading-none tabular-nums">{s.v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 rounded-[16px] border border-line bg-paper px-5 py-4 leading-relaxed">{pikool.role}</p>
        <div className="mt-10">
          <CaseStudy data={pikool} color={level.color} />
        </div>
        <ExtLink href={pikool.url} className="mt-9">
          Voir Pikool sur Google Play
        </ExtLink>
      </div>
      <div className="on-dark relative overflow-hidden rounded-[32px] bg-gradient-to-b from-[#4b288c] via-[#2a1650] to-night px-6 pb-10 pt-10 sm:px-10 lg:sticky lg:top-28 lg:self-start">
        <p className="text-center font-display text-[15px] font-semibold text-white/85">Choisis ton niveau, réponds, empoche les points.</p>
        <div className="mt-8 flex items-start justify-center gap-4 sm:gap-6">
          <PhoneFrame
            src="/img/pikool-niveaux.webp"
            width={421}
            height={762}
            alt="Écran de Pikool : le joueur choisit son niveau, de 1 Facile à 10 Légende, sur le thème des films cultes."
            className="w-[47%] max-w-[230px] ring-1 ring-white/15"
          />
          <PhoneFrame
            src="/img/pikool-question.webp"
            width={421}
            height={762}
            alt="Écran de Pikool : une question de niveau 5 sur Taxi Driver, avec son compte à rebours."
            className="mt-14 w-[47%] max-w-[230px] ring-1 ring-white/15"
          />
        </div>
      </div>
    </div>
  )
}

export function FilIa({ level }) {
  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_1fr] lg:items-center lg:gap-16">
      <BrowserFrame
        src="/img/le-fil-ia.webp"
        url="le-fil-ia.vercel.app"
        alt="Page d’accueil du Fil IA : l’édition du dimanche 13 décembre 2026, avec son résumé et ses filtres par thème."
      />
      <div>
        <p className="text-[19px] leading-relaxed">{filIa.pitch}</p>
        <div className="mt-9">
          <CaseStudy data={filIa} color={level.color} />
        </div>
        <ExtLink href={filIa.url} className="mt-9">
          Lire la dernière édition
        </ExtLink>
      </div>
    </div>
  )
}

export function Revisions({ level }) {
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_minmax(0,1.3fr)] lg:items-center lg:gap-16">
      <div className="lg:order-1">
        <p className="text-[19px] leading-relaxed">{revisions.pitch}</p>
        <div className="mt-9">
          <CaseStudy data={revisions} color={level.color} />
        </div>
        <ExtLink href={revisions.url} className="mt-9">
          Ouvrir le site
        </ExtLink>
      </div>
      <div className="relative pb-20 sm:pb-24 lg:order-2">
        <BrowserFrame
          src="/img/revisions-accueil.webp"
          url="eql-amoa33.vercel.app"
          alt="Accueil du site de révision : 25 QCM, 878 questions et 3 modules, avec une recherche et des filtres."
        />
        <img
          src="/img/revisions-question.webp"
          width={718}
          height={512}
          loading="lazy"
          alt="Une question du QCM sur la recette métier : la bonne réponse est validée en vert."
          className="frame-shadow absolute -bottom-2 right-0 w-[62%] rounded-[16px] border border-line sm:right-[-14px] sm:w-[56%]"
        />
      </div>
    </div>
  )
}

export function Songe({ level }) {
  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,460px)_1fr] lg:items-center lg:gap-16">
      <div
        className="flex justify-center rounded-[32px] px-6 py-10 sm:py-12"
        style={{ background: `color-mix(in srgb, ${level.color} 26%, white)` }}
      >
        <PhoneFrame
          src="/img/songe.webp"
          width={486}
          height={926}
          alt="Accueil de Songe en français : trois cartes illustrées, un champ pour son pseudo et le bouton Créer un salon."
          className="w-[72%] max-w-[270px]"
        />
      </div>
      <div>
        <p className="text-[19px] leading-relaxed">{songe.pitch}</p>
        <div className="mt-9">
          <CaseStudy data={songe} color={level.color} />
        </div>
        <ExtLink href={songe.url} className="mt-9">
          Lancer une partie
        </ExtLink>
      </div>
    </div>
  )
}

export function Methode({ level }) {
  return (
    <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {methode.map((m) => (
        <li key={m.t} className="border-t-[3px] pt-6" style={{ borderColor: level.color }}>
          <h3 className="font-display text-[22px] font-semibold">{m.t}</h3>
          <p className="mt-3 leading-relaxed text-muted">{m.d}</p>
        </li>
      ))}
    </ol>
  )
}

export function IA({ level }) {
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
      <p className="text-[clamp(1.3rem,2.2vw,1.7rem)] font-medium leading-[1.45] tracking-[-0.01em]">{ia.intro}</p>
      <ul className="divide-y divide-line border-y border-line">
        {ia.items.map((it) => (
          <li key={it.t} className="grid gap-2 py-6 sm:grid-cols-[190px_1fr] sm:gap-6">
            <p className="flex items-center gap-3 font-semibold">
              <span className="size-2.5 rounded-full" style={{ background: level.color }} aria-hidden="true" />
              {it.t}
            </p>
            <p className="leading-relaxed text-muted">{it.d}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Competences({ level }) {
  return (
    <div>
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {competences.map((g) => (
          <div key={g.t}>
            <h3 className="font-display text-[17px] font-semibold">{g.t}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((it) => (
                <li key={it} className="rounded-full border border-line bg-paper px-3.5 py-1.5 text-[15px]">
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-10 flex items-center gap-3 text-muted">
        <span className="size-2.5 rounded-full" style={{ background: level.color }} aria-hidden="true" />
        {langue}
      </p>
    </div>
  )
}
