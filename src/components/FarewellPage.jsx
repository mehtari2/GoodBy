import { useMemo, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import './FarewellPage.css'

const PARAGRAPHS = [
  'سلام خدمت دوستان عزیز و گرامی بچه‌های تیم پارسیان.',
  'با اعلام تاسف و بابت یه سری شرایط، خیلی یهویی، از حضورتون مرخص می‌شم.',
  'ممنونم از تک‌تک‌تون که توی این چندین سال، کنارم بودید، لذت همکاری باهاتون رو بهم دادید، کمکم کردید، چیزای مختلفی رو بهم یاد دادید و تونستیم یه تجربه همکاری، تفریح و غیره رو به خوبی، برای همدیگه بسازیم.',
  'واقعاً خسته نباشید داره از طرف من برای همتون، که شبانه‌روز زحمت کشیدین، با هزاران سختی که واقعاً در جریانش هستیم و زحماتی که من به دوشتون گذاشتم.',
  'این خداحافظی آخر من با شما نیست چون قراره ارتباطاتمون حفظ بشه و حتی قوی‌تر هم بشه، به این صورت که هر کمکی که فکر می‌کنین از دست من برمیاد براتون، دریغ نخواهم کرد و اینکه آرزوی موفقیت من برای تک‌تکتون در هر کجا که هستید و خواهید بود، رو دارم و هیچوقت از یاد و خاطره من نخواهید رفت.',
]

const SIGNATURE = 'دوست‌دار شما: محمد حسین مهتری'

function FloatingParticles({ count = 40 }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 8 + 6,
        delay: Math.random() * 5,
        opacity: Math.random() * 0.5 + 0.15,
      })),
    [count],
  )

  return (
    <div className="particles" aria-hidden="true">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() > 0.5 ? 15 : -15, 0],
            opacity: [p.opacity, p.opacity * 1.8, p.opacity],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

function GlowOrbs() {
  return (
    <div className="glow-orbs" aria-hidden="true">
      <motion.div
        className="orb orb-1"
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="orb orb-2"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      <motion.div
        className="orb orb-3"
        animate={{ scale: [1, 1.1, 1], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
      />
    </div>
  )
}

function AnimatedParagraph({ text, index }) {
  return (
    <motion.p
      className="message-paragraph"
      initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.8,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <motion.span
        className="paragraph-accent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.12 + 0.2 }}
      />
      {text}
    </motion.p>
  )
}

export default function FarewellPage() {
  const [particleCount, setParticleCount] = useState(45)
  const { scrollYProgress } = useScroll()
  const headerY = useTransform(scrollYProgress, [0, 0.3], [0, -40])
  const cardScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.98])

  useEffect(() => {
    const update = () => setParticleCount(window.innerWidth < 768 ? 25 : 45)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return (
    <div className="farewell-page">
      <div className="bg-gradient" aria-hidden="true" />
      <GlowOrbs />
      <FloatingParticles count={particleCount} />

      <motion.header
        className="hero"
        style={{ y: headerY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      >
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3, type: 'spring', stiffness: 200 }}
        >
          <span className="badge-dot" />
          تیم پارسیان
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="title-line">یک</span>
          <span className="title-highlight">خداحافظی</span>
          <span className="title-line">نه آخر</span>
        </motion.h1>

        <motion.div
          className="hero-divider"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          پیامی از دل، برای دوستانی که همیشه در خاطر می‌مانند
        </motion.p>

        <motion.div
          className="scroll-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            ↓
          </motion.span>
        </motion.div>
      </motion.header>

      <motion.main className="content" style={{ scale: cardScale }}>
        <motion.div
          className="message-card"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="card-shimmer" aria-hidden="true" />

          <div className="message-body">
            {PARAGRAPHS.map((text, i) => (
              <AnimatedParagraph key={i} text={text} index={i} />
            ))}
          </div>

          <motion.div
            className="signature-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3 }}
          >
            <motion.div
              className="signature-line"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            />
            <p className="signature-text">{SIGNATURE}</p>
            <motion.div
              className="heart-icon"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            >
              💛
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.footer
          className="footer-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p>ارتباط ما ادامه دارد — همیشه در کنار شما</p>
        </motion.footer>
      </motion.main>
    </div>
  )
}
