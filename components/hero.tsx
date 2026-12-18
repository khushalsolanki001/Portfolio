'use client'

import { useEffect, useState } from 'react'
import { MoveUpRight } from 'lucide-react'
import './hero.css'

const STATS = [
  { value: '3', suffix: '', label: 'Role-specific CVs' },
  { value: '89', suffix: '', label: 'Screens in UniFlow ERP' },
  { value: '#2', suffix: '', label: 'Ethereum Challenge · GameDev.js 2026' },
]

const SCRIPT = [
  { cmd: 'whoami', out: 'khushal solanki' },
  { cmd: 'cat role.txt', out: 'ai-native builder / software developer' },
  { cmd: 'ship --product openkhata', out: 'offline-first · android / web / windows' },
  { cmd: './prototype --status', out: 'idea → working software' },
  { cmd: './collab --status', out: 'open to collaborations' },
]

type TermLine = { t: 'cmd' | 'out'; text: string }

const STATIC_LINES: TermLine[] = [
  { t: 'cmd', text: SCRIPT[0].cmd }, { t: 'out', text: SCRIPT[0].out },
  { t: 'cmd', text: SCRIPT[1].cmd }, { t: 'out', text: SCRIPT[1].out },
]

const clockFormat = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' })

// Live local time. Renders a placeholder until mounted so server and client markup match.
function Clock() {
  const [time, setTime] = useState('--:--:--')
  useEffect(() => {
    const tick = () => setTime(clockFormat.format(new Date()))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return <time>{time}</time>
}

function Terminal({ animate }: { animate: boolean }) {
  const [lines, setLines] = useState<TermLine[]>(STATIC_LINES)

  useEffect(() => {
    if (!animate) {
      setLines(STATIC_LINES)
      return
    }
    let dead = false
    const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
    setLines([])
    ;(async () => {
      await sleep(2000)
      for (let i = 0; !dead; i++) {
        const step = SCRIPT[i % SCRIPT.length]
        setLines((prev) => [...prev.slice(-4), { t: 'cmd', text: '' }])
        for (let c = 1; c <= step.cmd.length && !dead; c++) {
          await sleep(55)
          setLines((prev) => [...prev.slice(0, -1), { t: 'cmd', text: step.cmd.slice(0, c) }])
        }
        await sleep(380)
        if (dead) return
        setLines((prev) => [...prev, { t: 'out', text: step.out }])
        await sleep(1800)
      }
    })()
    return () => { dead = true }
  }, [animate])

  return (
    <div className="hero-term" aria-hidden="true">
      <div className="term-bar"><i /><i /><i /><span>khushal@in:~</span></div>
      <div className="term-body">
        {lines.map((line, i) => (
          <div key={i} className={`term-line ${line.t}`}>
            {line.text}
            {i === lines.length - 1 && <span className="caret" />}
          </div>
        ))}
      </div>
    </div>
  )
}

export function Hero({ motion }: { motion: boolean }) {
  const [animate, setAnimate] = useState(false)

  // Terminal typing runs only when the site toggle is on and the OS does not ask for reduced motion.
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setAnimate(motion && !query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [motion])

  return (
    <section className="hero" id="top">
      <div className="hero-inner">
        <div className="hero-kicker">
        <span className="red-dot" /> Bhavnagar, Gujarat, India <span className="slash">/</span> <Clock /> IST <span className="slash">/</span> Open to opportunities
        </div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">AI-Native Builder · Product Developer</p>
            <h1>
              <span className="mask"><span>IDEAS INTO</span></span>
              <span className="mask"><span className="accent">WORKING</span></span>
              <span className="mask"><span>PRODUCTS<span className="red-dot large" /></span></span>
            </h1>
            <p className="hero-intro">I use AI-assisted workflows to prototype quickly, build across web, mobile, desktop, and games, and turn practical ideas into shipped software.</p>
            <div className="hero-links">
              <a className="button-primary" href="#work">Explore selected work <MoveUpRight size={16} /></a>
              <a className="text-link" href="#about">Meet the builder <span>↘</span></a>
            </div>
          </div>

          <div className="hero-stage">
            <div className="hero-art">
              <img
                className="hero-photo"
                src="/hero-visual.jpg"
                alt="Abstract obsidian and crimson geometric monolith artwork"
              />
              <div className="hud" aria-hidden="true">
                <span className="bk tl" />
                <span className="bk tr" />
                <span className="bk bl" />
                <span className="bk br" />
                <span className="hud-id">KHUSHAL // SYS</span>
                <span className="hud-geo">21.76°N 72.15°E</span>
                <span className="scan" />
              </div>
              <div className="hero-art-label">IDEA<br />/ PROTOTYPE<br />/ PRODUCT</div>
            </div>
            <Terminal animate={animate} />
          </div>
        </div>

        <ul className="hero-stats">
          {STATS.map((stat) => {
            const content = (
              <>
                <strong>{stat.value}<span>{stat.suffix}</span></strong>
              <small>{stat.label}</small>
              </>
            )
            return (
              <li key={stat.label}>
                <div>{content}</div>
              </li>
            )
          })}
        </ul>

          <div className="hero-bottom"><span>Scroll to explore</span><span className="scroll-line" /><span>Portfolio · 2026</span></div>
      </div>
    </section>
  )
}
