import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Target, Users, Briefcase, Award } from 'lucide-react'
import SectionLabel from '../UI/SectionLabel'
import { SERVICES } from '../../data'
import { fadeUp, staggerContainer, cardHover } from '../../animations/variants'
import styles from './Services.module.css'

const ICONS: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
  Target, Users, Briefcase, Award,
}

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className={styles.section} id="services">
      <div className={styles.inner} ref={ref}>
        <motion.div
          className={styles.header}
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div variants={fadeUp}><SectionLabel>Portafolio de Servicios</SectionLabel></motion.div>
          <motion.h2 variants={fadeUp} className={styles.title}>
            Consultoría y <span className={styles.accent}>Mentoría</span>
          </motion.h2>
          <motion.p variants={fadeUp} className={styles.sub}>
            Soluciones estratégicas diseñadas para transformar líderes y organizaciones del sector financiero.
          </motion.p>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {SERVICES.map((s) => {
            const Icon = ICONS[s.icon]
            return (
              <motion.div
                key={s.title}
                variants={fadeUp}
                initial="rest"
                whileHover="hover"
                className={styles.card}
              >
                <motion.div variants={cardHover} className={styles.cardInner}>
                  <div className={styles.iconWrap}>
                    <Icon size={22} color="var(--c-ice)" />
                  </div>
                  <h3 className={styles.cardTitle}>{s.title}</h3>
                  <p className={styles.cardDesc}>{s.description}</p>
                  <div className={styles.tags}>
                    {s.tags.map((t) => (
                      <span key={t} className={styles.tag}>{t}</span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
