import { useState } from 'react'
import {
  Code2, Globe, Database, Wrench, Users, Briefcase, Github, ExternalLink,
  Award, GraduationCap, Mail, Phone, Linkedin, MapPin, Send,
} from 'lucide-react'
import { Section, Reveal, Badge, Counter } from './ui'
import {
  profile, about, skills, internships, projects, certifications, education,
} from '../data/content'

const Icons = { Code2, Globe, Database, Wrench, Users }

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="about">
        <Reveal>
          <div className="prose">
            {about.map((p) => <p key={p}>{p}</p>)}
          </div>
        </Reveal>
        <Reveal className="stats">
          <Counter to={internships.length} label="internships" />
          <Counter to={projects.length} label="projects" />
          <Counter to={certifications.length} label="certificates" />
          <Counter to={4} label="years of B.Tech" />
        </Reveal>
      </div>
    </Section>
  )
}

export function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <div className="grid3">
        {skills.map((s) => {
          const Icon = Icons[s.icon]
          return (
            <Reveal key={s.group}>
              <article className="card">
                <Icon size={26} className="ic" aria-hidden="true" />
                <h3>{s.group}</h3>
                <ul className="chips">
                  {s.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

export function Experience() {
  return (
    <Section id="experience" title="Internships">
      <ol className="timeline">
        {internships.map((i) => (
          <li key={i.company}>
            <Reveal>
              <article className="card">
                <header className="tl-head">
                  <Briefcase size={20} className="ic" aria-hidden="true" />
                  <div>
                    <h3>{i.role}</h3>
                    <p className="muted">{i.company}, {i.place}</p>
                    <p className="muted">{i.period}</p>
                  </div>
                </header>
                <ul className="list">
                  {i.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid3">
        {projects.map((p) => (
          <Reveal key={p.title}>
            <article className="card project">
              <div className="thumb">
                {p.image ? (
                  <img src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" />
                ) : (
                  <span aria-hidden="true">{p.title}</span>
                )}
              </div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <div className="badges">{p.tech.map((t) => <Badge key={t}>{t}</Badge>)}</div>
              {(p.github || p.demo) && (
                <div className="cta">
                  {p.demo && (
                    <a className="btn sm" href={p.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  )}
                  {p.github && (
                    <a className="btn sm ghost" href={p.github} target="_blank" rel="noopener noreferrer">
                      <Github size={16} /> GitHub
                    </a>
                  )}
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function Certifications() {
  if (!certifications.length) return null
  return (
    <Section id="certifications" title="Certifications">
      <div className="grid3">
        {certifications.map((c) => (
          <Reveal key={`${c.title}-${c.issuer}`}>
            <article className="card cert">
              <Award size={26} className="ic" aria-hidden="true" />
              {c.image && <img src={c.image} alt={`${c.title} certificate`} loading="lazy" />}
              <h3>{c.title}</h3>
              <p className="muted">{c.issuer}{c.year ? `, ${c.year}` : ''}</p>
              {c.link && (
                <a className="btn sm ghost" href={c.link} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={16} /> View Certificate
                </a>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

export function Education() {
  return (
    <Section id="education" title="Education">
      <div className="grid3">
        {education.map((e) => (
          <Reveal key={e.title}>
            <article className="card">
              <GraduationCap size={26} className="ic" aria-hidden="true" />
              <h3>{e.title}</h3>
              <p>{e.place}</p>
              <p className="muted">{e.meta}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

const emptyForm = { name: '', email: '', subject: '', message: '' }

export function Contact() {
  const [v, setV] = useState(emptyForm)
  const [err, setErr] = useState({})
  const [done, setDone] = useState(false)

  const set = (k) => (e) => {
    setV((prev) => ({ ...prev, [k]: e.target.value }))
    setErr((prev) => ({ ...prev, [k]: '' }))
    setDone(false)
  }

  const info = [
    [Mail, profile.email, `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`],
    [Phone, profile.phone, `tel:${profile.phone.replace(/\s/g, '')}`],
    [Linkedin, 'LinkedIn profile', profile.linkedin],
    [Github, 'GitHub profile', profile.github],
    [MapPin, profile.location, null],
  ]

  const submit = (e) => {
    e.preventDefault()
    const n = {}
    if (v.name.trim().length < 2) n.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) n.email = 'Enter a valid email address.'
    if (!v.subject.trim()) n.subject = 'Enter a subject.'
    if (v.message.trim().length < 10) n.message = 'Write at least 10 characters.'
    setErr(n)
    setDone(false)
    if (Object.keys(n).length) return
    const url =
      `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}` +
      `&su=${encodeURIComponent(v.subject)}` +
      `&body=${encodeURIComponent(`Name: ${v.name}\nEmail: ${v.email}\n\n${v.message}`)}`
    window.open(url, '_blank', 'noopener')
    setV(emptyForm)
    setDone(true)
  }

  const fields = [
    ['name', 'Name', 'text', 'name'],
    ['email', 'Email address', 'email', 'email'],
    ['subject', 'Subject', 'text', 'off'],
  ]

  return (
    <Section id="contact" title="Contact">
      <div className="contact">
        <Reveal>
          <div className="contact-info">
            <h3>Let's connect</h3>
            <p>I am open to Software Developer and Full Stack Developer roles. Send a message and I will reply as soon as I can.</p>
            <ul className="info">
              {info.map(([Icon, text, href]) => (
                <li key={text}>
                  <Icon size={20} className="ic" aria-hidden="true" />
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      {text}
                    </a>
                  ) : (
                    <span>{text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal>
          <form className="card form" onSubmit={submit} noValidate>
            <h3>Send me a message</h3>
            {fields.map(([k, label, type, auto]) => (
              <label key={k}>
                {label}
                <input
                  type={type}
                  value={v[k]}
                  onChange={set(k)}
                  autoComplete={auto}
                  aria-invalid={!!err[k]}
                  aria-describedby={err[k] ? `${k}-e` : undefined}
                />
                {err[k] && <em id={`${k}-e`} role="alert">{err[k]}</em>}
              </label>
            ))}
            <label>
              Message
              <textarea
                rows="5"
                value={v.message}
                onChange={set('message')}
                aria-invalid={!!err.message}
                aria-describedby={err.message ? 'message-e' : undefined}
              />
              {err.message && <em id="message-e" role="alert">{err.message}</em>}
            </label>
            <button className="btn" type="submit"><Send size={16} /> Open in Gmail</button>
            {done && (
              <p className="ok" role="status">
                Your message is ready in a new Gmail tab. Review it and press Send there.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
