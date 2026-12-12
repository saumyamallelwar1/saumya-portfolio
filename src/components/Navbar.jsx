import { useEffect, useState } from 'react'
import { Menu, X, Sun, Moon, Download } from 'lucide-react'
import { nav, profile } from '../data/content'

export default function Navbar({ theme, toggle }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 20)
      let cur = 'home'
      nav.forEach((n) => {
        const el = document.getElementById(n.toLowerCase())
        if (el && el.getBoundingClientRect().top < 150) cur = n.toLowerCase()
      })
      setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${solid ? 'solid' : ''}`}>
      <div className="wrap nav-in">
        <a href="#home" className="logo" aria-label="Home">{'<'}{profile.first}{' />'}</a>
        <nav aria-label="Primary" id="primary-nav" className={`links ${open ? 'open' : ''}`}>
          {nav.map((n) => (
            <a
              key={n}
              href={`#${n.toLowerCase()}`}
              className={active === n.toLowerCase() ? 'act' : ''}
              onClick={() => setOpen(false)}
            >
              {n}
            </a>
          ))}
          <a className="btn sm" href={profile.resume} download onClick={() => setOpen(false)}>
            <Download size={16} /> Download Resume
          </a>
        </nav>
        <div className="nav-actions">
          <button className="icon-btn" onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="icon-btn menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="primary-nav" aria-label="Menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}
