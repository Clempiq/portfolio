import { useState } from 'react'
import { levels } from './data.js'

const CX = 160
const CY = 150
const R_OUT = 140
const R_IN = 96
const GAP = 1.6 // degrés entre deux segments

// Du bleu au safran en passant par le violet et le corail, pour éviter un dégradé terne
const COLORS = ['#3346d3', '#4f42d8', '#6d3ed3', '#8d3bc6', '#ae3cae', '#cc4490', '#e2566f', '#ee724f', '#f29337', '#f4b428']

function point(r, deg) {
  const rad = (deg * Math.PI) / 180
  return [CX + r * Math.cos(rad), CY - r * Math.sin(rad)]
}

function segmentPath(i) {
  const span = 180 / 10
  const start = 180 - i * span - GAP / 2
  const end = 180 - (i + 1) * span + GAP / 2
  const [x1, y1] = point(R_OUT, start)
  const [x2, y2] = point(R_OUT, end)
  const [x3, y3] = point(R_IN, end)
  const [x4, y4] = point(R_IN, start)
  return `M${x1} ${y1} A${R_OUT} ${R_OUT} 0 0 1 ${x2} ${y2} L${x3} ${y3} A${R_IN} ${R_IN} 0 0 0 ${x4} ${y4} Z`
}

export default function Gauge() {
  const [level, setLevel] = useState(1)
  const [picked, setPicked] = useState(null)
  const item = levels[level - 1]

  function choose(n) {
    setLevel(n)
    setPicked(null)
  }

  const answered = picked !== null
  const right = answered && picked === item.correct

  return (
    <section aria-labelledby="quiz-title" className="rounded-[28px] bg-white p-6 shadow-[0_1px_0_#d5dbe6] sm:p-8">
      <h2 id="quiz-title" className="text-xl font-bold leading-tight">
        Quel est ton niveau sur Clément ?
      </h2>
      <p className="mt-1 text-[15px] leading-snug text-ardoise">
        Le principe de Pikool, mon app : choisis un niveau de 1 à 10, du plus facile au plus dur.
      </p>

      <div className="relative mx-auto mt-5 max-w-[320px]">
        <svg viewBox="0 0 320 160" className="block w-full" aria-hidden="true">
          {levels.map((_, i) => (
            <path
              key={i}
              d={segmentPath(i)}
              className="seg cursor-pointer"
              fill={i < level ? COLORS[i] : '#e4e8f0'}
              onClick={() => choose(i + 1)}
            />
          ))}
        </svg>
        <p className="absolute inset-x-0 bottom-0 text-center leading-none">
          <span className="block text-[56px] font-extrabold tabular-nums tracking-tight">{level}</span>
          <span className="text-sm text-ardoise">niveau</span>
        </p>
      </div>

      <div role="group" aria-label="Choisir un niveau" className="mt-5 grid grid-cols-10 gap-1">
        {levels.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => choose(i + 1)}
            aria-pressed={level === i + 1}
            aria-label={`Niveau ${i + 1}`}
            className={`h-9 rounded-md text-sm font-semibold tabular-nums transition-colors ${
              level === i + 1 ? 'bg-encre text-white' : 'bg-brume text-encre hover:bg-trait'
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <div className="mt-6 min-h-[188px]" aria-live="polite">
        <p className="text-lg font-semibold leading-snug">{item.q}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {item.choices.map((c, i) => {
            const isPicked = picked === i
            const isRight = answered && i === item.correct
            return (
              <button
                key={c}
                type="button"
                disabled={answered}
                onClick={() => setPicked(i)}
                className={`rounded-full border-2 px-4 py-2 text-[15px] font-semibold transition-colors disabled:cursor-default ${
                  isRight
                    ? 'border-indigo bg-indigo text-white'
                    : isPicked
                      ? 'border-ardoise bg-white text-ardoise line-through'
                      : 'border-encre bg-white text-encre hover:bg-brume'
                }`}
              >
                {c}
              </button>
            )
          })}
        </div>
        {answered && (
          <div className="reveal mt-4">
            <p className="text-[15px] leading-relaxed">
              <strong>{right ? 'Bien vu.' : 'Raté.'}</strong> {item.a}
            </p>
            {level < 10 ? (
              <button
                type="button"
                onClick={() => choose(level + 1)}
                className="mt-3 text-[15px] font-semibold text-indigo underline decoration-2 underline-offset-4"
              >
                Passer au niveau {level + 1}
              </button>
            ) : (
              <p className="mt-3 text-[15px] font-semibold">Tu as fait le tour. La suite se passe en entretien.</p>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
