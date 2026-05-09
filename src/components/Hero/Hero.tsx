import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Sparkles } from 'lucide-react'
import MagneticButton from '../UI/MagneticButton'
import { fadeUp, staggerContainer, fadeIn } from '../../animations/variants'
import ErrorBoundary from '../UI/ErrorBoundary'
import styles from './Hero.module.css'

const HeroScene = lazy(() => import('./HeroScene'))

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      {/* 3D background */}
      <div className={styles.canvas}>
        <ErrorBoundary fallback={<div className={styles.canvasFallback} />}>
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </ErrorBoundary>
      </div>

      {/* Gradient overlays */}
      <div className={styles.gradientBottom} />
      <div className={styles.gradientLeft} />

      {/* Content */}
      <motion.div
        className={styles.content}
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={fadeUp} className={styles.badge}>
          <Sparkles size={13} />
          Jazmín Varon
        </motion.div>

        <motion.h1 variants={fadeUp} className={styles.heading}>
          Marca <br />
          <span className={styles.gradient}>Personal</span> <br />
          de Alto Impacto
        </motion.h1>

        <motion.p variants={fadeUp} className={styles.sub}>
          Transformo visiones en experiencias digitales memorables. 
          Estrategia, diseño y tecnología para potenciar tu marca.
        </motion.p>

        <motion.div variants={fadeUp} className={styles.actions}>
          <MagneticButton href="#portfolio" variant="primary">
            Mi Portafolio
          </MagneticButton>
          <MagneticButton href="#about" variant="outline">
            Sobre mí
          </MagneticButton>
        </motion.div>

        <motion.div variants={fadeIn} className={styles.stats}>
          {[['10+', 'Años'], ['500+', 'Impacto'], ['100%', 'Pasión']].map(([n, l]) => (
            <div key={l} className={styles.stat}>
              <span className={styles.statNum}>{n}</span>
              <span className={styles.statLabel}>{l}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Portrait */}
      <motion.div 
        className={styles.portrait}
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <img src="/jazmin.png" alt="Jazmín Varon" className={styles.portraitImg} />
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        className={styles.scroll}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={18} />
        </motion.div>
      </motion.a>
    </section>
  )
}
