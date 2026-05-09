import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { CheckCircle2 } from 'lucide-react'
import SectionLabel from '../UI/SectionLabel'
import { fadeUp, slideInLeft, slideInRight, staggerContainer } from '../../animations/variants'
import styles from './About.module.css'

const SKILLS = ['Gerencia Bancaria', 'Estrategia de Talento', 'Finanzas Corporativas', 'Dirección de Organizaciones', 'Liderazgo Estratégico', 'Gestión del Propósito']

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className={styles.section} id="about" ref={ref}>
      <motion.div
        className={styles.grid}
        variants={staggerContainer}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        {/* Visual side */}
        <motion.div variants={slideInLeft} className={styles.visual}>
          <div className={styles.card}>
            <div className={styles.avatar}>
              <img src="/jazmin_about.jpg" alt="Jazmín Varon" className={styles.avatarImg} />
            </div>
            <div className={styles.orb1} />
            <div className={styles.orb2} />
            <div className={styles.scanline} />
          </div>
          <div className={styles.exp}>
            <span className={styles.expNum}>15</span>
            <span className={styles.expText}>años de<br />experiencia</span>
          </div>
        </motion.div>

        {/* Text side */}
        <motion.div variants={slideInRight} className={styles.text}>
          <motion.div variants={fadeUp}>
            <SectionLabel>Sobre Mí</SectionLabel>
          </motion.div>

          <motion.h2 variants={fadeUp} className={styles.title}>
            Jazmín Eliana Varón Santamaría <br />
            <span className={styles.accent}>Gerente Bancaria & Estratega</span>
          </motion.h2>

          <motion.p variants={fadeUp} className={styles.tagline}>
            Finanzas con Propósito.
          </motion.p>

          <motion.p variants={fadeUp} className={styles.desc}>
            Transformo resultados financieros a través del potencial humano. Con una maestría en Dirección de Organizaciones y años de experiencia en el sector bancario, he aprendido que el éxito de una entidad no reside solo en sus números, sino en la alineación estratégica de sus equipos.
          </motion.p>

          <motion.p variants={fadeUp} className={styles.desc}>
            Mi enfoque combina el rigor técnico de la gerencia financiera con la visión humanista de la gestión del talento. Creo firmemente que el liderazgo femenino en la banca no necesita demostrar más, necesita mayor visibilidad. Mi propósito es ayudar a líderes y organizaciones a transitar del nivel operativo al estratégico, construyendo equipos armónicos, productivos y con propósito.
          </motion.p>

          <motion.div variants={staggerContainer} className={styles.skills}>
            {SKILLS.map((s) => (
              <motion.div key={s} variants={fadeUp} className={styles.skill}>
                <CheckCircle2 size={15} color="var(--c-ice)" />
                {s}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
