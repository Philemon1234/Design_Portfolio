import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import philPortrait from './assets/Phill.png'
import refactoryImage from './assets/Refactory.png'
import yufatImage from './assets/Yufat.png'
import digitalLiteracyCertificate from './assets/certificates/Digital Literacy Certificate.png'
import freeCodeCampCertificate from './assets/certificates/Free Code Camp.png'
import responsiveWebCertificate from './assets/certificates/Screenshot 2024-09-30 143154.png'
import frontendCertificate from './assets/certificates/Frontend Certificate.png'
import scrimbaCertificate from './assets/certificates/Scrimba Certificate.png'
import softSkillsCertificate from './assets/certificates/Soft Skills Certificate.png'
import {
  aboutStats,
  journeyItems,
  navItems,
  projectItems,
  socialLinks,
  stackItems,
} from './content'

const MotionDiv = motion.div
const MotionNav = motion.nav
const MotionSection = motion.section
const MotionArticle = motion.article
const MotionA = motion.a

gsap.registerPlugin(ScrollTrigger)

const certificateItems = [
  {
    title: 'Digital Literacy Program',
    issuer: 'Kibo Foundation',
    image: digitalLiteracyCertificate,
  },
  {
    title: 'Soft Skills Youth Training',
    issuer: 'American Embassy Program',
    image: softSkillsCertificate,
  },
  {
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    image: freeCodeCampCertificate,
  },
  {
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    image: responsiveWebCertificate,
  },
  {
    title: 'Software Development',
    issuer: 'Yantech Academy',
    image: frontendCertificate,
  },
  {
    title: 'Learn React',
    issuer: 'Scrimba',
    image: scrimbaCertificate,
  },
]

const projectPreviewImages = [refactoryImage, yufatImage]

const sectionAnimation = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
}

export default function App() {
  const prefersReducedMotion = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const cursorRef = useRef(null)
  const cursorDotRef = useRef(null)

  useEffect(() => {
    const finePointerQuery = window.matchMedia('(pointer: fine)')
    if (!finePointerQuery.matches || prefersReducedMotion) return undefined

    const cursor = cursorRef.current
    const cursorDot = cursorDotRef.current
    if (!cursor || !cursorDot) return undefined

    document.body.classList.add('has-custom-cursor')

    let frameId = 0
    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const ring = { x: pointer.x, y: pointer.y }
    const dot = { x: pointer.x, y: pointer.y }

    const renderCursor = () => {
      ring.x += (pointer.x - ring.x) * 0.38
      ring.y += (pointer.y - ring.y) * 0.38
      dot.x += (pointer.x - dot.x) * 0.82
      dot.y += (pointer.y - dot.y) * 0.82
      cursor.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) scale(var(--cursor-scale, 1))`
      cursorDot.style.transform = `translate3d(${dot.x}px, ${dot.y}px, 0) translate(-50%, -50%) scale(var(--cursor-dot-scale, 1))`
      frameId = window.requestAnimationFrame(renderCursor)
    }

    const handlePointerMove = ({ clientX, clientY }) => {
      pointer.x = clientX
      pointer.y = clientY
      cursor.dataset.visible = 'true'
      cursorDot.dataset.visible = 'true'
      if (!frameId) frameId = window.requestAnimationFrame(renderCursor)
    }

    const handlePointerDown = () => {
      cursor.dataset.pressed = 'true'
      cursorDot.dataset.pressed = 'true'
    }

    const handlePointerUp = () => {
      cursor.dataset.pressed = 'false'
      cursorDot.dataset.pressed = 'false'
    }

    const handlePointerLeave = () => {
      cursor.dataset.visible = 'false'
      cursorDot.dataset.visible = 'false'
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('pointerup', handlePointerUp)
    document.addEventListener('mouseleave', handlePointerLeave)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointerup', handlePointerUp)
      document.removeEventListener('mouseleave', handlePointerLeave)
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [prefersReducedMotion])

  const navIds = useMemo(() => navItems.map((item) => item.href.slice(1)), [])

  return (
    <>
      <div ref={cursorRef} className="custom-cursor" data-visible="false" data-pressed="false" aria-hidden="true" />
      <div ref={cursorDotRef} className="custom-cursor__dot" data-visible="false" data-pressed="false" aria-hidden="true" />

      <div className="site-shell">
        <BackgroundDecor />
        <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

        <main>
          <HeroSection id="hero" />
          <AboutSection id={navIds[0]} />
          <JourneySection id={navIds[1]} />
          <StackSection id={navIds[2]} />
          <ProjectsSection id={navIds[3]} />
          <CertificatesSection id={navIds[4]} />
          <ContactSection id={navIds[5]} />
        </main>

        <Footer />
      </div>
    </>
  )
}

function Navbar({ menuOpen, setMenuOpen }) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <MotionNav
        initial={{ y: -18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45 }}
        className="pointer-events-none flex justify-end px-4 pt-4 md:px-6"
      >
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          className="nav-menu-button pointer-events-auto"
        >
          <span className="sr-only">Toggle navigation menu</span>
          <span className="nav-menu-button__lines" aria-hidden="true">
            <span className={menuOpen ? 'is-open' : ''} />
            <span className={menuOpen ? 'is-open' : ''} />
            <span className={menuOpen ? 'is-open' : ''} />
          </span>
        </button>
      </MotionNav>

      <AnimatePresence>
        {menuOpen ? (
          <MotionDiv
            id="site-menu"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="nav-popout pointer-events-auto"
          >
            <button type="button" onClick={() => setMenuOpen(false)} className="nav-popout__close">
              <span className="sr-only">Close navigation menu</span>
              <span aria-hidden="true" />
            </button>

            <div className="nav-popout__cards">
              <MotionA
                href="#hero"
                onClick={() => setMenuOpen(false)}
                className="nav-popout__card nav-popout__card--home"
                initial={{ opacity: 0, y: 70, scale: 0.72, rotate: -18 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotate: -8 }}
                exit={{ opacity: 0, y: 45, scale: 0.8, rotate: -14 }}
                whileHover={{ y: -8, scale: 1.025, rotate: 0 }}
                whileFocus={{ y: -8, scale: 1.025, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 320, damping: 19, delay: 0.02 }}
              >
                Home
              </MotionA>
              {navItems.map((item, index) => (
                <MotionA
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`nav-popout__card nav-popout__card--${index + 1}`}
                  initial={{ opacity: 0, y: 70, scale: 0.72, rotate: index % 2 === 0 ? 18 : -18 }}
                  animate={{ opacity: 1, y: 0, scale: 1, rotate: [5, 8, 7, -8, -4, 4][index] }}
                  exit={{ opacity: 0, y: 45, scale: 0.8, rotate: index % 2 === 0 ? 14 : -14 }}
                  whileHover={{ y: -8, scale: 1.025, rotate: 0 }}
                  whileFocus={{ y: -8, scale: 1.025, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 19, delay: 0.07 + index * 0.045 }}
                >
                  {item.label}
                </MotionA>
              ))}
            </div>
          </MotionDiv>
        ) : null}
      </AnimatePresence>
    </header>
  )
}

function HeroSection({ id }) {
  const typedPhrases = useMemo(() => ['Ntivuguruzwa Philemon', "I'm a software developer"], [])
  const [typedText, setTypedText] = useState(typedPhrases[0])
  const [typedPhraseIndex, setTypedPhraseIndex] = useState(0)

  useEffect(() => {
    let timeoutId
    let phraseIndex = 0
    let index = typedPhrases[phraseIndex].length
    let mode = 'pause-before-delete'

    const tick = () => {
      const currentPhrase = typedPhrases[phraseIndex]

      if (mode === 'pause-before-delete') {
        mode = 'delete'
        timeoutId = window.setTimeout(tick, 1800)
        return
      }

      if (mode === 'delete') {
        index -= 1
        setTypedText(currentPhrase.slice(0, index))

        if (index <= 0) {
          mode = 'pause-before-type'
          timeoutId = window.setTimeout(tick, 520)
          return
        }

        timeoutId = window.setTimeout(tick, 42)
        return
      }

      if (mode === 'pause-before-type') {
        phraseIndex = (phraseIndex + 1) % typedPhrases.length
        setTypedPhraseIndex(phraseIndex)
        mode = 'type'
      }

      index += 1
      setTypedText(typedPhrases[phraseIndex].slice(0, index))

      if (index >= typedPhrases[phraseIndex].length) {
        mode = 'pause-before-delete'
        timeoutId = window.setTimeout(tick, 2200)
        return
      }

      timeoutId = window.setTimeout(tick, 76)
    }

    timeoutId = window.setTimeout(tick, 2200)
    return () => window.clearTimeout(timeoutId)
  }, [typedPhrases])

  const typedDisplayText = useMemo(() => {
    const namePrefix = 'Ntivuguruzwa'
    const developerPrefix = "I'm a software"

    if (typedText.startsWith(namePrefix) && typedText.length > namePrefix.length) {
      return `${namePrefix}\n${typedText.slice(namePrefix.length + 1)}`
    }

    if (typedText.startsWith(developerPrefix) && typedText.length > developerPrefix.length) {
      return `${developerPrefix}\n${typedText.slice(developerPrefix.length + 1)}`
    }

    return typedText
  }, [typedText])

  return (
    <section id={id} className="portfolio-hero">
      <div className="portfolio-hero__grid" />
      <div className="portfolio-hero__vignette" />

      <div className="portfolio-hero__inner">
        <MotionDiv className="portfolio-hero__intro" initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}>
          <span>{typedPhraseIndex === 0 ? 'I am' : 'and'}</span>
          <span className="portfolio-hero__intro-line" />
        </MotionDiv>

        <MotionDiv className="portfolio-hero__status" initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}>
          <span className="portfolio-hero__status-dot" />
          <span>Available for new projects</span>
          <span className="portfolio-hero__bars" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
        </MotionDiv>

        <MotionDiv className="portfolio-hero__name-wrap" initial={{ opacity: 0, y: 30, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.95, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}>
          <h1 className="portfolio-hero__name" aria-label={typedText}>
            <span className="portfolio-hero__typed-text">
              {typedDisplayText || '\u00a0'}<span className="portfolio-hero__type-cursor" aria-hidden="true" />
            </span>
          </h1>
        </MotionDiv>

        <MotionDiv className="portfolio-hero__portrait-wrap" initial={{ opacity: 0, x: '-50%', y: 64, scale: 0.94 }} animate={{ opacity: 1, x: '-50%', y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 110, damping: 18, mass: 0.9, delay: 0.72 }}>
          <img src={philPortrait} alt="Ntivuguruzwa Philemon" className="portfolio-hero__portrait" />
        </MotionDiv>

        <MotionDiv className="portfolio-hero__copy" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.72, delay: 0.96, ease: [0.22, 1, 0.36, 1] }}>
          <div className="portfolio-hero__role">Full-stack product engineer</div>
          <p>
            I build responsive web applications, real-world systems, and AI-powered web solutions.
          </p>

          <a href="#projects" className="portfolio-hero__work-link">
            <span>View my work</span>
            <span aria-hidden="true">-&gt;</span>
          </a>

        </MotionDiv>

        <MotionDiv
          initial={{ opacity: 0, x: 24, y: 18 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.75, delay: 1.08, ease: [0.22, 1, 0.36, 1] }}
          className="portfolio-hero__decor"
        >
          <div className="portfolio-hero__corner portfolio-hero__corner--left" aria-hidden="true" />
          <div className="portfolio-hero__corner portfolio-hero__corner--right" aria-hidden="true" />
          <div className="portfolio-hero__dot-panel" aria-hidden="true" />
        </MotionDiv>
      </div>
    </section>
  )
}

function AboutSection({ id }) {
  return (
    <MotionSection id={id} {...sectionAnimation} className="contact-section section-band section-band--soft px-4 py-24 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-start">
          <div className="space-y-7">
            <div>
              <div className="section-kicker">Discovery</div>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-white md:text-[3.15rem]">About The <span className="text-red-500">Architect</span></h2>
            </div>

            <div className="about-copy-card">
              <div className="about-copy-card__accent" />
              <div className="about-copy-card__content">
                <p>I&apos;m Ntivuguruzwa Philemon, a results-driven Web and Software Developer with experience building responsive applications and real-world systems. I work across frontend and backend development, with additional experience in WordPress CMS and AI-powered solutions.</p>
                <p>My work includes React, Node.js, Express, PostgreSQL, WordPress, and growing expertise in Large Language Models and retrieval-augmented generation for scalable, user-centered products.</p>
              </div>
            </div>

            <div className="about-stats-row">
              {aboutStats.map((item) => (
                <div key={item.label} className="about-stat">
                  <p className="about-stat__value">{item.value}</p>
                  <p className="about-stat__label">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <CodeWorkspaceCard />
          </div>
        </div>
      </div>
    </MotionSection>
  )
}

function JourneySection({ id }) {
  return (
    <MotionSection id={id} {...sectionAnimation} className="section-band px-4 py-24 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex justify-center">
          <span className="timeline-pill">Professional Journey</span>
        </div>

        <div className="relative mt-14">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-[linear-gradient(180deg,rgba(127,29,29,0.08),rgba(239,68,68,0.72),rgba(127,29,29,0.08))] md:block" />

          <div className="space-y-12 md:space-y-16">
            {journeyItems.map((item, index) => (
              <MotionDiv
                key={`${item.title}-${item.period}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.06 }}
                className="relative md:grid md:grid-cols-2 md:gap-14"
              >
                <div className={item.side === 'left' ? 'md:pr-14' : 'md:col-start-2 md:pl-14'}>
                  <InteractiveCard className="journey-card p-8 md:p-9">
                    <div className="journey-card__inner">
                      <h3 className="journey-card__title">{item.title}</h3>
                      <div className="journey-card__company-line">
                        <span className="journey-card__company-icon" aria-hidden="true">
                          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 stroke-current" fill="none" strokeWidth="1.8">
                            <path d="M7 21h10" />
                            <path d="M12 17v4" />
                            <rect x="5" y="5" width="14" height="12" rx="2" />
                            <path d="M9 5V3h6v2" />
                          </svg>
                        </span>
                        <span>{item.company}</span>
                      </div>

                      <ul className="journey-card__list">
                        {item.bullets.map((bullet) => (
                          <li key={bullet} className="journey-card__list-item">
                            <span className="journey-card__bullet" aria-hidden="true">›</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </InteractiveCard>
                </div>

                <div className="pointer-events-none absolute left-1/2 top-0 hidden -translate-x-1/2 md:block">
                  <span className="timeline-node" aria-hidden="true">
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 stroke-current" fill="none" strokeWidth="1.9">
                      <rect x="5" y="4" width="14" height="16" rx="3" />
                      <path d="M9 2.75v3.5M15 2.75v3.5M5 9.5h14" />
                    </svg>
                  </span>
                </div>

                <div
                  className={[
                    'pointer-events-none absolute top-1/2 hidden -translate-y-1/2 md:block',
                    item.side === 'left' ? 'left-[calc(50%+1rem)]' : 'right-[calc(50%+1rem)]',
                  ].join(' ')}
                >
                  <span className="journey-date-pill">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-current" fill="none" strokeWidth="1.9" aria-hidden="true">
                      <rect x="5" y="4" width="14" height="16" rx="3" />
                      <path d="M9 2.75v3.5M15 2.75v3.5M5 9.5h14" />
                    </svg>
                    <span>{item.period}</span>
                  </span>
                </div>
              </MotionDiv>
            ))}
          </div>
        </div>
      </div>
    </MotionSection>
  )
}

function StackSection({ id }) {
  const midpoint = Math.ceil(stackItems.length / 2)
  const topRow = stackItems.slice(0, midpoint)
  const bottomRow = stackItems.slice(midpoint)

  return (
    <MotionSection id={id} {...sectionAnimation} className="section-band section-band--soft px-4 py-24 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl text-center">
        <div className="section-kicker section-kicker--center">Inventory</div>
        <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-white md:text-5xl">The <span className="text-red-500">Tech Stack</span></h2>

        <div className="stack-marquee mt-14">
          <div className="stack-marquee__row stack-marquee__row--left">
            {[...topRow, ...topRow].map((item, index) => (
              <div key={`${item}-top-${index}`} className="stack-card">
                <span className="stack-card__icon">
                  <StackTechIcon label={item} />
                </span>
                <div className="stack-card__copy">
                  <span className="stack-card__title">{item}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="stack-marquee__row stack-marquee__row--right">
            {[...bottomRow, ...bottomRow].map((item, index) => (
              <div key={`${item}-bottom-${index}`} className="stack-card">
                <span className="stack-card__icon">
                  <StackTechIcon label={item} />
                </span>
                <div className="stack-card__copy">
                  <span className="stack-card__title">{item}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MotionSection>
  )
}

function StackTechIcon({ label }) {
  const name = label.toLowerCase()

  if (name === 'html') {
    return <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true"><path d="M4.2 3 5.7 20.2 12 22l6.3-1.8L19.8 3H4.2Zm11.8 5.1h-6.7l.2 2.1H15l-.6 6.4-2.4.7-2.4-.7-.2-2.3h2.1l.1.8.4.1.4-.1.2-2.4H7.4L6.9 6h9.3l-.2 2.1Z" /></svg>
  }
  if (name === 'css') {
    return <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true"><path d="M4.5 3 6 20.3 12 22l6-1.7L19.5 3h-15Zm11.1 5.1-.1 1.1-.5 6-3 .8-3-.8-.2-2.5h2.1l.1.9 1 .3 1-.3.2-2.1H8.8l-.2-2.1h4.9l.1-1.2H8.4L8.2 6h7.6l-.2 2.1Z" /></svg>
  }
  if (name === 'javascript') {
    return <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true"><path d="M3 3h18v18H3V3Zm9.6 14.5c0 1.8-1 2.6-2.5 2.6-1.4 0-2.2-.7-2.6-1.6l1.4-.8c.3.5.5.9 1.1.9.6 0 .9-.2.9-1.1V10h1.7v7.5Zm3.1 2.6c-1.6 0-2.7-.8-3.2-1.9l1.4-.8c.4.6.8 1.1 1.8 1.1.7 0 1.2-.4 1.2-.9 0-.7-.5-.9-1.5-1.3l-.5-.2c-1.4-.6-2.3-1.3-2.3-2.8 0-1.4 1.1-2.5 2.8-2.5 1.2 0 2.1.4 2.7 1.5l-1.3.8c-.3-.5-.7-.8-1.4-.8-.6 0-1 .3-1 .8 0 .6.4.8 1.3 1.2l.5.2c1.7.7 2.6 1.4 2.6 3 0 1.7-1.4 2.6-3.1 2.6Z" /></svg>
  }
  if (name === 'typescript') {
    return <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true"><path d="M3 3h18v18H3V3Zm10.2 7.4v1.5h2.4V19h1.7v-7.1h2.4v-1.5h-6.5Zm-7.9 0v1.5h2V19H9v-7.1h2v-1.5H5.3Z" /></svg>
  }
  if (name === 'react') {
    return <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-current" fill="none" strokeWidth="1.7" aria-hidden="true"><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" /><ellipse cx="12" cy="12" rx="9" ry="3.8" /><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" /></svg>
  }
  if (name === 'next.js') {
    return <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true"><circle cx="12" cy="12" r="10" opacity="0.18" /><path d="M9 7h1.7l4.3 6.2V7H17v10h-1.7L11 10.8V17H9V7Z" /></svg>
  }
  if (name === 'tailwind') {
    return <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true"><path d="M12 7.2c-2.2 0-3.5 1.1-4 3.2.8-1.1 1.8-1.5 3.1-1.2.7.2 1.2.7 1.8 1.2.9.8 1.8 1.7 4.1 1.7 2.2 0 3.5-1.1 4-3.2-.8 1.1-1.8 1.5-3.1 1.2-.7-.2-1.2-.7-1.8-1.2-.9-.8-1.8-1.7-4.1-1.7Zm-4 4.7c-2.2 0-3.5 1.1-4 3.2.8-1.1 1.8-1.5 3.1-1.2.7.2 1.2.7 1.8 1.2.9.8 1.8 1.7 4.1 1.7 2.2 0 3.5-1.1 4-3.2-.8 1.1-1.8 1.5-3.1 1.2-.7-.2-1.2-.7-1.8-1.2-.9-.8-1.8-1.7-4.1-1.7Z" /></svg>
  }
  if (name === 'vite') {
    return <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true"><path d="M20.5 5.3 12.9 19c-.2.4-.8.4-1 0L3.5 5.3c-.2-.4.1-.8.5-.8h16c.4 0 .7.4.5.8Z" /><path d="m12 8.5-4 7 2.6-1.1.8-3.8L12 8.5Zm0 0 4 7-2.6-1.1-.8-3.8L12 8.5Z" fill="#120a0a" /></svg>
  }
  if (name === 'node.js') {
    return <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-current" fill="none" strokeWidth="1.8" aria-hidden="true"><path d="m12 2 8 4.5v11L12 22 4 17.5v-11L12 2Z" /><path d="M9.2 9.2v5.6M9.2 9.2l5.6 5.6M14.8 9.2v5.6" /></svg>
  }
  if (name === 'express') {
    return <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-current" fill="none" strokeWidth="1.8" aria-hidden="true"><path d="M5 8h10M5 12h14M5 16h10" /><path d="m15 8 4 4-4 4" /></svg>
  }
  if (name === 'git') {
    return <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true"><path d="M17.7 10.3 13.7 6.3a1 1 0 0 0-1.4 0l-1 1 .9.9a1.2 1.2 0 0 1 1.5 1.5l2.2 2.2a1.2 1.2 0 1 1-.9.9L13 10.6V16a1.2 1.2 0 1 1-1.3 0v-5.4a1.2 1.2 0 0 1-.7-1.6L10.1 8l-3.8 3.8a1 1 0 0 0 0 1.4l4 4a1 1 0 0 0 1.4 0l6-6a1 1 0 0 0 0-1.4Z" /></svg>
  }
  if (name === 'figma') {
    return <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true"><path d="M12 2a4 4 0 0 0-4 4 4 4 0 0 0 0 8 4 4 0 0 0 4 4 4 4 0 0 0 0-8V2Zm0 8H8a4 4 0 0 1 0-8h4v8Zm0 0h4a4 4 0 1 1-4 4v-4Zm0 0H8a4 4 0 1 0 4 4v-4Zm0-8h4a4 4 0 1 1 0 8h-4V2Z" /></svg>
  }
  if (name === 'bootstrap') {
    return <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true"><path d="M6.5 4.5h8.2c2.5 0 4.3 1.4 4.3 3.7 0 1.6-.9 2.9-2.4 3.4 1.9.4 3 1.9 3 3.9 0 2.6-2 4.5-5 4.5H6.5v-15Zm5.8 6.1c1.5 0 2.4-.7 2.4-1.9 0-1.2-.9-1.8-2.4-1.8h-2v3.7h2Zm.3 6.1c1.7 0 2.7-.7 2.7-2.1 0-1.3-1-2-2.7-2h-2.3v4.1h2.3Z" /></svg>
  }
  if (name === 'postgresql') {
    return <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-current" fill="none" strokeWidth="1.8" aria-hidden="true"><path d="M8.4 17.6c-1.6-.9-2.4-2.6-2.4-5 0-3.9 2.7-6.7 6-6.7 3.7 0 6 3 6 6.8 0 3.1-1.1 5.3-3.1 5.3-.8 0-1.4-.3-1.8-.8v3.1" /><path d="M10.5 17.8c.7-.2 1.2-.9 1.2-1.8v-3.8c0-1.4.8-2.4 2-2.4 1.1 0 1.8.9 1.8 2.2" /><path d="M7.4 14.9c.6 0 1-.4 1-1s-.4-1-1-1-1 .4-1 1 .4 1 1 1Z" /></svg>
  }
  if (name === 'firebase') {
    return <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true"><path d="m6.7 18.6 1.8-11.6c0-.2.3-.3.5-.1l2.2 4.1-4.5 7.6Zm11.3-2.8L16 3.9c0-.2-.3-.3-.4-.1L6 20.1c-.1.2.1.4.3.4l11.4-4.3c.2-.1.3-.2.3-.4Z" /><path d="m13.6 10.3-1.8-3.3c-.1-.2-.4-.2-.5 0L4.9 18.4c-.1.2 0 .4.2.4l2.5.9 6-9.4Z" opacity=".65" /></svg>
  }
  if (name === 'material ui') {
    return <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true"><path d="M4 17.5V8l4 2.8V17.5L4 15Zm6-4.7V7.2l4 2.9v5.5l-4-2.8Zm6 2.5V9.7l4-2.8v8.8l-4 2.8v-3.2Z" /></svg>
  }
  if (name === 'wordpress') {
    return <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-current" fill="none" strokeWidth="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M7.7 8.4c.6 0 .9.4.9 1 0 .4-.2.9-.5 1.4l1.9 5.5 1.2-3.5-1-2.8c-.2-.5-.4-1-.4-1.4 0-.6.4-1 1-1 .6 0 1 .4 1 1 0 .4-.1.9-.4 1.4l1.7 5.1 1.4-4.5c.2-.7.4-1.2.4-1.6 0-.8-.4-1.6-1.2-2.1" /></svg>
  }
  if (name === 'canva') {
    return <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-current" fill="none" strokeWidth="1.8" aria-hidden="true"><path d="M16.8 8.2c-.8-1.2-2.2-2-3.8-2-3.1 0-5.8 2.8-5.8 6.1 0 2.7 1.8 4.7 4.3 4.7 1.7 0 3-.8 3.9-2.2" /><path d="M17.5 7.6c1 .8 1.5 2 1.5 3.5 0 3.6-2.7 6.4-6.1 6.4" /></svg>
  }

  const fallback = label
    .split(/[\s./+-]+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return <span className="stack-card__fallback">{fallback}</span>
}

function ProjectsSection({ id }) {
  const [activeProject, setActiveProject] = useState(null)

  useEffect(() => {
    if (!activeProject) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveProject(null)
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeProject])

  return (
    <MotionSection id={id} {...sectionAnimation} className="section-band px-4 py-24 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <div className="section-kicker section-kicker--center">Portfolio</div>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-white md:text-5xl">Featured <span className="text-red-500">Creations</span></h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-400">
            A selection of high-impact digital solutions, built with focus on accessibility, performance, and exceptional user experience.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {projectItems.map((project, index) => (
            <MotionArticle
              key={project.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.56, delay: index * 0.08 }}
              className="project-grid-item"
            >
              <InteractiveCard
                className="project-card project-card--clickable overflow-hidden p-4"
                role="button"
                tabIndex={0}
                onClick={() => setActiveProject({ ...project, index })}
                onKeyDown={(event) => {
                  if (event.target !== event.currentTarget) return
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setActiveProject({ ...project, index })
                  }
                }}
                aria-label={`Open details for ${project.title}`}
              >
                <ProjectPreview title={project.title} index={index} image={projectPreviewImages[index]} />
                <div className="project-card__body">
                  <p className="project-card__title">{project.title}</p>
                  <p className="project-card__subtitle">{project.subtitle}</p>
                  <p className="project-card__description">{project.description}</p>

                  <div className="project-card__tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="project-card__tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="project-card__actions">
                    <a href={project.liveUrl ?? '#contact'} target={project.liveUrl ? '_blank' : undefined} rel={project.liveUrl ? 'noreferrer' : undefined} className="project-card__action project-card__action--live" onClick={(event) => event.stopPropagation()}>
                      <ActionIcon kind="live" />
                      <span>{project.ctaLabel ?? 'Live Demo'}</span>
                    </a>
                  </div>
                </div>
              </InteractiveCard>
            </MotionArticle>
          ))}
        </div>

      </div>

      {typeof document !== 'undefined'
        ? createPortal(
          <AnimatePresence>
            {activeProject ? (
              <MotionDiv
                className="project-modal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setActiveProject(null)}
                role="dialog"
                aria-modal="true"
                aria-label={`${activeProject.title} project details`}
              >
                <MotionDiv
                  className="project-modal__panel"
                  initial={{ opacity: 0, y: 20, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 18, scale: 0.96 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(event) => event.stopPropagation()}
                >
                  <button
                    type="button"
                    className="project-modal__close"
                    onClick={() => setActiveProject(null)}
                    aria-label="Close project details"
                  >
                    <span aria-hidden="true">×</span>
                  </button>

                  <div className="project-modal__preview">
                    <ProjectPreview title={activeProject.title} index={activeProject.index} image={projectPreviewImages[activeProject.index]} />
                  </div>

                  <div className="project-modal__content">
                    <div className="section-kicker">Case Study</div>
                    <div className="project-modal__title-row">
                      <h3>{activeProject.title}</h3>
                      <a href={activeProject.liveUrl ?? '#contact'} target={activeProject.liveUrl ? '_blank' : undefined} rel={activeProject.liveUrl ? 'noreferrer' : undefined} className="project-card__action project-card__action--live">
                        <ActionIcon kind="live" />
                        <span>{activeProject.ctaLabel ?? 'Live Demo'}</span>
                      </a>
                    </div>
                    <p className="project-modal__subtitle">{activeProject.subtitle}</p>
                    <p className="project-modal__overview">{activeProject.overview}</p>

                    <div className="project-modal__meta">
                      <div>
                        <span>Role</span>
                        <strong>{activeProject.role}</strong>
                      </div>
                      <div>
                        <span>Focus</span>
                        <strong>{activeProject.focus ?? activeProject.timeline}</strong>
                      </div>
                    </div>

                    <div className="project-modal__tags">
                      {activeProject.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>

                    <div className="project-modal__outcome">
                      <p>{activeProject.outcome}</p>
                    </div>
                  </div>
                </MotionDiv>
              </MotionDiv>
            ) : null}
          </AnimatePresence>,
          document.body,
        )
        : null}
    </MotionSection>
  )
}

function CertificatesSection({ id }) {
  const sectionRef = useRef(null)
  const viewportRef = useRef(null)
  const rowRef = useRef(null)
  const [activeCertificate, setActiveCertificate] = useState(null)

  useEffect(() => {
    const section = sectionRef.current
    const viewport = viewportRef.current
    const row = rowRef.current
    if (!section || !viewport || !row) return undefined

    const getDistance = () => Math.max(0, row.scrollWidth - viewport.clientWidth)

    const ctx = gsap.context(() => {
      gsap.to(row, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!activeCertificate) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveCertificate(null)
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeCertificate])

  return (
    <MotionSection ref={sectionRef} id={id} {...sectionAnimation} className="certificates-section section-band section-band--soft px-4 py-24 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <div className="section-kicker section-kicker--center">Credentials</div>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-white md:text-5xl">Verified <span className="text-red-500">Certificates</span></h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-400">
            A focused collection of training milestones across frontend development, digital literacy, React, and professional skills.
          </p>
        </div>

        <div ref={viewportRef} className="certificates-viewport mt-14">
          <div ref={rowRef} className="certificates-row" aria-label="Horizontally scrolling certificates row">
            {certificateItems.map((certificate, index) => (
              <MotionArticle
                key={`${certificate.title}-${certificate.issuer}-${index}`}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.56, delay: index * 0.05 }}
                className="certificate-row-item"
              >
                <button
                  type="button"
                  className="certificate-card certificate-card--button p-3"
                  onClick={() => setActiveCertificate(certificate)}
                  aria-label={`Open ${certificate.title} certificate`}
                >
                  <div className="certificate-card__image-wrap">
                    <img
                      src={certificate.image}
                      alt={`${certificate.title} certificate from ${certificate.issuer}`}
                      className="certificate-card__image"
                      loading="lazy"
                    />
                  </div>
                  <div className="certificate-card__body">
                    <p className="certificate-card__title">{certificate.title}</p>
                    <p className="certificate-card__issuer">{certificate.issuer}</p>
                  </div>
                </button>
              </MotionArticle>
            ))}
          </div>
        </div>
      </div>

      {typeof document !== 'undefined'
        ? createPortal(
          <AnimatePresence>
            {activeCertificate ? (
              <MotionDiv
                className="certificate-lightbox"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setActiveCertificate(null)}
                role="dialog"
                aria-modal="true"
                aria-label={`${activeCertificate.title} certificate preview`}
              >
                <MotionDiv
                  className="certificate-lightbox__panel"
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.96 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <img
                    src={activeCertificate.image}
                    alt={`${activeCertificate.title} certificate from ${activeCertificate.issuer}`}
                    className="certificate-lightbox__image"
                  />
                  <div className="certificate-lightbox__caption">
                    <p>{activeCertificate.title}</p>
                    <span>{activeCertificate.issuer}</span>
                  </div>
                </MotionDiv>
              </MotionDiv>
            ) : null}
          </AnimatePresence>,
          document.body,
        )
        : null}
    </MotionSection>
  )
}

function ContactSection({ id }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [formStatus, setFormStatus] = useState({ type: 'idle', message: '' })
  const isSending = formStatus.type === 'sending'

  const handleContactChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleContactSubmit = async (event) => {
    event.preventDefault()
    setFormStatus({ type: 'sending', message: 'Sending your message...' })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const result = await response.json().catch(() => ({}))

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Contact service is not available. Please restart the dev server.')
        }

        throw new Error(result.message || 'The message could not be sent right now.')
      }

      setFormData({ name: '', email: '', message: '' })
      setFormStatus({ type: 'success', message: 'Message sent. I will get back to you soon.' })
    } catch (error) {
      setFormStatus({
        type: 'error',
        message: error.message || 'The message could not be sent right now.',
      })
    }
  }

  return (
    <MotionSection id={id} {...sectionAnimation} className="contact-section section-band section-band--soft px-4 py-24 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <div className="section-kicker section-kicker--center">Communication</div>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-white md:text-5xl">Let&apos;s <span className="text-red-500">Connect</span></h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-400">
            Have a project in mind or just want to say hi? I&apos;m always open to discussing new opportunities and creative ideas.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <InteractiveCard className="contact-card contact-card--form p-7 md:p-8">
            <div className="card-header-space" />
            <p className="contact-card__title">Send a Message</p>
            <p className="contact-card__subtitle">I&apos;ll get back to you within 48 hours.</p>

            <form className="mt-6 grid gap-4" onSubmit={handleContactSubmit}>
              <label className="contact-field">
                Your Name
                <input
                  className="contact-input"
                  name="name"
                  value={formData.name}
                  onChange={handleContactChange}
                  placeholder="Enter your name"
                  autoComplete="name"
                  required
                />
              </label>
              <label className="contact-field">
                Your Email
                <input
                  className="contact-input"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleContactChange}
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                />
              </label>
              <label className="contact-field">
                Your Message
                <textarea
                  rows={5}
                  className="contact-input resize-none"
                  name="message"
                  value={formData.message}
                  onChange={handleContactChange}
                  placeholder="Enter your message"
                  required
                />
              </label>
              {formStatus.message ? (
                <p className={`contact-form-status contact-form-status--${formStatus.type}`} role="status">
                  {formStatus.message}
                </p>
              ) : null}
              <button type="submit" className="contact-submit" disabled={isSending}>
                {isSending ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </InteractiveCard>

          <div className="grid gap-6">
            <InteractiveCard className="contact-card p-7">
              <div className="card-header-space" />
              <p className="contact-card__title">Direct Contact</p>
              <div className="mt-6 grid gap-3">
                <div className="contact-row contact-row--simple">
                  ntivuguruzwaphilemon0@gmail.com
                </div>
                <a href="tel:+256707434218" className="contact-row contact-row--simple contact-row--link">
                  +256 707 434 218
                </a>
                <div className="contact-row contact-row--simple">
                  Kampala, Uganda
                </div>
              </div>
            </InteractiveCard>

            <InteractiveCard className="contact-card p-7">
              <div className="card-header-space" />
              <p className="contact-card__title">Social Presence</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {socialLinks.map((link) => (
                  <SocialButton key={link.label} label={link.label} href={link.href} className="contact-social" />
                ))}
              </div>
            </InteractiveCard>
          </div>
        </div>
      </div>
    </MotionSection>
  )
}

function Footer() {
  return (
    <footer className="footer-shell px-4 py-14 md:px-6">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <span className="brand-mark">NP</span>
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
            Software developer focused on responsive web applications, WordPress systems, AI-powered solutions, and clean user-centered interfaces.
          </p>
        </div>

        <div>
          <p className="footer-heading">Navigation</p>
          <div className="mt-4 grid gap-2 text-sm text-slate-400">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="footer-heading">Connect</p>
          <div className="mt-4 grid gap-2 text-sm text-slate-400">
            <a href="mailto:ntivuguruzwaphilemon0@gmail.com" className="transition hover:text-white">ntivuguruzwaphilemon0@gmail.com</a>
            <a href="tel:+256707434218" className="transition hover:text-white">+256 707 434 218</a>
            <div className="mt-3 flex gap-3">
              {socialLinks.map((link) => (
                <SocialButton key={link.label} label={link.label} href={link.href} compact />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-2 border-t border-red-200/8 pt-6 text-xs uppercase tracking-[0.2em] text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Ntivuguruzwa Philemon. All rights reserved.</p>
        <p>Made with precision and ambition.</p>
      </div>
    </footer>
  )
}

function CodeWorkspaceCard() {
  const workspaceCode = `import { Developer } from "./uganda";

const Portfolio = () => {
  return (
    <Developer
      name="Ntivuguruzwa Philemon"
      role="Software Developer"
      focus="Responsive Apps • Real-World Systems • AI Powered Solutions"
      mission="Turning ideas into useful digital products that positively impact the world"
    />
  );
};`
  const [typedCode, setTypedCode] = useState(workspaceCode)

  useEffect(() => {
    let timeoutId
    let index = workspaceCode.length
    let mode = 'pause-before-delete'

    const tick = () => {
      if (mode === 'pause-before-delete') {
        mode = 'delete'
        timeoutId = window.setTimeout(tick, 1700)
        return
      }

      if (mode === 'delete') {
        index -= 1
        setTypedCode(workspaceCode.slice(0, index))

        if (index <= 0) {
          mode = 'pause-before-type'
          timeoutId = window.setTimeout(tick, 520)
          return
        }

        timeoutId = window.setTimeout(tick, 18)
        return
      }

      if (mode === 'pause-before-type') {
        mode = 'type'
      }

      index += 1
      setTypedCode(workspaceCode.slice(0, index))

      if (index >= workspaceCode.length) {
        mode = 'pause-before-delete'
        timeoutId = window.setTimeout(tick, 2400)
        return
      }

      timeoutId = window.setTimeout(tick, 34)
    }

    timeoutId = window.setTimeout(tick, 2400)
    return () => window.clearTimeout(timeoutId)
  }, [workspaceCode])

  const codeLines = typedCode.split('\n')
  const visibleLines = Array.from({ length: Math.max(12, codeLines.length) }, (_, index) => codeLines[index] ?? '')

  return (
    <div className="code-workspace-card">
      <div className="code-workspace-card__top">
        <div className="code-workspace-card__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="code-workspace-card__file">
          <span />
          <span>portfolio.tsx</span>
        </div>
      </div>

      <div className="code-workspace-card__body" aria-label="Animated portfolio code sample">
        {visibleLines.map((line, index) => (
          <div key={`${index}-${line}`} className="code-workspace-card__line">
            <span className="code-workspace-card__number">{index + 1}</span>
            <code className="code-workspace-card__code">{renderCodeTokens(line, index === codeLines.length - 1)}</code>
          </div>
        ))}
      </div>

      <div className="code-workspace-card__actions">
        <a href="#projects" className="code-workspace-card__button code-workspace-card__button--primary">
          <span aria-hidden="true">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M3 7.5h6l2 2H21v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-10Z" />
              <path d="M3 7.5V6a2 2 0 0 1 2-2h4l2 2h5" />
            </svg>
          </span>
          <span>View Projects</span>
        </a>
      </div>
    </div>
  )
}

function renderCodeTokens(line, showCursor) {
  const tokens = []
  const tokenPattern = /(\/\/.*|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:import|from|const|return)\b|[{}()[\]=;/>]|\b(?:Developer|Portfolio)\b|\b(?:name|role|focus|mission)\b)/g
  let lastIndex = 0
  let match

  while ((match = tokenPattern.exec(line)) !== null) {
    if (match.index > lastIndex) tokens.push({ text: line.slice(lastIndex, match.index), type: 'plain' })

    const text = match[0]
    let type = 'plain'
    if (text.startsWith('//')) type = 'comment'
    else if (text.startsWith('"') || text.startsWith("'")) type = 'string'
    else if (/^(import|from|const|return)$/.test(text)) type = 'keyword'
    else if (/^(Developer|Portfolio)$/.test(text)) type = 'component'
    else if (/^(name|role|focus|mission)$/.test(text)) type = 'prop'
    else type = 'punctuation'

    tokens.push({ text, type })
    lastIndex = tokenPattern.lastIndex
  }

  if (lastIndex < line.length) tokens.push({ text: line.slice(lastIndex), type: 'plain' })

  return (
    <>
      {tokens.map((token, index) => (
        <span key={`${token.text}-${index}`} className={`code-token code-token--${token.type}`}>{token.text}</span>
      ))}
      {showCursor ? <span className="code-workspace-card__cursor" aria-hidden="true" /> : null}
    </>
  )
}

function PortraitCard() {
  return (
    <div className="portrait-card">
      <div className="portrait-card__photo">
        <img src={philPortrait} alt="Philemon portrait" className="portrait-card__image" />
      </div>
    </div>
  )
}

function ProjectPreview({ title, index, image }) {
  const previewThemes = [
    'bg-[linear-gradient(180deg,#f7f7f7_0%,#d7d7d7_42%,#351012_100%)]',
    'bg-[linear-gradient(135deg,#ffe1ea_0%,#b01036_52%,#1b090e_100%)]',
    'bg-[linear-gradient(135deg,#222b39_0%,#0d121a_56%,#07080b_100%)]',
  ]

  return (
    <div className={`project-preview ${previewThemes[index % previewThemes.length]}`}>
      {image ? (
        <img src={image} alt="" className="project-preview__image" loading="lazy" />
      ) : (
        <div className="project-preview__window" />
      )}
      <div className="project-preview__overlay">
        <p className="project-preview__label">{title}</p>
      </div>
    </div>
  )
}

function ActionIcon({ kind }) {
  if (kind === 'live') {
    return <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 stroke-current" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5H5v14h14v-4" /><path d="M14 5h5v5" /><path d="m19 5-9 9" /></svg>
  }

  return <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-current" fill="none" strokeWidth="1.8" aria-hidden="true"><path d="m9 8-4 4 4 4M15 8l4 4-4 4" /></svg>
}

function PrimaryButton({ href, children, className = '' }) {
  return <a href={href} className={['primary-button', className].join(' ').trim()}>{children}</a>
}

function SecondaryButton({ href, children, className = '' }) {
  return <a href={href} className={['secondary-button', className].join(' ').trim()}>{children}</a>
}

function SocialButton({ href, label, compact = false, className = '' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className={['inline-flex items-center justify-center rounded-2xl border border-red-200/12 bg-[linear-gradient(180deg,rgba(30,18,18,0.96),rgba(14,8,8,0.96))] text-white transition hover:border-red-400/35 hover:bg-red-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300/80', compact ? 'h-10 w-10' : 'h-12 w-12', className].join(' ').trim()}
    >
      <HeroSocialIcon label={label} compact={compact} />
    </a>
  )
}

function HeroSocialIcon({ label, compact = false }) {
  const sizeClass = compact ? 'h-4 w-4' : 'h-5 w-5'

  if (label === 'GitHub') {
    return <svg viewBox="0 0 24 24" className={`${sizeClass} fill-current`} aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.42-4.04-1.42-.55-1.38-1.34-1.75-1.34-1.75-1.1-.75.08-.73.08-.73 1.21.09 1.85 1.24 1.85 1.24 1.08 1.85 2.83 1.31 3.52 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.96 0-1.31.47-2.38 1.24-3.22-.12-.31-.54-1.55.12-3.23 0 0 1.01-.32 3.3 1.23a11.3 11.3 0 0 1 6.01 0c2.28-1.55 3.29-1.23 3.29-1.23.67 1.68.25 2.92.13 3.23.78.84 1.24 1.91 1.24 3.22 0 4.63-2.81 5.65-5.49 5.95.43.38.82 1.11.82 2.24v3.32c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" /></svg>
  }
  if (label === 'LinkedIn') {
    return <svg viewBox="0 0 24 24" className={`${sizeClass} fill-current`} aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.49 6S0 4.88 0 3.5 1.11 1 2.49 1s2.49 1.12 2.49 2.5ZM.5 8h4V24h-4V8Zm7 0h3.84v2.18h.05c.53-1.01 1.84-2.18 3.8-2.18 4.07 0 4.81 2.68 4.81 6.17V24h-4v-7.1c0-1.69-.03-3.87-2.36-3.87-2.37 0-2.73 1.85-2.73 3.75V24h-4V8Z" /></svg>
  }
  if (label === 'WhatsApp') {
    return <svg viewBox="0 0 24 24" className={`${sizeClass} fill-current`} aria-hidden="true"><path d="M12.04 2C6.55 2 2.08 6.45 2.08 11.92c0 1.75.46 3.46 1.34 4.96L2 22l5.26-1.38a10.04 10.04 0 0 0 4.78 1.21h.01c5.49 0 9.96-4.45 9.96-9.92C22 6.45 17.53 2 12.04 2Zm0 18.15h-.01a8.34 8.34 0 0 1-4.24-1.16l-.3-.18-3.12.82.83-3.03-.2-.31a8.2 8.2 0 0 1-1.27-4.38c0-4.54 3.73-8.24 8.31-8.24 2.22 0 4.31.86 5.88 2.41a8.17 8.17 0 0 1 2.44 5.83c0 4.54-3.73 8.24-8.32 8.24Zm4.56-6.17c-.25-.12-1.48-.73-1.71-.81-.23-.08-.4-.12-.57.12-.17.25-.65.8-.8.97-.15.17-.3.19-.55.06-.25-.12-1.06-.39-2.02-1.24-.75-.66-1.25-1.48-1.4-1.73-.15-.25-.02-.38.11-.51.12-.12.25-.3.37-.45.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.57-1.36-.78-1.86-.2-.49-.41-.42-.57-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.02 2.57.12.17 1.76 2.67 4.26 3.74.6.26 1.06.41 1.43.53.6.19 1.14.16 1.57.1.48-.07 1.48-.6 1.69-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.29Z" /></svg>
  }
  if (label === 'X') {
    return <svg viewBox="0 0 24 24" className={`${sizeClass} fill-current`} aria-hidden="true"><path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.26l-4.9-6.44L6.4 22H3.3l7.24-8.28L.8 2H7.2l4.42 5.83L18.9 2Zm-1.1 18h1.73L6.26 3.9H4.4L17.8 20Z" /></svg>
  }
  if (label === 'Instagram') {
    return <svg viewBox="0 0 24 24" className={`${sizeClass} stroke-current`} fill="none" strokeWidth="1.8" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" /></svg>
  }
  return <svg viewBox="0 0 24 24" className={`${sizeClass} stroke-current`} fill="none" strokeWidth="1.8" aria-hidden="true"><path d="M4 7.5h16v9H4z" /><path d="M4 8l8 6 8-6" /></svg>
}

function InteractiveCard({ children, className = '', ...props }) {
  const prefersReducedMotion = useReducedMotion()
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springRotateX = useSpring(rotateX, { stiffness: 180, damping: 18, mass: 0.35 })
  const springRotateY = useSpring(rotateY, { stiffness: 180, damping: 18, mass: 0.35 })
  const [pointerGlow, setPointerGlow] = useState({ x: 50, y: 50 })

  const handlePointerMove = (event) => {
    if (prefersReducedMotion) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - bounds.left
    const y = event.clientY - bounds.top
    rotateX.set(((y / bounds.height) - 0.5) * -5)
    rotateY.set(((x / bounds.width) - 0.5) * 6)
    setPointerGlow({ x: (x / bounds.width) * 100, y: (y / bounds.height) * 100 })
  }

  const handlePointerLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
    setPointerGlow({ x: 50, y: 50 })
  }

  return (
    <motion.div
      style={{
        ...(prefersReducedMotion ? {} : { rotateX: springRotateX, rotateY: springRotateY, transformPerspective: 1200 }),
        '--pointer-x': `${pointerGlow.x}%`,
        '--pointer-y': `${pointerGlow.y}%`,
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -5, scale: 1.003 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`interactive-card relative rounded-[1.75rem] border border-red-200/12 backdrop-blur-xl ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}

function BackgroundDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="tech-grid absolute inset-0 opacity-45" />
      <div className="absolute left-[-10%] top-[-14rem] h-[28rem] w-[28rem] rounded-full bg-red-700/18 blur-[120px]" />
      <div className="absolute right-[-12%] top-[8rem] h-[24rem] w-[24rem] rounded-full bg-red-950/26 blur-[130px]" />
      <div className="absolute bottom-[-12rem] left-[20%] h-[20rem] w-[26rem] rounded-full bg-stone-900/24 blur-[140px]" />
      <div className="noise-mask absolute inset-0 opacity-[0.12]" />
    </div>
  )
}
