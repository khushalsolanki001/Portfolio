'use client'

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, ChevronLeft, ChevronRight, MoveUpRight } from 'lucide-react'
import { ProjectShot } from '@/components/project-shot'
import { SignalCompare } from '@/components/signal-compare'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { EMAIL, SOCIALS, allProjects, featuredProjects, focusAreas, marqueeWords, processSteps, toolGroups } from '@/lib/content'
import { useSmoothScroll } from '@/lib/use-smooth-scroll'
import { Hero } from './hero'
import { RandomLetterSwap } from '@/components/ui/random-letter-swap'

gsap.registerPlugin(ScrollTrigger)

// One line of a headline, wrapped so it can slide up out of a mask.
function Line({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className="mask"><span className={className}>{children}</span></span>
}

function Words({ text }: { text: string }) {
  return <>{text.split(' ').map((word, i) => <span key={i}><span className="w">{word}</span>{' '}</span>)}</>
}

function FeaturedFrame({ project }: { project: (typeof featuredProjects)[number] }) {
  const screens = project.gallery && project.gallery.length > 0 ? project.gallery : project.image ? [project.image] : []
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)
  const hasGif = project.image?.toLowerCase().endsWith('.gif') ?? false
  const autoAdvance = !hasGif && screens.length > 1
  const activeSrc = screens[slide] ?? project.image

  useEffect(() => {
    if (!autoAdvance || paused) return
    const id = setInterval(() => {
      setSlide((i) => (i + 1) % screens.length)
    }, 2000)
    return () => clearInterval(id)
  }, [autoAdvance, paused, screens.length])

  const prev = () => setSlide((i) => (i - 1 + screens.length) % screens.length)
  const next = () => setSlide((i) => (i + 1) % screens.length)

  return (
    <div
      className="app-frame"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="app-bar">
        <div className="app-dots" aria-hidden="true"><i /><i /><i /></div>
        {screens.length > 1 && (
          <div className="app-bar-nav">
            <button type="button" className="app-bar-btn" onClick={prev} aria-label={`Previous ${project.title} screen`}>
              <ChevronLeft size={13} />
            </button>
            <span className="app-bar-count">0{slide + 1} / 0{screens.length}</span>
            <button type="button" className="app-bar-btn" onClick={next} aria-label={`Next ${project.title} screen`}>
              <ChevronRight size={13} />
            </button>
          </div>
        )}
      </div>
      <div className="app-shot"><ProjectShot project={project} src={activeSrc} /></div>
    </div>
  )
}

export function Portfolio() {
  const shellRef = useRef<HTMLElement>(null)
  const [motion, setMotion] = useState(true)

  useSmoothScroll(motion)

  useLayoutEffect(() => {
    const root = shellRef.current
    if (!root) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!motion || reduced) return

    // Marquee speed follows scroll velocity and eases back to its idle speed.
    let loop: gsap.core.Tween | null = null
    const decay = () => {
      if (!loop) return
      const current = loop.timeScale()
      const idle = current < 0 ? -1 : 1
      loop.timeScale(current + (idle - current) * 0.06)
    }
    gsap.ticker.add(decay)

    const ctx = gsap.context(() => {
      // Hero: one orchestrated entrance.
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.site-header', { y: -24, opacity: 0, duration: 0.8, clearProps: 'transform,opacity' })
        .from('.hero-kicker, .hero-copy .eyebrow', { y: 16, opacity: 0, duration: 0.6, stagger: 0.08 }, '-=0.5')
        .from('.hero h1 .mask > span', { yPercent: 115, duration: 1.1, stagger: 0.12, ease: 'power4.out' }, '-=0.4')
        .fromTo('.hero-art', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power4.inOut' }, '<0.1')
        .from('.hero-art .hero-photo', { scale: 1.18, duration: 1.6, ease: 'power3.out' }, '<')
        .from('.hero-intro, .hero-links, .hero-bottom', { y: 22, opacity: 0, duration: 0.7, stagger: 0.1 }, '-=0.8')

      // Hero parallax on the way out.
      const heroScrub = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
      gsap.to('.hero-copy', { y: -60, opacity: 0.2, ease: 'none', scrollTrigger: heroScrub })
      gsap.to('.hero-art', { y: -90, ease: 'none', scrollTrigger: heroScrub })
      gsap.to('.hero-photo', { yPercent: -8, ease: 'none', scrollTrigger: heroScrub })

      gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })

      // Headlines slide up out of a mask.
      gsap.utils.toArray<HTMLElement>('[data-lines]').forEach((el) => {
        gsap.from(el.querySelectorAll('.mask > span'), {
          yPercent: 110, duration: 1.05, stagger: 0.09, ease: 'power4.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        })
      })

      // Body copy and rows reveal in batches.
      gsap.set('[data-reveal]', { opacity: 0, y: 26 })
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 90%', once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, stagger: 0.09, ease: 'power3.out', overwrite: true }),
      })

      // About: the statement lights up word by word as you scroll.
      gsap.fromTo('.statement-title .w', { opacity: 0.14 }, {
        opacity: 1, stagger: 0.1, ease: 'none',
        scrollTrigger: { trigger: '.statement-title', start: 'top 78%', end: 'bottom 45%', scrub: true },
      })

      // Experience: rules draw in, then the text follows.
      gsap.utils.toArray<HTMLElement>('.timeline-item').forEach((item) => {
        gsap.timeline({ scrollTrigger: { trigger: item, start: 'top 88%' } })
          .from(item.querySelector('.rule'), { scaleX: 0, transformOrigin: 'left', duration: 1, ease: 'power3.inOut' })
          .from(item.querySelectorAll(':scope > :not(.rule)'), { y: 20, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' }, '<0.2')
      })

      // Tools: marquee reacts to scroll velocity.
      loop = gsap.to('.marquee-track', { xPercent: -50, ease: 'none', duration: 32, repeat: -1 })
      ScrollTrigger.create({
        start: 0, end: 'max',
        onUpdate: (self) => loop?.timeScale(self.direction * (1 + Math.min(Math.abs(self.getVelocity()) / 220, 9))),
      })

      // Process: the line fills and each step lights up as it is reached.
      gsap.to('.steps-fill', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 70%', end: 'bottom 65%', scrub: true } })
      gsap.utils.toArray<HTMLElement>('.step').forEach((step) => {
        ScrollTrigger.create({
          trigger: step, start: 'top 68%',
          onEnter: () => step.classList.add('on'),
          onLeaveBack: () => step.classList.remove('on'),
        })
      })
    }, root)

    // Selected work: panels stack, earlier ones recede. Desktop only.
    const mm = gsap.matchMedia(root)
    mm.add('(min-width: 801px)', () => {
      const panels = gsap.utils.toArray<HTMLElement>('.project-panel')
      panels.forEach((panel, i) => {
        const inner = panel.querySelector('.panel-inner')
        const next = panels[i + 1]
        if (next) {
          gsap.to(inner, { scale: 0.92, opacity: 0.25, ease: 'none', scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: true } })
        }
      })
    })

    document.fonts?.ready.then(() => ScrollTrigger.refresh())

    return () => {
      mm.revert()
      ctx.revert()
      gsap.ticker.remove(decay)
    }
  }, [motion])

  return (
    <main ref={shellRef} className={motion ? 'site-shell motion-on' : 'site-shell'}>
      <div className="grain" aria-hidden="true" />
      <div className="progress" aria-hidden="true" />
      <SiteHeader page="home" motion={motion} onToggleMotion={() => setMotion(!motion)} />

      <Hero motion={motion} />

      <div id="about">
        <section className="statement-section"><div className="section-wrap statement-inner">
        <p className="section-index">01 / THE APPROACH</p>
          <h2 className="display-2 statement-title" aria-label="From first idea to useful software.">
            <span className="line"><Words text="From first idea" /></span>
            <span className="line accent"><Words text="to useful" /></span>
            <span className="line"><Words text="software." /></span>
          </h2>
          <p className="statement-copy" data-reveal>I use AI tools as part of a practical product workflow: explore the problem, prototype the experience, then build and validate software people can use.</p>
          <a href="#cvs" className="circle-link" data-reveal>Choose a CV <ArrowUpRight size={21} /></a>
        </div></section>

        <section className="about-section section-wrap" id="experience">
          <div className="about-top">
            <p className="section-index">02 / EXPERIENCE &amp; EDUCATION</p>
            <h2 className="display-3" data-lines><Line>Build, test,</Line><Line>learn, <span className="accent">repeat.</span></Line></h2>
            <p className="about-copy" data-reveal>AI-native builder and MCA student based in Bhavnagar, Gujarat. I work across software development, quality assurance, and decentralized AI infrastructure.</p>
          </div>
          <div className="timeline">
            <div className="timeline-item"><i className="rule" /><span>Nov 2026 — Present</span><div><h3>QA Testing Intern</h3><p>WebEarl Technologies Pvt. Ltd.</p><small>Testing web, mobile, and game applications; writing test cases and reporting functional, UI, validation, and usability defects.</small></div></div>
            <div className="timeline-item"><i className="rule" /><span>Dec 2025 — Mar 2026</span><div><h3>Freelance Software Developer</h3><p>OpenKhata · Billing &amp; Inventory SaaS</p><small>Built an offline-first cross-platform application with local storage, cloud sync, GST billing, and printing workflows.</small></div></div>
            <div className="timeline-item"><i className="rule" /><span>Apr — Nov 2025</span><div><h3>Node Operator · Decentralized AI</h3><p>Gensyn AI</p><small>Operated Linux, Python, and Docker testnet environments; monitored uptime and resolved deployment, memory, and networking issues.</small></div></div>
            <div className="timeline-item"><i className="rule" /><span>Jul 2025 — Jul 2027</span><div><h3>Master of Computer Applications · In progress</h3><p>Noble University, Junagadh</p><small>Previously completed a BCA at Maharaja Krishnakumarsinhji Bhavnagar University (Jun 2022 — Jun 2025).</small></div></div>
          </div>
        </section>
      </div>

      <section className="work-section" id="work">
        <div className="section-wrap">
          <div className="section-heading">
            <p className="section-index">03 / SELECTED WORK</p>
            <h2 className="display-2" data-lines><Line>Selected</Line><Line className="accent">work.</Line></h2>
            <p className="section-note" data-reveal>Products and experiments built across mobile, web, desktop, games, and Web3.</p>
          </div>
        </div>
        <div className="work-stack">
          {featuredProjects.map((project, index) => (
            <article className="project-panel" key={project.title}>
              <div className="panel-inner">
                <div className="panel-copy">
                  <div className="panel-top"><span className="panel-count">0{index + 1} / 0{featuredProjects.length}</span><span className="project-year">{project.year}</span></div>
                  <p className="project-category">{project.category}</p>
                  <h3 className="panel-title" data-lines><Line>{project.title}</Line></h3>
                  <p className="project-description">{project.description}</p>
                  {project.tools.length > 0 && <div className="tool-row">{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>}
                  {project.source && <a className="button-primary panel-link" href={project.source} target="_blank" rel="noreferrer">View source <MoveUpRight size={16} /></a>}
                </div>
                <div className={`panel-art ${project.tone}`}>
                  <FeaturedFrame project={project} />
                  {project.source && <a className="project-open" href={project.source} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} source`}><ArrowUpRight size={22} /></a>}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="section-wrap">
          <div className="work-more">
            <h3 className="work-more-title">There&apos;s more in the archive.</h3>
            <Link className="button-primary" href="/projects">View all {allProjects.length} projects <MoveUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="tools-section" id="tools">
        <div className="section-wrap">
          <div className="section-heading">
            <p className="section-index">04 / TOOLS</p>
            <h2 className="display-2" data-lines><Line>The</Line><Line className="accent">toolkit.</Line></h2>
            <p className="section-note" data-reveal>What I reach for when I test, monitor, investigate, and build.</p>
          </div>
        </div>
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div className="marquee-half" key={copy}>{marqueeWords.map((word) => <span className="marquee-item" key={word}>{word}<span className="red-dot large" /></span>)}</div>
            ))}
          </div>
        </div>
        <div className="section-wrap">
          <div className="tool-groups">
            {toolGroups.map((group) => (
              <div className="tool-group" key={group.label} data-reveal>
                <h3>{group.label}</h3>
                <div className="tool-chips">{group.items.map((item) => <span className="tool-chip" key={item}>{item}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="process-section" id="process">
        <div className="section-wrap">
          <div className="compare-block">
            <div className="compare-text">
              <p className="section-index">05 / ITERATE</p>
              <h2 className="display-2" data-lines><Line>Prototype.</Line><Line className="accent">Then polish.</Line></h2>
              <p className="compare-copy" data-reveal>A useful prototype makes the next product decision easier. I move from an idea to a working flow, then validate it and improve what matters.</p>
              <p className="compare-meta" data-reveal>IDEA · WORKING DEMO · VALIDATED PRODUCT</p>
            </div>
            <SignalCompare animate={motion} />
          </div>

          <div className="craft">
            <div className="craft-head">
              <p className="section-index">Behind the craft</p>
              <h2 className="display-3 craft-title" data-lines><Line>Ideas need tools.</Line><Line className="accent">Products need care.</Line></h2>
              <p className="about-copy" data-reveal>I&apos;m Khushal, an AI-native builder and MCA student in Bhavnagar. I use AI coding tools to speed up discovery and iteration while building and validating products across multiple platforms.</p>
            </div>
            <div className="craft-grid">
              <div className="craft-col" data-reveal>
                <h3 className="col-title">Languages &amp; platforms</h3>
                <div className="certs">{['Dart · JavaScript · Python · SQL', 'Flutter · Phaser · Node.js · Express', 'Supabase · PostgreSQL · SQLite'].map((item) => <div className="cert" key={item}><span>{item}</span></div>)}</div>
                <h3 className="col-title focus-title">Focus areas</h3>
                <div className="tool-row">{focusAreas.map((area) => <span key={area}>{area}</span>)}</div>
              </div>
              <div className="craft-col" data-reveal>
                <h3 className="col-title">From idea to release</h3>
                <div className="steps">
                  <i className="steps-fill" />
                  {processSteps.map((step, index) => (
                    <div className="step" key={step.title}>
                      <span className="step-num">0{index + 1}</span><span className="step-dot" />
                      <div><h4>{step.title}</h4><p>{step.text}</p></div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="quote-card" data-reveal>
                <span className="quote-mark" aria-hidden="true">“</span>
                <blockquote>Build quickly. <span className="soft">Make every iteration count.</span></blockquote>
                <div className="signature">Khushal Solanki</div>
                <a className="quote-cta" href="#contact">Let&apos;s make something useful <ArrowUpRight size={16} /></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="cvs"><div className="section-wrap contact-inner">
        <p className="section-index">06 / ROLE-SPECIFIC CVS</p>
        <h2 className="display-2" data-lines><Line>Pick the right</Line><Line><span className="accent">starting point.</span></Line></h2>
        <div className="cv-grid">
          <a className="cv-card" href="/resumes/Khushal%20Solanki%20-%20vibe%20code.pdf" target="_blank" rel="noreferrer"><span>01 / PRIMARY</span><strong>AI-Native Builder</strong><small>Rapid prototyping · Product thinking · AI-assisted workflows</small><b>Open CV <ArrowUpRight size={18} /></b></a>
          <a className="cv-card" href="/resumes/KHUSHAL%20SOLANKI_resume.pdf" target="_blank" rel="noreferrer"><span>02 / SOFTWARE</span><strong>Software Developer</strong><small>Flutter · Full-stack · Cross-platform · Web3</small><b>Open CV <ArrowUpRight size={18} /></b></a>
          <a className="cv-card" href="/resumes/Khushal_Solanki_QA_Resume.pdf" target="_blank" rel="noreferrer"><span>03 / QUALITY</span><strong>Software QA Engineer</strong><small>Manual testing · API testing · Defect analysis</small><b>Open CV <ArrowUpRight size={18} /></b></a>
        </div>
      </div></section>

      <section className="contact-section contact-final" id="contact"><div className="section-wrap contact-inner">
        <p className="section-index">07 / CONTACT</p>
        <h2 className="display-2" data-lines><Line>Have an idea</Line><Line>worth <span className="accent">building?</span></Line></h2>
        <a href={`mailto:${EMAIL}`} className="email-link" data-reveal>{EMAIL} <ArrowUpRight size={24} /></a>
        <div className="contact-footer">
          <div><span className="muted-label">Based in</span><p>Bhavnagar, Gujarat, India</p></div>
          <div><span className="muted-label">Find me online</span>
            <div className="socials">
              <a href={SOCIALS[0]} target="_blank" rel="noreferrer">
                <RandomLetterSwap label="GitHub" trigger="parent" />
              </a>
              <a href={SOCIALS[1]} target="_blank" rel="noreferrer">
                <RandomLetterSwap label="LinkedIn" trigger="parent" />
              </a>
              <a href={`mailto:${EMAIL}`}>
                <RandomLetterSwap label="Email" trigger="parent" />
              </a>
            </div>
          </div>
        </div>
        </div></section>
      <SiteFooter />
    </main>
  )
}
