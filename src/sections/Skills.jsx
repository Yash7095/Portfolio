import { useRef } from 'react'
import { motion } from 'framer-motion'
import MarqueeText from '../components/MarqueeText'
import { RevealWords } from '../components/SplitText'

const categories = [
  {
    title: 'Frontend',
    color: '#61dafb',
    icon: '⚛',
    skills: [
      { name: 'React.js',        level: 90 },
      { name: 'JavaScript ES6+', level: 88 },
      { name: 'TypeScript',      level: 80 },
      { name: 'HTML5 / CSS3',    level: 86 },
      { name: 'Bootstrap',       level: 80 },
    ],
  },
  {
    title: 'Backend',
    color: '#8b5cf6',
    icon: '⚙',
    skills: [
      { name: 'Node.js',    level: 90 },
      { name: 'Express.js', level: 92 },
      { name: 'REST APIs',  level: 88 },
      { name: 'Socket.IO',  level: 78 },
      { name: 'JWT / RBAC', level: 83 },
    ],
  },
  {
    title: 'Mobile & Tools',
    color: '#06b6d4',
    icon: '🛠',
    skills: [
      { name: 'React Native', level: 80 },
      { name: 'Expo',         level: 78 },
      { name: 'Git / GitHub', level: 88 },
      { name: 'Swagger',      level: 80 },
    ],
  },
  {
    title: 'Database',
    color: '#f97316',
    icon: '🗄',
    skills: [
      { name: 'MongoDB',    level: 85 },
      { name: 'Mongoose',   level: 83 },
      { name: 'PostgreSQL', level: 82 },
    ],
  },
  {
    title: 'Testing & QA',
    color: '#f59e0b',
    icon: '🧪',
    skills: [
      { name: 'Jest',      level: 76 },
      { name: 'Supertest', level: 74 },
      { name: 'Postman',   level: 88 },
    ],
  },
  {
    title: 'Other',
    color: '#a855f7',
    icon: '🚀',
    skills: [
      { name: 'Python',     level: 72 },
      { name: 'C',          level: 68 },
      { name: 'MVC Pattern',level: 84 },
    ],
  },
]

const marqueeRows = [
  ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'TypeScript', 'JavaScript', 'Socket.IO', 'REST APIs', 'React Native', 'HTML5', 'CSS3'],
  ['JWT', 'RBAC', 'Jest', 'Supertest', 'Swagger', 'Postman', 'Git', 'GitHub', 'MVC', 'Expo', 'Bootstrap', 'Mongoose'],
  ['React Native', 'Expo', 'Python', 'C', 'Tailwind CSS', 'npm', 'PostgreSQL', 'MongoDB', 'Node.js', 'Express.js', 'Agile', 'REST APIs'],
]

const VP = { once: true, amount: 0.05 }

function TiltCard({ children, className = '', style = {} }) {
  const ref = useRef(null)

  const onMouseMove = e => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 18
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -18
    el.style.transform = `perspective(800px) rotateY(${x}deg) rotateX(${y}deg) scale3d(1.02,1.02,1.02)`
  }
  const onLeave = () => { if (ref.current) ref.current.style.transform = 'perspective(800px) rotateY(0) rotateX(0) scale3d(1,1,1)' }

  return (
    <div ref={ref} className={className} style={{ transition: 'transform 0.22s ease', transformStyle: 'preserve-3d', ...style }}
      onMouseMove={onMouseMove} onMouseLeave={onLeave}>
      {children}
    </div>
  )
}

function SkillBar({ name, level, color, delay }) {
  return (
    <div className="mb-3 last:mb-0">
      <div className="flex justify-between items-center mb-1.5">
        <span className="font-mono text-xs text-slate-400">{name}</span>
        <span className="font-mono text-[10px] text-slate-600">{level}%</span>
      </div>
      <div className="h-[2px] bg-slate-800/60 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}80)`, boxShadow: `0 0 8px ${color}60` }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-32 overflow-hidden" style={{ background: '#0a0f1e' }}>
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.04) 0%, transparent 70%)', filter: 'blur(80px)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-16">

        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={VP} transition={{ duration: 0.6 }} className="text-center mb-20">
          <p className="section-label mb-3">/ 02 &nbsp;—&nbsp; skills</p>
          <h2 className="section-title"><RevealWords delay={0.1}>Tech Stack</RevealWords></h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={VP} transition={{ delay: 0.3 }}
            className="font-mono text-slate-600 text-xs mt-3">
            // Technologies I build with daily
          </motion.p>
        </motion.div>

        {/* Marquee rows */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={VP} transition={{ delay: 0.2 }}
          className="mb-20 space-y-3 select-none overflow-hidden">
          {marqueeRows.map((row, ri) => (
            <div key={ri} className="overflow-hidden">
              <div className={ri % 2 === 0 ? 'marquee-track-left' : 'marquee-track-right'}>
                {[...row, ...row].map((tech, ti) => (
                  <span key={ti}
                    className="inline-flex items-center gap-2 mx-3 px-4 py-2 rounded-lg font-mono text-xs text-slate-500 skill-badge"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <span className="text-cyan-800">◆</span>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Skill cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map(({ title, color, icon, skills }, ci) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VP}
              transition={{ duration: 0.65, delay: ci * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard className="h-full">
                <div className="glass h-full" style={{ border: `1px solid ${color}18` }}>
                  <div className="h-[2px] rounded-t-2xl" style={{ background: `linear-gradient(90deg, ${color}, ${color}20)` }} />
                  <div className="p-5">
                    <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-800/40">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center text-base"
                        style={{ background: `${color}12`, border: `1px solid ${color}25` }}>
                        {icon}
                      </div>
                      <div>
                        <h3 className="font-mono font-semibold text-slate-200 text-sm">{title}</h3>
                        <span className="font-mono text-[10px] text-slate-600">{skills.length} skills</span>
                      </div>
                      <motion.div
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2.5, repeat: Infinity, delay: ci * 0.3 }}
                        className="ml-auto w-2 h-2 rounded-full flex-shrink-0"
                        style={{ background: color, boxShadow: `0 0 8px ${color}` }}
                      />
                    </div>
                    {skills.map((s, si) => (
                      <SkillBar key={s.name} {...s} color={color} delay={ci * 0.08 + si * 0.06} />
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
