import { Twitter, Linkedin, Instagram } from 'lucide-react'
import { NAV_LINKS } from '../../data'
import styles from './Footer.module.css'

const SOCIALS = [
  { icon: Twitter, href: 'https://x.com/jaz_santa61193', label: 'X' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/jazminelianavaronsantamaria?utm_source=share_via&utm_content=profile&utm_medium=member_ios', label: 'LinkedIn' },
  { icon: Instagram, href: 'https://www.instagram.com/yevarons/', label: 'Instagram' },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <a href="#" className={styles.logo}>
              <span className={styles.dot} />JAZMIN VARON
            </a>
            <p className={styles.tagline}>
              Diseño premium. Tecnología de vanguardia.<br />Experiencias que perduran.
            </p>
          </div>

          <nav className={styles.nav}>
            <span className={styles.navLabel}>Navegación</span>
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className={styles.navLink}>{l.label}</a>
            ))}
          </nav>

          <div className={styles.contact}>
            <span className={styles.navLabel}>Contacto</span>
            <a href="mailto:varonjazmin@gmail.com" className={styles.navLink}>varonjazmin@gmail.com</a>
            <a href="tel:+573115416060" className={styles.navLink}>+57 311 541 6060</a>
            <p className={styles.navLink} style={{ cursor: 'default' }}>Cali</p>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>© {new Date().getFullYear()} Jazmín Varon. Todos los derechos reservados.</p>
          <div className={styles.socials}>
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} aria-label={label} className={styles.social}>
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
