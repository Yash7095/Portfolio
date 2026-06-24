import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const terminalLines = [
  { prompt: '$', cmd: 'whoami',            output: 'yash-gupta · full-stack-developer' },
  { prompt: '$', cmd: 'cat stack.txt',     output: 'React.js | Node.js | Express.js | MongoDB | PostgreSQL' },
  { prompt: '$', cmd: 'echo $STATUS',      output: 'Available for opportunities ✓' },
  { prompt: '$', cmd: './connect --email', output: '7095yash@gmail.com' },
]

const navLinks = [
  { label: 'About',      id: 'about'      },
  { label: 'Skills',     id: 'skills'     },
  { label: 'Projects',   id: 'projects'   },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact',    id: 'contact'    },
]

export default function Footer() {
  const [visibleLines, setVisibleLines] = useState(1)

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleLines(prev => {
        if (prev >= terminalLines.length) { clearInterval(timer); return prev }
        return prev + 1
      })
    }, 1400)
    return () => clearInterval(timer)
  }, [])

  const scrollTo = id => {
    const el = document.getElementById(id)
    if (el) window.scrollTo({ top: el.offsetTop, behavior: 'smooth' })
  }

  return (
    <footer className="relative overflow-hidden" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-start mb-12">

          {/* Terminal */}
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="glass p-5 font-mono" style={{ border: '1px solid rgba(6,182,212,0.12)' }}>
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-800/60">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full" style={{ background: 'rgba(239,68,68,0.55)' }} />
                  <div className="w-3 h-3 rounded-full" style={{ background: 'rgba(234,179,8,0.55)' }} />
                  <div className="w-3 h-3 rounded-full" style={{ background: 'rgba(34,197,94,0.55)' }} />
                </div>
                <span className="ml-2 text-xs text-slate-600">terminal — yash@portfolio</span>
              </div>
              <div className="space-y-3">
                {terminalLines.slice(0, visibleLines).map((line, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="space-y-0.5">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-green-500">{line.prompt}</span>
                      <span className="text-cyan-400">{line.cmd}</span>
                    </div>
                    <div className="text-xs pl-4 text-slate-500">{line.output}</div>
                  </motion.div>
                ))}
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-green-500">$</span>
                  <motion.span animate={{ opacity: [1, 0] }} transition={{ duration: 0.7, repeat: Infinity }} className="text-cyan-400">█</motion.span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Info column */}
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', boxShadow: '0 0 20px rgba(6,182,212,0.3)' }}>
                <span className="font-mono font-bold text-white text-lg">Y</span>
              </div>
              <div>
                <div className="font-bold text-slate-200">Yash Gupta</div>
                <div className="font-mono text-slate-600 text-xs">Full Stack Developer</div>
              </div>
            </div>

            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              Building scalable web and mobile applications with the MERN stack and modern JavaScript ecosystem.
              1+ year of professional experience shipping production-grade software.
            </p>

            <div className="flex gap-3 mb-8">
              {[
                { label: 'GitHub',   href: 'https://github.com/Yash7095',
                  icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" /></svg> },
                { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yash-gupta7095',
                  icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg> },
                { label: 'Email',    href: 'mailto:7095yash@gmail.com',
                  icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg> },
              ].map(({ label, href, icon }) => (
                <a key={label} href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  title={label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 text-slate-600"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
                  onMouseEnter={e => { e.currentTarget.style.color = '#06b6d4'; e.currentTarget.style.borderColor = 'rgba(6,182,212,0.3)'; e.currentTarget.style.background = 'rgba(6,182,212,0.07)' }}
                  onMouseLeave={e => { e.currentTarget.style.color = '#475569'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)' }}>
                  {icon}
                </a>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {navLinks.map(({ label, id }) => (
                <button key={id} onClick={() => scrollTo(id)}
                  className="text-left py-1.5 font-mono text-xs text-slate-600 hover:text-cyan-500 transition-colors">
                  <span className="text-cyan-800 mr-1.5">→</span>{label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <p className="font-mono text-xs text-slate-700">
            <span className="text-cyan-900">// </span>
            Designed &amp; Built by Yash Gupta · {new Date().getFullYear()}
          </p>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="font-mono text-xs text-slate-700">Open to opportunities</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
