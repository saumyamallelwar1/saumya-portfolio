import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'
import { profile } from '../data/content'

export default function Footer() {
  const mail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`
  return (
    <footer className="footer">
      <div className="wrap foot-in">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <div className="social">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Linkedin size={18} />
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Github size={18} />
          </a>
          <a href={mail} target="_blank" rel="noopener noreferrer" aria-label="Email">
            <Mail size={18} />
          </a>
          <a href="#home" aria-label="Back to top">
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}
