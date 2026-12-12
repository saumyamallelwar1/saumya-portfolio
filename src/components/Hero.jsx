import { useEffect, useRef } from 'react'
import { Mail, FolderOpen, Download, MapPin } from 'lucide-react'
import { profile } from '../data/content'

function Particles() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf
    let pts = []

    const setup = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      const count = Math.min(55, Math.floor(canvas.width / 22))
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const col = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()
      pts.forEach((p, i) => {
        if (!reduce) {
          p.x = (p.x + p.vx + canvas.width) % canvas.width
          p.y = (p.y + p.vy + canvas.height) % canvas.height
        }
        ctx.fillStyle = col
        ctx.globalAlpha = 0.45
        ctx.beginPath()
        ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2)
        ctx.fill()
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(p.x - pts[j].x, p.y - pts[j].y)
          if (d < 110) {
            ctx.globalAlpha = (1 - d / 110) * 0.18
            ctx.strokeStyle = col
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(pts[j].x, pts[j].y)
            ctx.stroke()
          }
        }
      })
      if (!reduce) raf = requestAnimationFrame(draw)
    }

    setup()
    draw()
    window.addEventListener('resize', setup)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', setup)
    }
  }, [])
  return <canvas ref={ref} className="particles" aria-hidden="true" />
}

export default function Hero() {
  return (
    <section id="home" className="hero">
      <Particles />
      <div className="glow g1" />
      <div className="glow g2" />
      <div className="wrap hero-in">
        <div className="hero-text">
          <p className="hello">Hi, I'm</p>
          <h1>{profile.name}</h1>
          <p className="sub">{profile.title}</p>
          <p className="lead">{profile.intro}</p>
          <p className="loc"><MapPin size={16} /> {profile.location}</p>
          <div className="cta">
            <a className="btn" href="#contact"><Mail size={18} /> Let's Connect</a>
            <a className="btn ghost" href="#projects"><FolderOpen size={18} /> View Projects</a>
            <a className="btn ghost" href={profile.resume} download><Download size={18} /> Download Resume</a>
          </div>
        </div>

        <div className="code glass" aria-hidden="true">
          <div className="dots"><i /><i /><i /><span>Saumya.java</span></div>
<pre>{`public class Saumya {

  String role = "Software Developer";

  String[] skills = {
    "Java", "C", "SQL",
    "JavaScript", "React", "Node.js"
  };

  public static void main(String[] args) {
    System.out.println("Open to work");
  }
}`}</pre>
        </div>
      </div>
    </section>
  )
}
