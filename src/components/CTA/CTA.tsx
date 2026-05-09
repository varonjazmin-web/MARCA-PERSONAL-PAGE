import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Send } from 'lucide-react'
import MagneticButton from '../UI/MagneticButton'
import { fadeUp, staggerContainer } from '../../animations/variants'
import styles from './CTA.module.css'

export default function CTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className={styles.section} id="cta" ref={ref}>
      <div className={styles.bg}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
        <div className={styles.grid_lines} />
      </div>

      <motion.div
        className={styles.content}
        variants={staggerContainer}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.div variants={fadeUp} className={styles.icon}>
          <Mail size={28} color="var(--c-ice)" />
        </motion.div>

        <motion.h2 variants={fadeUp} className={styles.title}>
          ¿Listo para crear algo<br />
          <span className={styles.accent}>extraordinario?</span>
        </motion.h2>

        <motion.p variants={fadeUp} className={styles.sub}>
          Cuéntame tu proyecto. Respondo en menos de 24 horas con una propuesta personalizada.
        </motion.p>

        <motion.div variants={fadeUp} className={styles.form}>
          <input
            type="email"
            placeholder="tu@email.com"
            className={styles.input}
            aria-label="Email"
          />
          <MagneticButton variant="primary">
            <Send size={16} />
            Enviar mensaje
          </MagneticButton>
        </motion.div>

        <motion.div variants={fadeUp} className={styles.contactInfo}>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Email</span>
            <a href="mailto:varonjazmin@gmail.com" className={styles.infoValue}>varonjazmin@gmail.com</a>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Teléfono</span>
            <a href="tel:+573115416060" className={styles.infoValue}>[+57] 311 541 6060</a>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Ubicación</span>
            <span className={styles.infoValue}>Cali</span>
          </div>
        </motion.div>

        <motion.p variants={fadeUp} className={styles.note}>
          Sin spam. Sin compromisos. Solo conversaciones que valen la pena.
        </motion.p>
      </motion.div>
    </section>
  )
}
