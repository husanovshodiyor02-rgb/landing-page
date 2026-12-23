import React, { useState } from 'react'
import heroImg from './assets/hero.png'
import './App.css'

const NAV_LINKS = ['Home', 'Features', 'How it works', 'Pricing']

const FEATURES = [
  {
    
    icon: '🤖',
    title: 'AI-Powered Coding',
    desc: 'Kiro writes the code so you can focus on architecture, decisions, and what truly matters.',
  },
  {
    icon: '⚡',
    title: 'Instant Context',
    desc: 'Kiro reads your entire codebase, understands your stack, and jumps straight to work.',
  },
  {
    icon: '🔍',
    title: 'Smart Reviews',
    desc: 'Get deep behavioral code reviews — not just lint warnings, real insight into your logic.',
  },
  {
    icon: '🛠️',
    title: 'Full Tool Access',
    desc: 'File editing, terminal commands, web search, MCP servers — Kiro handles it all natively.',
  },
  {
    icon: '🔒',
    title: 'Secure by Design',
    desc: 'Destructive actions require confirmation. Your secrets stay yours.',
  },
  {
    icon: '🌐',
    title: 'Works Everywhere',
    desc: 'Kiro CLI, Kiro IDE, Kiro Web, Kiro Crew — pick the client that fits your flow.',
  },
]

const STEPS = [
  { num: '01', title: 'Describe your task', desc: 'Tell Kiro what you want to build in plain language.' },
  { num: '02', title: 'Kiro reads the codebase', desc: 'It explores files, configs, and dependencies — no copy-paste needed.' },
  { num: '03', title: 'Code is written & verified', desc: 'Kiro implements, builds, and runs tests automatically.' },
  { num: '04', title: 'You review & ship', desc: 'Stay in control. Every change is transparent and reversible.' },
]

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    desc: 'Explore Kiro at no cost.',
    features: ['50 AI requests/day', 'Kiro IDE access', 'Community support'],
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$19',
    desc: 'For developers who ship daily.',
    features: ['Unlimited requests', 'All clients (CLI, Web, Crew)', 'Priority support', 'MCP integrations', 'Advanced agents'],
    highlight: true,
  },
  {
    name: 'Team',
    price: '$49',
    desc: 'Built for collaborative teams.',
    features: ['Everything in Pro', 'Team workspaces', 'SSO & audit logs', 'Dedicated onboarding', 'SLA guarantee'],
    highlight: false,
  },
]

const TESTIMONIALS = [
  { name: 'Sarah K.', role: 'Senior Engineer @ Vercel', text: 'Kiro saved me hours on a refactor I was dreading. It read the whole repo and just did it.' },
  { name: 'Alex M.', role: 'Indie Developer', text: "It's like pair programming with someone who never gets tired and always knows the codebase." },
  { name: 'James T.', role: 'CTO @ Stealth Startup', text: 'We onboarded our entire team to Kiro in a day. Velocity doubled in the first week.' },
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-[#08080d] text-white font-sans antialiased selection:bg-violet-600/40">

      {/* ───── Navbar ───── */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-black/50 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center font-bold text-sm shadow-lg shadow-violet-900/50">K</div>
            <span className="font-bold text-lg tracking-tight">Kiro</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <a key={l} href={`#${l.toLowerCase().replace(/\s/g, '-')}`}
                className="text-sm text-white/50 hover:text-white transition-colors duration-200">
                {l}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a href="#pricing" className="text-sm text-white/50 hover:text-white transition-colors px-4 py-2">
              Log in
            </a>
            <a href="#pricing"
              className="px-4 py-2 rounded-full bg-violet-600 hover:bg-violet-500 transition-colors text-sm font-medium shadow-lg shadow-violet-900/40">
              Get started free
            </a>
          </div>

          <button className="md:hidden p-2 text-white/60 hover:text-white" onClick={() => setMenuOpen(!menuOpen)}>
            <div className={`w-5 h-0.5 bg-current transition-all mb-1.5 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <div className={`w-5 h-0.5 bg-current transition-all mb-1.5 ${menuOpen ? 'opacity-0' : ''}`} />
            <div className={`w-5 h-0.5 bg-current transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-black/90 backdrop-blur border-t border-white/5 px-6 py-4 flex flex-col gap-4">
            {NAV_LINKS.map((l) => (
              <a key={l} href={`#${l.toLowerCase().replace(/\s/g, '-')}`}
                className="text-sm text-white/60 hover:text-white py-1" onClick={() => setMenuOpen(false)}>
                {l}
              </a>
            ))}
            <a href="#pricing" className="mt-2 text-center py-3 rounded-full bg-violet-600 text-sm font-medium">
              Get started free
            </a>
          </div>
        )}
      </header>

      {/* ───── Hero ───── */}
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-16">
        {/* Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-violet-700/15 rounded-full blur-[140px]" />
          <div className="absolute top-20 right-10 w-72 h-72 bg-purple-800/20 rounded-full blur-[80px]" />
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-32 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-medium mb-8 backdrop-blur">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            AI-powered development environment
          </div>

          <h1 className="text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[1.05] tracking-tighter mb-6 max-w-5xl mx-auto">
            You design.<br />
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Kiro builds.
            </span>
          </h1>

          <p className="text-white/40 text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
            Kiro is the AI dev environment that writes code, runs tests, reads your whole codebase,
            and ships — while you stay in control.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            <a href="#pricing"
              className="px-8 py-4 rounded-full bg-violet-600 hover:bg-violet-500 transition-colors font-semibold text-sm shadow-2xl shadow-violet-900/50">
              Start for free →
            </a>
            <a href="#how-it-works"
              className="px-8 py-4 rounded-full border border-white/10 hover:border-white/25 transition-colors font-medium text-sm text-white/60 hover:text-white">
              See how it works
            </a>
          </div>

          {/* Hero visual */}
          <div className="relative max-w-2xl mx-auto">
            {/* Glow slab (your image inspiration) */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-4/5 h-20 rounded-[2rem] bg-gradient-to-r from-violet-700 via-purple-500 to-indigo-600 blur-2xl opacity-60" />
            <div className="relative rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 shadow-2xl">
              {/* Fake terminal / editor */}
              <div className="flex items-center gap-2 mb-5">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
                <span className="ml-3 text-xs text-white/20 font-mono">kiro — workspace</span>
              </div>
              <div className="text-left font-mono text-sm space-y-2">
                <p><span className="text-violet-400">user</span><span className="text-white/30"> → </span><span className="text-white/80">add pagination to the /users API</span></p>
                <p className="text-white/30">Reading codebase...</p>
                <p><span className="text-green-400">✓</span> <span className="text-white/50">Found route handler in <span className="text-violet-300">src/routes/users.ts</span></span></p>
                <p><span className="text-green-400">✓</span> <span className="text-white/50">Updated query layer with limit/offset</span></p>
                <p><span className="text-green-400">✓</span> <span className="text-white/50">Tests passing — 24/24</span></p>
                <p className="flex items-center gap-2"><span className="text-violet-400">kiro</span><span className="text-white/30"> → </span><span className="text-white/80">Done. PR is ready.</span><span className="w-2 h-4 bg-violet-400 animate-pulse inline-block ml-1 rounded-sm" /></p>
              </div>

              {/* Hero image */}
              <div className="mt-6 flex justify-center">
                <img src={heroImg} alt="Kiro AI" className="w-28 h-28 object-contain opacity-80 drop-shadow-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───── Logos / social proof ───── */}
      <section className="py-16 border-y border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-white/25 text-sm mb-10 uppercase tracking-widest">Trusted by developers at</p>
          <div className="flex flex-wrap justify-center gap-10 items-center">
            {['Vercel', 'Stripe', 'Linear', 'Notion', 'Figma', 'Supabase'].map((co) => (
              <span key={co} className="text-white/20 font-semibold text-lg hover:text-white/50 transition-colors cursor-default">{co}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Features ───── */}
      <section id="features" className="py-32 relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-800/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
              Your AI dev partner,<br />
              <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">not just an autocomplete</span>
            </h2>
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              Kiro doesn't suggest snippets — it ships complete, working features.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f) => (
              <div key={f.title}
                className="group p-7 rounded-2xl bg-white/[0.025] border border-white/5
                           hover:bg-white/[0.055] hover:border-violet-500/25 transition-all duration-300">
                <span className="text-3xl mb-5 block">{f.icon}</span>
                <h3 className="font-semibold text-white mb-2 text-base">{f.title}</h3>
                <p className="text-sm text-white/35 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── How it works ───── */}
      <section id="how-it-works" className="py-32 relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] bg-violet-800/10 rounded-full blur-[120px]" />
        </div>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">How Kiro works</h2>
            <p className="text-white/40 text-lg">From idea to production in four steps.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {STEPS.map((s, i) => (
              <div key={s.num} className="relative">
                {i < STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-violet-500/30 to-transparent z-10" />
                )}
                <div className="p-6 rounded-2xl bg-white/[0.025] border border-white/5 h-full">
                  <span className="text-4xl font-black bg-gradient-to-b from-violet-400/60 to-transparent bg-clip-text text-transparent mb-4 block">
                    {s.num}
                  </span>
                  <h3 className="font-semibold text-white mb-2">{s.title}</h3>
                  <p className="text-sm text-white/35 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Testimonials ───── */}
      <section className="py-24 border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight">What developers say</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="p-7 rounded-2xl bg-white/[0.025] border border-white/5">
                <p className="text-white/60 text-sm leading-relaxed mb-6">"{t.text}"</p>
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-white/35 mt-0.5">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Pricing ───── */}
      <section id="pricing" className="py-32 relative">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-64 bg-violet-800/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Simple, honest pricing</h2>
            <p className="text-white/40 text-lg">Start free, upgrade when you're ready.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 items-center">
            {PLANS.map((plan) => (
              <div key={plan.name}
                className={`relative rounded-2xl border p-8 transition-all duration-300
                  ${plan.highlight
                    ? 'bg-gradient-to-b from-violet-600/15 to-purple-900/10 border-violet-500/30 scale-[1.04] shadow-2xl shadow-violet-900/20'
                    : 'bg-white/[0.025] border-white/5 hover:border-white/10'}`}>
                {plan.highlight && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-violet-600 text-xs font-semibold shadow-lg">
                    Most Popular
                  </span>
                )}
                <h3 className="text-lg font-bold mb-1">{plan.name}</h3>
                <p className="text-white/35 text-sm mb-6">{plan.desc}</p>
                <div className="mb-1">
                  <span className="text-5xl font-extrabold">{plan.price}</span>
                </div>
                <p className="text-white/25 text-sm mb-8">per month</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-white/55">
                      <span className="text-violet-400 text-base">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <a href="#contact"
                  className={`block text-center py-3 rounded-full text-sm font-semibold transition-colors
                    ${plan.highlight
                      ? 'bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-900/40'
                      : 'border border-white/10 hover:border-white/25 text-white/60 hover:text-white'}`}>
                  Get started
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── CTA ───── */}
      <section id="contact" className="py-32">
        <div className="max-w-3xl mx-auto px-6 text-center">
          {/* Big glow */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-96 h-96 bg-violet-700/20 rounded-full blur-[80px]" />
            </div>
            <h2 className="relative text-5xl md:text-6xl font-extrabold tracking-tighter mb-4">
              Ship faster.<br />
              <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                Stay in control.
              </span>
            </h2>
          </div>
          <p className="text-white/40 text-xl mb-12 mt-6">
            Join 12,000+ developers who let Kiro handle the boilerplate.
          </p>

          {submitted ? (
            <div className="inline-flex items-center gap-3 px-8 py-5 rounded-2xl bg-violet-600/15 border border-violet-500/25 text-violet-300 text-lg">
              🎉 You're on the list — we'll be in touch soon!
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email" required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-5 py-4 rounded-full bg-white/[0.05] border border-white/10
                           focus:outline-none focus:border-violet-500/50 text-sm placeholder-white/15"
              />
              <button type="submit"
                className="px-7 py-4 rounded-full bg-violet-600 hover:bg-violet-500 transition-colors text-sm font-semibold whitespace-nowrap shadow-lg shadow-violet-900/40">
                Get early access
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ───── Footer ───── */}
      <footer className="border-t border-white/5 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-violet-500 to-purple-700" />
            <span className="font-bold text-sm">Kiro</span>
            <span className="text-white/20 text-sm ml-2">© 2025</span>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            {['Docs', 'Blog', 'Changelog', 'GitHub', 'Twitter', 'Privacy', 'Terms'].map((l) => (
              <a key={l} href="#" className="text-white/25 hover:text-white/70 text-sm transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </footer>

    </div>
  )
}
