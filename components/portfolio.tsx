import { Download, ExternalLink, Mail, Phone } from 'lucide-react'
import { HeroReveal } from './hero-reveal'
import { ScrollMotion } from './scroll-motion'

const portraitUrl = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Pic-sI8srgaQiuaqjo9CldMgzS3nCkViCL.jpeg'

type Portfolio = {
  name: string
  firstName: string
  lastName: string
  tagline: string
  aboutOne: string
  aboutTwo: string
  email: string
  phone: string
  linkedin: string
  github: string
  stack: string[]
  specialties: string[]
  skills: { name: string; category: string }[]
  experience: { role: string; company: string; period: string; description: string }[]
  education: string
  certifications: string[]
  publication: string
  publicationUrl: string
  projects: { title: string; description: string; tags: string[] }[]
}

function Heading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return <div className="section-heading"><p className="eyebrow">{eyebrow}</p><h2>{title}.</h2><span /></div>
}

export function PortfolioPage({ data }: { data: Portfolio }) {
  return <>
    <header className="site-header"><nav className="nav-wrap" aria-label="Main navigation"><a href="#home" className="logo"><span>S</span>AKET</a><div className="nav-links"><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#contact">Contact</a></div></nav></header>
    <ScrollMotion />
    <main>
      <HeroReveal portraitUrl={portraitUrl}>
        <img className="hero-web hero-web-top" src="/reference/web.png" alt="" />
        <img className="hero-web hero-web-bottom" src="/reference/web.png" alt="" />
        <div className="hero-inner"><div className="hero-copy"><p className="eyebrow">{data.tagline}</p><h1><span>{data.firstName}</span><br /><span>{data.lastName}.</span></h1><div className="hero-actions"><a className="btn btn-red" href="#projects">Explore Projects</a><a className="btn btn-dark" href="/saket-resume.pdf" target="_blank" rel="noreferrer"><Download size={15} /> View Résumé</a></div></div></div>
      </HeroReveal>
      <div className="ribbons" aria-label={data.specialties.join(', ')}><div className="ribbon ribbon-dark" aria-hidden="true"><div className="ribbon-track">{[...data.specialties, ...data.specialties].map((item, i) => <span key={i}>{item}<img src="/reference/spider.png" alt="" /></span>)}</div></div><div className="ribbon ribbon-red" aria-hidden="true"><div className="ribbon-track reverse">{[...data.specialties, ...data.specialties].map((item, i) => <span key={i}>{item}<img src="/reference/spider.png" alt="" /></span>)}</div></div></div>
      <section id="about" className="about section"><img className="about-web about-web-left" src="/reference/web.png" alt="" /><img className="about-web about-web-right" src="/reference/web.png" alt="" /><div className="about-inner"><div className="about-copy"><p className="eyebrow about-eyebrow"><img src="/reference/spider.png" alt="" /> Behind the mask</p><h2 className="about-title">{data.name}.</h2><p>{data.aboutOne}</p><p>{data.aboutTwo}</p><h3>Primary Tech Stack</h3><div className="tag-list">{data.stack.map(item => <span key={item}>{item}</span>)}</div></div><div className="profile-hanger"><div className="profile-frame"><img src={portraitUrl} alt={`Portrait of ${data.name}`} /></div></div></div></section>
      <section id="skills" className="section skills-section"><img className="section-web web-center" src="/reference/web.png" alt="" /><img className="hanging" src="/reference/hang.png" alt="" /><Heading eyebrow="Arsenal & Expertise" title="Technical Skills" /><div className="skills-grid">{data.skills.map(skill => <div className="skill-card" key={skill.name}><span className="dot" /><div><h3>{skill.name}</h3><p>{skill.category}</p></div></div>)}</div></section>
      <section id="projects" className="section projects-section"><img className="section-web web-right" src="/reference/web.png" alt="" /><img className="standing" src="/reference/stand.png" alt="" /><Heading eyebrow="Featured Works" title="Projects" /><div className="projects-grid">{data.projects.map(project => <article className="project-card" key={project.title}><div className="project-title"><h3>{project.title}</h3></div><p>{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></article>)}</div></section>
      <section id="experience" className="section experience-section"><Heading eyebrow="The journey so far" title="Experience" /><div className="projects-grid">{data.experience.map(item => <article className="project-card" key={`${item.company}-${item.role}`}><div className="experience-period">{item.period}</div><h3>{item.role}</h3><p className="experience-company">{item.company}</p><p>{item.description}</p></article>)}</div></section>
      <section className="section experience-section"><Heading eyebrow="Learning & research" title="Education" /><div className="projects-grid"><article className="project-card"><h3>Education & Certifications</h3><p>{data.education}</p><div className="project-tags">{data.certifications.map(item => <span key={item}>{item}</span>)}</div></article><article className="project-card"><h3>Research & Publication</h3><p>{data.publication}</p><a className="publication-link" href={data.publicationUrl} target="_blank" rel="noreferrer">View publication <ExternalLink size={15} /></a></article></div></section>
      <section id="contact" className="section contact-section"><img className="section-web web-left" src="/reference/web.png" alt="" /><img className="hanging contact-spider" src="/reference/hang.png" alt="" /><Heading eyebrow="Get in touch" title="Contact" /><div className="contact-card"><p>Have a project in mind? Let&apos;s create something amazing together.</p><div className="contact-links"><a className="btn btn-red" href={`mailto:${data.email}`}><Mail size={16} /> Email me</a><a href={`tel:${data.phone}`}><Phone size={17} /> {data.phone}</a><a href={data.linkedin} target="_blank" rel="noreferrer"><ExternalLink size={17} /> LinkedIn</a><a href={data.github} target="_blank" rel="noreferrer"><ExternalLink size={17} /> GitHub</a></div><p className="contact-email">{data.email}</p></div></section>
    </main><footer>© {new Date().getFullYear()} {data.name.toUpperCase()}. BUILT WITH PASSION.</footer>
  </>
}
