import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import favLogo from './assets/fav.png'
import philPortrait from './assets/Phill.png'
import algorithmus from './assets/Projects/Algorithmus.png'
import arrisafeLogo from './assets/Projects/Arrisafe logo.png'
import bogoFlyer from './assets/Projects/BUY ONE, GET ONE.png'
import burgerFlyer from './assets/Projects/Burger-flyer.png'
import certificatesDesign from './assets/Projects/Certificates.png'
import digitalBodaLogo from './assets/Projects/Digital-Boda-LOGO.png'
import lyftPoster from './assets/Projects/lyft.png'
import oilersPoster from './assets/Projects/Oilers Vs UCU Poster.png'
import warfarePoster from './assets/Projects/Warefare poster.png'
import yufatFlyer from './assets/Projects/Yufat Web Dev Flyer.png'
import brandIdentityPdf from './assets/Projects/Brand Identity.pdf'
import labrotechBrandingPdf from './assets/Projects/Labrotech Branding.pdf'
import laybrotechProfilePdf from './assets/Projects/Laybrotech Company Profile.pdf'
import nexusBrandingPdf from './assets/Projects/Nexus Branding.pdf'
import digitalLiteracyCertificate from './assets/certificates/Digital Literacy Certificate.png'
import frontendCertificate from './assets/certificates/Frontend Certificate.png'
import scrimbaCertificate from './assets/certificates/Scrimba Certificate.png'
import softSkillsCertificate from './assets/certificates/Soft Skills Certificate.png'
import { experienceItems, navItems, services, skillGroups, socialLinks } from './content'

const MotionDiv = motion.div
const MotionSection = motion.section

const portfolioItems = [
  {
    title: 'Labrotech Branding',
    category: 'Brand Identity',
    type: 'Case study PDF',
    description: 'A complete brand presentation for a technology company, covering identity direction, visual consistency, and company profile polish.',
    tags: ['Brand system', 'Company profile', 'Presentation'],
    fileUrl: labrotechBrandingPdf,
    accent: '#18a999',
  },
  {
    title: 'Nexus Branding',
    category: 'Brand Identity',
    type: 'Case study PDF',
    description: 'Brand identity work shaped for a modern digital-facing business, with a focus on clean layout, recognition, and professional communication.',
    tags: ['Identity', 'Guidelines', 'Visual design'],
    fileUrl: nexusBrandingPdf,
    accent: '#7357ff',
  },
  {
    title: 'Brand Identity System',
    category: 'Brand Identity',
    type: 'Case study PDF',
    description: 'A structured identity document showing how typography, color, logo usage, and visual rules can create a stronger brand presence.',
    tags: ['Logo use', 'Typography', 'Color'],
    fileUrl: brandIdentityPdf,
    accent: '#ff6b35',
  },
  {
    title: 'Laybrotech Company Profile',
    category: 'Web & CMS',
    type: 'Company profile PDF',
    description: 'A polished profile document supporting a WordPress and digital presence for a client-facing technology brand.',
    tags: ['WordPress', 'Profile design', 'Content layout'],
    fileUrl: laybrotechProfilePdf,
    accent: '#ef476f',
  },
  {
    title: 'Burger Campaign Flyer',
    category: 'Marketing Graphics',
    type: 'Campaign visual',
    description: 'A bold food promotion flyer designed for quick attention, clear offer communication, and social media sharing.',
    tags: ['Flyer', 'Food promo', 'Social media'],
    image: burgerFlyer,
    accent: '#f7b801',
  },
  {
    title: 'Buy One Get One Offer',
    category: 'Marketing Graphics',
    type: 'Promotional design',
    description: 'Retail-style campaign artwork built around a simple offer hierarchy, bright product focus, and quick conversion messaging.',
    tags: ['Campaign', 'Offer design', 'Advertising'],
    image: bogoFlyer,
    accent: '#06aed5',
  },
  {
    title: 'Oilers vs UCU Poster',
    category: 'Marketing Graphics',
    type: 'Sports poster',
    description: 'Match-day graphic design with event energy, strong hierarchy, and a format ready for online promotion.',
    tags: ['Poster', 'Sports', 'Event promo'],
    image: oilersPoster,
    accent: '#ff6b35',
  },
  {
    title: 'Warfare Poster',
    category: 'Marketing Graphics',
    type: 'Event poster',
    description: 'High-impact event artwork created to feel dramatic, clear, and memorable across social platforms.',
    tags: ['Poster', 'Event identity', 'Digital promo'],
    image: warfarePoster,
    accent: '#7357ff',
  },
  {
    title: 'YUFAT Web Dev Flyer',
    category: 'Web & CMS',
    type: 'Digital flyer',
    description: 'A flyer for web development and digital-skills communication, connecting design clarity with service promotion.',
    tags: ['Web design', 'Flyer', 'Digital skills'],
    image: yufatFlyer,
    externalUrl: 'https://yufat.org/',
    accent: '#18a999',
  },
  {
    title: 'Arrisafe Logo',
    category: 'Logo Design',
    type: 'Logo mark',
    description: 'A compact logo design created for brand recognition and flexible use across digital surfaces.',
    tags: ['Logo', 'Identity', 'Brand mark'],
    image: arrisafeLogo,
    accent: '#06aed5',
  },
  {
    title: 'Digital Boda Logo',
    category: 'Logo Design',
    type: 'Logo mark',
    description: 'A digital-first logo concept for a mobility-focused brand, designed to stay readable at small sizes.',
    tags: ['Logo', 'Mobility', 'Digital brand'],
    image: digitalBodaLogo,
    accent: '#f7b801',
  },
  {
    title: 'Certificates Layout',
    category: 'Graphic Design',
    type: 'Layout design',
    description: 'Certificate-focused visual layout work with a formal hierarchy, balanced spacing, and clean print-ready presentation.',
    tags: ['Certificates', 'Layout', 'Print design'],
    image: certificatesDesign,
    accent: '#ef476f',
  },
  {
    title: 'Algorithmus',
    category: 'Graphic Design',
    type: 'Creative visual',
    description: 'A creative design piece showing strong composition, color control, and a confident editorial treatment.',
    tags: ['Creative', 'Composition', 'Visual design'],
    image: algorithmus,
    accent: '#7357ff',
  },
  {
    title: 'Lyft Visual',
    category: 'Graphic Design',
    type: 'Creative visual',
    description: 'A polished digital artwork with strong contrast and visual focus, suitable for social or campaign presentation.',
    tags: ['Digital artwork', 'Campaign', 'Layout'],
    image: lyftPoster,
    accent: '#ff6b35',
  },
]

const certificates = [
  { title: 'Digital Literacy', issuer: 'Kibo Foundation', image: digitalLiteracyCertificate },
  { title: 'Soft Skills Training', issuer: 'American Embassy Program', image: softSkillsCertificate },
  { title: 'Software Development', issuer: 'Yantech Academy', image: frontendCertificate },
  { title: 'React Training', issuer: 'Scrimba', image: scrimbaCertificate },
]

const categories = ['All', 'Brand Identity', 'Marketing Graphics', 'Logo Design', 'Web & CMS', 'Graphic Design']

const sectionMotion = {
  initial: { opacity: 0, y: 38 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.18, margin: '-6% 0px -8% 0px' },
  transition: { duration: 0.68, ease: [0.22, 1, 0.36, 1] },
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeItem, setActiveItem] = useState(null)
  const cursorRingRef = useRef(null)
  const cursorDotRef = useRef(null)

  useEffect(() => {
    const finePointerQuery = window.matchMedia('(pointer: fine)')
    if (!finePointerQuery.matches) return undefined

    const ringElement = cursorRingRef.current
    const dotElement = cursorDotRef.current
    if (!ringElement || !dotElement) return undefined

    document.body.classList.add('has-custom-cursor')

    let frameId = 0
    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const ring = { ...pointer }
    const dot = { ...pointer }

    const renderCursor = () => {
      ring.x += (pointer.x - ring.x) * 0.18
      ring.y += (pointer.y - ring.y) * 0.18
      dot.x += (pointer.x - dot.x) * 0.72
      dot.y += (pointer.y - dot.y) * 0.72

      ringElement.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`
      dotElement.style.transform = `translate3d(${dot.x}px, ${dot.y}px, 0) translate(-50%, -50%)`
      frameId = window.requestAnimationFrame(renderCursor)
    }

    const handlePointerMove = (event) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
      ringElement.dataset.visible = 'true'
      dotElement.dataset.visible = 'true'
      if (!frameId) frameId = window.requestAnimationFrame(renderCursor)
    }

    const handlePointerLeave = () => {
      ringElement.dataset.visible = 'false'
      dotElement.dataset.visible = 'false'
    }

    window.addEventListener('pointermove', handlePointerMove)
    document.addEventListener('mouseleave', handlePointerLeave)
    frameId = window.requestAnimationFrame(renderCursor)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('mouseleave', handlePointerLeave)
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [])

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return portfolioItems
    return portfolioItems.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  return (
    <>
      <div ref={cursorRingRef} className="custom-cursor" data-visible="false" aria-hidden="true" />
      <div ref={cursorDotRef} className="custom-cursor-dot" data-visible="false" aria-hidden="true" />
      <div className="site-shell">
        <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        <main>
          <Hero />
          <About />
          <Services />
          <Portfolio
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            items={filteredItems}
            setActiveItem={setActiveItem}
          />
          <Experience />
          <Certificates />
          <Contact />
        </main>
        <Footer />
        <Lightbox item={activeItem} onClose={() => setActiveItem(null)} />
      </div>
    </>
  )
}

function Header({ menuOpen, setMenuOpen }) {
  return (
    <header className="site-header">
      <a href="#home" className="brand-link" aria-label="Go to home">
        <span><img src={favLogo} alt="" /></span>
        <strong>Philemon</strong>
      </a>
      <nav className={menuOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Main navigation">
        {navItems.map((item) => (
          <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>
        ))}
      </nav>
      <button className="menu-button" type="button" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
        <span />
        <span />
        <span />
      </button>
    </header>
  )
}

function Hero() {
  const fullName = 'Ntivuguruzwa Philemon'
  const [typedName, setTypedName] = useState(fullName)

  const typedNameParts = useMemo(() => {
    const firstName = 'Ntivuguruzwa'
    const secondName = 'Philemon'

    if (typedName.length <= firstName.length) {
      return { first: typedName, second: '' }
    }

    return {
      first: firstName,
      second: typedName.slice(firstName.length + 1, firstName.length + 1 + secondName.length),
    }
  }, [typedName])

  useEffect(() => {
    let timeoutId
    let index = fullName.length
    let mode = 'pause-before-delete'

    const tick = () => {
      if (mode === 'pause-before-delete') {
        mode = 'delete'
        timeoutId = window.setTimeout(tick, 1800)
        return
      }

      if (mode === 'delete') {
        index -= 1
        setTypedName(fullName.slice(0, index))

        if (index <= 0) {
          mode = 'pause-before-type'
          timeoutId = window.setTimeout(tick, 520)
          return
        }

        timeoutId = window.setTimeout(tick, 46)
        return
      }

      if (mode === 'pause-before-type') {
        mode = 'type'
      }

      index += 1
      setTypedName(fullName.slice(0, index))

      if (index >= fullName.length) {
        mode = 'pause-before-delete'
        timeoutId = window.setTimeout(tick, 2400)
        return
      }

      timeoutId = window.setTimeout(tick, 82)
    }

    timeoutId = window.setTimeout(tick, 2200)
    return () => window.clearTimeout(timeoutId)
  }, [])

  return (
    <section id="home" className="hero-section">
      <MotionDiv className="hero-content" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <p className="eyebrow">Digital marketing and graphic designer</p>
        <h1 aria-label={fullName}>
          <span className="typed-name-line">{typedNameParts.first || '\u00a0'}</span>
          <span className="typed-name-line">
            {typedNameParts.second || '\u00a0'}
            <span className="typed-name-cursor" aria-hidden="true" />
          </span>
        </h1>
        <p className="hero-copy">
          I create clean brand visuals, social media campaigns, WordPress websites, and digital content that helps organizations look credible, clear, and ready for their audience.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#portfolio">View portfolio</a>
          <a className="button button-secondary" href="#contact">Start a project</a>
        </div>
      </MotionDiv>
      <MotionDiv className="hero-portrait" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
        <img src={philPortrait} alt="Ntivuguruzwa Philemon" />
      </MotionDiv>
      <div className="hero-metrics" aria-label="Portfolio highlights">
        <span><strong>20+</strong>Projects Delivered</span>
        <span><strong>3+</strong>Years Experience</span>
      </div>
    </section>
  )
}

function About() {
  return (
    <MotionSection id="about" className="section about-section" {...sectionMotion}>
      <div className="section-heading">
        <p className="eyebrow">About</p>
        <h2>A creative digital partner for brands, campaigns, and websites.</h2>
      </div>
      <div className="about-grid">
        <p>
          I am a creative Digital Marketing and Graphic Design Officer with experience creating clean visual content, managing website updates, supporting brand communication, and designing user-friendly digital materials.
        </p>
        <p>
          I specialize in the space where design and digital execution meet: Canva, Adobe Photoshop, Figma, WordPress, social media content creation, photo editing, and practical web development.
        </p>
      </div>
    </MotionSection>
  )
}

function Services() {
  return (
    <MotionSection id="services" className="section services-section" {...sectionMotion}>
      <div className="section-heading">
        <p className="eyebrow">Services</p>
        <h2>Focused creative support for organizations that need to show up well online.</h2>
      </div>
      <div className="services-grid">
        {services.map((service, index) => (
          <article key={service.title} className="service-card">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{service.title}</h3>
            <p>{service.summary}</p>
          </article>
        ))}
      </div>
      <div className="skills-panel">
        {skillGroups.map((group) => (
          <div key={group.title} className="skill-group">
            <h3>{group.title}</h3>
            <div>
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </MotionSection>
  )
}

function Portfolio({ activeCategory, setActiveCategory, items, setActiveItem }) {
  return (
    <MotionSection id="portfolio" className="section portfolio-section" {...sectionMotion}>
      <div className="section-heading section-heading-row">
        <div>
          <p className="eyebrow">Portfolio</p>
          <h2>Selected work across brand identity, campaign graphics, logos, and WordPress content.</h2>
        </div>
        <p>
          Open a visual preview for image projects, or view the PDF case study for full brand and company profile documents.
        </p>
      </div>
      <div className="filter-bar" aria-label="Filter portfolio projects">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={activeCategory === category ? 'is-active' : ''}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="portfolio-grid">
        {items.map((item) => (
          <article key={item.title} className="portfolio-card" style={{ '--accent': item.accent }}>
            <button type="button" className="portfolio-media" onClick={() => (item.image ? setActiveItem(item) : window.open(item.fileUrl, '_blank', 'noreferrer'))}>
              {item.image ? <img src={item.image} alt={item.title} loading="lazy" /> : <PdfPreview title={item.title} />}
            </button>
            <div className="portfolio-body">
              <p>{item.category}</p>
              <h3>{item.title}</h3>
              <span>{item.type}</span>
              <p>{item.description}</p>
              <div className="tag-row">
                {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <div className="portfolio-actions">
                {item.image ? (
                  <button type="button" onClick={() => setActiveItem(item)}>Preview</button>
                ) : (
                  <a href={item.fileUrl} target="_blank" rel="noreferrer">Open PDF</a>
                )}
                {item.externalUrl ? <a href={item.externalUrl} target="_blank" rel="noreferrer">Visit site</a> : null}
              </div>
            </div>
          </article>
        ))}
      </div>
    </MotionSection>
  )
}

function PdfPreview({ title }) {
  return (
    <div className="pdf-preview" aria-label={`${title} PDF preview`}>
      <span>PDF</span>
      <strong>{title}</strong>
      <small>Case study</small>
    </div>
  )
}

function Experience() {
  return (
    <MotionSection id="experience" className="section experience-section" {...sectionMotion}>
      <div className="section-heading">
        <p className="eyebrow">Experience</p>
        <h2>Practical experience in design, web content, WordPress, and digital communication.</h2>
      </div>
      <div className="experience-list">
        {experienceItems.map((item) => (
          <article key={`${item.company}-${item.role}`} className="experience-item">
            <div>
              <p>{item.period}</p>
              <span>{item.mode}</span>
            </div>
            <div>
              <h3>{item.role}</h3>
              <strong>{item.company}</strong>
              <ul>
                {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </MotionSection>
  )
}

function Certificates() {
  const [activeCertificate, setActiveCertificate] = useState(null)

  return (
    <>
      <MotionSection className="section certificates-section" {...sectionMotion}>
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">Certificates</p>
            <h2>Training that supports creative, digital, and technical delivery.</h2>
          </div>
        </div>
        <div className="certificate-grid">
          {certificates.map((certificate) => (
            <article key={certificate.title} className="certificate-card">
              <button
                type="button"
                className="certificate-card-button"
                onClick={() => setActiveCertificate(certificate)}
                aria-label={`Zoom in ${certificate.title} certificate`}
              >
                <img src={certificate.image} alt={`${certificate.title} certificate`} loading="lazy" />
                <h3>{certificate.title}</h3>
                <p>{certificate.issuer}</p>
              </button>
            </article>
          ))}
        </div>
      </MotionSection>
      <Lightbox
        item={activeCertificate ? {
          title: activeCertificate.title,
          category: 'Certificate',
          description: activeCertificate.issuer,
          image: activeCertificate.image,
        } : null}
        onClose={() => setActiveCertificate(null)}
      />
    </>
  )
}

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('Sending...')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (!response.ok) throw new Error('Unable to send right now.')
      setFormData({ name: '', email: '', message: '' })
      setStatus('Message sent. I will get back to you soon.')
    } catch (error) {
      setStatus(error.message)
    }
  }

  return (
    <MotionSection id="contact" className="section contact-section" {...sectionMotion}>
      <div className="contact-copy">
        <p className="eyebrow">Contact</p>
        <h2>Need brand visuals, marketing graphics, or a WordPress website?</h2>
        <p>Send a message, call directly, or connect through LinkedIn and WhatsApp.</p>
        <div className="contact-details">
          <a href="mailto:ntivuguruzwaphilemon0@gmail.com">ntivuguruzwaphilemon0@gmail.com</a>
          <a href="tel:+256707434218">+256 707 434 218</a>
          <span>Kampala, Uganda</span>
        </div>
        <div className="social-row">
          {socialLinks.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>)}
        </div>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input value={formData.name} onChange={(event) => setFormData({ ...formData, name: event.target.value })} required />
        </label>
        <label>
          Email
          <input type="email" value={formData.email} onChange={(event) => setFormData({ ...formData, email: event.target.value })} required />
        </label>
        <label>
          Project details
          <textarea rows="5" value={formData.message} onChange={(event) => setFormData({ ...formData, message: event.target.value })} required />
        </label>
        {status ? <p className="form-status">{status}</p> : null}
        <button className="button button-primary" type="submit">Send message</button>
      </form>
    </MotionSection>
  )
}

function Lightbox({ item, onClose }) {
  return (
    <AnimatePresence>
      {item ? (
        <MotionDiv className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <MotionDiv className="lightbox-panel" initial={{ y: 22, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 18, scale: 0.98 }} onClick={(event) => event.stopPropagation()}>
            <button type="button" className="lightbox-close" onClick={onClose} aria-label="Close preview">x</button>
            <img src={item.image} alt={item.title} />
            <div>
              <p className="eyebrow">{item.category}</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </MotionDiv>
        </MotionDiv>
      ) : null}
    </AnimatePresence>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <p>© 2026 Ntivuguruzwa Philemon. Digital Marketing & Graphic Designer.</p>
      <a href="#home">Back to top</a>
    </footer>
  )
}
