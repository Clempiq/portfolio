import Gauge from './Gauge.jsx'
import { contact, pikool, projects, path } from './data.js'

function Case({ problem, decisions, result }) {
  return (
    <div className="grid gap-8 md:grid-cols-[1fr_1.4fr_1fr]">
      <div>
        <h4 className="font-bold">Le problème</h4>
        <p className="mt-2 leading-relaxed text-ardoise">{problem}</p>
      </div>
      <div>
        <h4 className="font-bold">Mes décisions</h4>
        <ul className="mt-2 space-y-2 leading-relaxed text-ardoise">
          {decisions.map((d) => (
            <li key={d} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-indigo">
              {d}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="font-bold">Le résultat</h4>
        <p className="mt-2 leading-relaxed text-ardoise">{result}</p>
      </div>
    </div>
  )
}

function ExtLink({ href, children, className = '' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`font-semibold text-indigo underline decoration-2 underline-offset-4 hover:decoration-safran ${className}`}
    >
      {children}
    </a>
  )
}

export default function App() {
  return (
    <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
      <header className="flex items-center justify-between py-6">
        <a href="#top" className="font-bold">Clément Piquenet</a>
        <nav aria-label="Liens externes" className="flex gap-5 text-[15px] font-semibold">
          <a href={contact.linkedin} target="_blank" rel="noreferrer" className="hover:text-indigo">LinkedIn</a>
          <a href={contact.github} target="_blank" rel="noreferrer" className="hover:text-indigo">GitHub</a>
        </nav>
      </header>

      <main id="top">
        <section className="grid items-start gap-10 pb-20 pt-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:pt-14">
          <div className="lg:pt-6">
            <h1 className="text-[clamp(2.6rem,7vw,5.2rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
              Product Owner, passé par la salle, le code et le design.
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ardoise sm:text-xl">
              Sept ans en restauration, deux ans à coder en React et à dessiner des interfaces, une app sur le Play
              Store. Je veux maintenant décider quoi construire, et pourquoi.
            </p>
            <p className="mt-6 max-w-[34rem] border-l-4 border-safran pl-4 leading-relaxed">
              Je cherche un contrat de professionnalisation de 12 mois à partir de fin janvier 2027, comme Product
              Owner ou consultant AMOA, à Orléans ou en Île-de-France.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projets" className="rounded-full bg-encre px-6 py-3 font-semibold text-white hover:bg-indigo">
                Voir mes projets
              </a>
              <a href={`mailto:${contact.email}`} className="rounded-full border-2 border-encre px-6 py-3 font-semibold hover:bg-white">
                M’écrire
              </a>
            </div>
          </div>
          <Gauge />
        </section>

        <section id="projets" aria-labelledby="projets-title" className="border-t-2 border-encre pt-12">
          <h2 id="projets-title" className="text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-[-0.03em]">
            Ce que j’ai construit
          </h2>
          <p className="mt-3 max-w-[38rem] leading-relaxed text-ardoise">
            Pour chaque projet : le problème de départ, les décisions que j’ai prises et ce que ça a donné.
          </p>

          <article className="mt-12 rounded-[28px] bg-white p-6 sm:p-10">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h3 className="text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">{pikool.name}</h3>
              <ExtLink href={pikool.url}>{pikool.urlLabel}</ExtLink>
            </div>
            <p className="mt-3 max-w-[40rem] text-lg leading-relaxed">{pikool.pitch}</p>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-trait py-6 md:grid-cols-4">
              {pikool.stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-sm text-ardoise">{s.label}</dt>
                  <dd className="mt-1 text-3xl font-extrabold tabular-nums tracking-tight sm:text-4xl">{s.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8">
              <Case {...pikool} />
            </div>
          </article>

          <div className="mt-6">
            {projects.map((p) => (
              <article key={p.name} className="grid gap-6 border-b border-trait py-10 lg:grid-cols-[280px_1fr] lg:gap-12">
                <div>
                  <h3 className="text-2xl font-extrabold tracking-[-0.02em]">{p.name}</h3>
                  <p className="mt-2 leading-relaxed">{p.pitch}</p>
                  <ExtLink href={p.url} className="mt-3 inline-block">{p.urlLabel}</ExtLink>
                </div>
                <Case {...p} />
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="parcours-title" className="py-20">
          <h2 id="parcours-title" className="text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-[-0.03em]">
            Mon parcours
          </h2>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-[20px] bg-trait md:grid-cols-4">
            {path.map((step) => (
              <li key={step.what} className="bg-brume p-6 md:bg-white">
                <p className="text-sm font-semibold text-indigo">{step.when}</p>
                <p className="mt-2 text-lg font-bold leading-snug">{step.what}</p>
                <p className="mt-2 leading-relaxed text-ardoise">{step.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="contact-title" className="rounded-[28px] bg-encre px-6 py-14 text-white sm:px-12">
          <h2 id="contact-title" className="text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-[-0.03em]">
            On en parle ?
          </h2>
          <p className="mt-3 max-w-[36rem] text-lg leading-relaxed text-[#c9d0de]">
            Le plus simple est un email, ou un message sur LinkedIn.
          </p>
          <a
            href={`mailto:${contact.email}`}
            className="mt-8 inline-block break-all text-[clamp(1.3rem,3.4vw,2.4rem)] font-bold underline decoration-safran decoration-4 underline-offset-8 hover:text-safran"
          >
            {contact.email}
          </a>
          <p className="mt-8">
            <a href={contact.linkedin} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4 hover:text-safran">
              Mon profil LinkedIn
            </a>
          </p>
        </section>
      </main>

      <footer className="py-10 text-sm text-ardoise">
        Site conçu par Clément Piquenet et codé avec Claude, en React et Tailwind.{' '}
        <a href="https://github.com/Clempiq/portfolio" target="_blank" rel="noreferrer" className="underline underline-offset-4">
          Voir le code source
        </a>
      </footer>
    </div>
  )
}
