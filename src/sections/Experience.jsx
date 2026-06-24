import { motion } from 'framer-motion'
import { RevealWords } from '../components/SplitText'

const milestones = [
  { year: 'Sep 2024', title: 'Started MERN Internship',        desc: 'Joined Alphasoft Technologies as MERN Stack Developer Intern',                          icon: '🚀', color: '#06b6d4' },
  { year: 'Oct 2024', title: 'First Full-Stack App Delivered',  desc: 'Built and shipped a complete MERN application in production',                           icon: '📦', color: '#61dafb' },
  { year: 'Dec 2024', title: 'API Architecture Deep Dive',      desc: 'Designed scalable REST APIs with Express.js following MVC patterns',                     icon: '⚙',  color: '#8b5cf6' },
  { year: 'Feb 2025', title: 'Internship Complete',              desc: 'Successfully completed 6-month internship at Alphasoft Technologies',                    icon: '🎯', color: '#22d3ee' },
  { year: 'Jul 2025', title: 'Junior Developer at Faspi',        desc: 'Joined Faspi Enterprises — independently managing backend for production ERP system',    icon: '🏢', color: '#f59e0b' },
  { year: 'Aug 2025', title: 'React Native Mobile Dev',          desc: 'Built and deployed cross-platform mobile screens using React Native + Expo',             icon: '📱', color: '#a855f7' },
  { year: 'Future',   title: 'Expanding Expertise',              desc: 'Deepening cloud architecture, TypeScript, and advanced system design knowledge',          icon: '⭐', color: '#f97316' },
]

const responsibilities = [
  'Architected scalable REST APIs using Node.js and Express.js following MVC architecture',
  'Built cross-platform mobile screens with React Native and Expo for production deployment',
  'Integrated third-party APIs for real-time stock market data and business workflows',
  'Implemented comprehensive API documentation using Swagger/OpenAPI specification',
  'Developed automated unit and integration test suites with Jest and Supertest',
  'Optimized backend performance and PostgreSQL database query efficiency',
  'Built and shipped MERN stack applications during internship at Alphasoft Technologies',
  'Maintained secure JWT authentication and role-based access control systems',
]

const techUsed = ['Node.js', 'Express.js', 'React.js', 'MongoDB', 'PostgreSQL', 'React Native', 'Jest', 'Swagger']

const VP = { once: true, amount: 0.05 }

function TimelineItem({ milestone, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={VP}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-10"
    >
      <div className="timeline-dot" style={{ top: 10, borderColor: milestone.color, boxShadow: `0 0 12px ${milestone.color}60` }} />
      <div className="glass p-4 glass-hover" style={{ border: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="flex items-start gap-3">
          <span className="text-lg flex-shrink-0">{milestone.icon}</span>
          <div>
            <div className="flex items-center gap-2 mb-0.5 flex-wrap">
              <span className="font-mono text-[10px] px-2 py-0.5 rounded"
                style={{ background: `${milestone.color}15`, color: milestone.color }}>
                {milestone.year}
              </span>
              <h4 className="font-semibold text-slate-200 text-sm">{milestone.title}</h4>
            </div>
            <p className="text-slate-500 text-xs leading-relaxed">{milestone.desc}</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="relative py-32 overflow-hidden" style={{ background: '#0f172a' }}>
      <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 70%)', filter: 'blur(80px)' }} />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-16">

        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={VP} transition={{ duration: 0.6 }} className="text-center mb-20">
          <p className="section-label mb-3">/ 04 &nbsp;—&nbsp; experience</p>
          <h2 className="section-title"><RevealWords delay={0.1}>Experience</RevealWords></h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          <motion.div initial={{ opacity: 0, x: -28 }} whileInView={{ opacity: 1, x: 0 }} viewport={VP}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
            <div className="glass overflow-hidden" style={{ border: '1px solid rgba(6,182,212,0.15)' }}>
              <div className="h-[2px]" style={{ background: 'linear-gradient(90deg, #06b6d4, #8b5cf6)' }} />

              <div className="p-8">
                <div className="flex items-start justify-between gap-4 mb-6 pb-6 border-b border-slate-800/50">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <motion.div
                        animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-2 h-2 rounded-full bg-green-400"
                        style={{ boxShadow: '0 0 8px rgba(34,197,94,0.8)' }}
                      />
                      <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full text-cyan-400"
                        style={{ background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.2)' }}>
                        Full-time · Current
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white">Junior Software Developer</h3>
                    <p className="font-mono text-slate-500 text-sm mt-0.5">Faspi Enterprises Private Limited</p>
                    <span className="font-mono text-slate-500 text-xs">Jul 2025 – Present</span>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="font-black text-4xl text-gradient">1+</div>
                    <div className="font-mono text-slate-600 text-xs">years exp.</div>
                  </div>
                </div>

                <div className="mb-6 pb-4 border-b border-slate-800/50">
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded"
                    style={{ background: 'rgba(139,92,246,0.1)', color: '#a855f7', border: '1px solid rgba(139,92,246,0.2)' }}>
                    Internship · Previous
                  </span>
                  <p className="font-semibold text-slate-300 text-sm mt-1">MERN Stack Developer Intern</p>
                  <p className="font-mono text-slate-500 text-xs">Alphasoft Technologies · Sep 2024 – Feb 2025</p>
                </div>

                <div className="mb-8">
                  <h4 className="font-mono text-[10px] uppercase tracking-widest text-slate-600 mb-4">What I Do</h4>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {responsibilities.map((item, i) => (
                      <motion.div key={i}
                        initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }}
                        viewport={VP} transition={{ delay: i * 0.05 }}
                        className="flex items-start gap-2.5 text-xs"
                      >
                        <div className="w-1 h-1 rounded-full bg-cyan-600 mt-1.5 flex-shrink-0" />
                        <span className="text-slate-400 leading-relaxed">{item}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-widest text-slate-600 mb-3">Tech Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {techUsed.map((t, i) => (
                      <motion.span key={t}
                        initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }}
                        viewport={VP} transition={{ delay: i * 0.04 }}
                        className="font-mono text-xs px-3 py-1.5 rounded-lg text-cyan-400"
                        style={{ background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)' }}
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <div>
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={VP}
              className="font-mono text-[10px] uppercase tracking-widest text-slate-600 mb-6">
              // Career timeline
            </motion.p>
            <div className="relative">
              <div className="timeline-line" />
              <div className="space-y-4">
                {milestones.map((m, i) => <TimelineItem key={i} milestone={m} index={i} />)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
