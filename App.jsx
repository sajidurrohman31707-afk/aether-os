import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Layers,
  Cpu,
  ShieldCheck,
  Zap,
  Globe,
  ArrowLeft,
  X,
  Menu,
  Sliders,
  Play,
  Copy,
  Check,
  ChevronRight,
  Monitor,
  Smartphone,
  Eye,
  Compass,
} from 'lucide-react';

const THEMES = {
  obsidian: {
    name: 'Obsidian',
    bg: 'from-[#050508] via-[#0b0d17] to-[#050508]',
    orb1: 'bg-blue-600/30',
    orb2: 'bg-violet-600/25',
    orb3: 'bg-cyan-500/20',
    accent: 'from-blue-400 to-violet-400',
    pill: 'bg-white/15 border-white/25',
  },
  aurora: {
    name: 'Aurora',
    bg: 'from-[#040914] via-[#0c1a2e] to-[#090814]',
    orb1: 'bg-emerald-500/25',
    orb2: 'bg-sky-500/25',
    orb3: 'bg-indigo-500/25',
    accent: 'from-emerald-300 to-sky-400',
    pill: 'bg-emerald-400/15 border-emerald-300/30',
  },
  crystal: {
    name: 'Crystal',
    bg: 'from-[#0c0e14] via-[#1a1f2e] to-[#0c0e14]',
    orb1: 'bg-slate-300/20',
    orb2: 'bg-blue-300/20',
    orb3: 'bg-violet-300/20',
    accent: 'from-white to-slate-300',
    pill: 'bg-white/20 border-white/35',
  },
};

const NAV_ITEMS = [
  { id: 'hero', label: 'Overview' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'lab', label: 'Optics Lab' },
  { id: 'deploy', label: 'Deploy' },
];

const BENTO_CARDS = [
  {
    id: 'optics',
    title: 'Spatial Refraction',
    subtitle: 'Real-time multi-layer backdrop blur with specular edge highlights.',
    icon: Layers,
    span: 'md:col-span-2',
    badge: 'Core Engine',
    details:
      'Every surface computes dynamic depth perception using GPU-composited backdrop filters, inner luminous borders, and subtle light falloff that adapts smoothly across dark and high-contrast environments.',
    specs: ['GPU-accelerated layers', 'Specular 1px rim lighting', 'Adaptive contrast fallback'],
  },
  {
    id: 'motion',
    title: 'Spatial Focus Morph',
    subtitle: 'Tap any surface to zoom it forward while the background blurs away.',
    icon: Sparkles,
    span: 'md:col-span-1',
    badge: '60 FPS',
    details:
      'Interactive cards use spring-inspired cubic-bezier curves to smoothly elevate the active tab while pushing the background stage down in scale and depth. Pressing Back reverses the motion seamlessly.',
    specs: ['Spring cubic-bezier easing', 'Reverse return transitions', 'Reduced-motion safe'],
  },
  {
    id: 'performance',
    title: 'Zero-Jank Compositor',
    subtitle: 'Optimized transform and opacity pipelines for mobile & desktop.',
    icon: Zap,
    span: 'md:col-span-1',
    badge: 'Performance',
    details:
      'By avoiding layout-thrashing animations and limiting simultaneous blur passes, AETHER OS maintains fluid responsiveness even on mid-range smartphones and laptops without dedicated GPUs.',
    specs: ['No layout shifts (CLS 0)', 'Minimal JS footprint', 'Graceful CSS fallback'],
  },
  {
    id: 'adaptive',
    title: 'Fluid Responsive Grid',
    subtitle: 'Dedicated layouts tailored for phones, tablets, and wide displays.',
    icon: Monitor,
    span: 'md:col-span-2',
    badge: 'Cross-Device',
    details:
      'Touch targets, navigation pills, and typography scale fluidly from compact Android and iPhone screens to ultrawide desktop monitors with zero horizontal overflow.',
    specs: ['Touch-first ergonomics', 'Fluid typographic scale', 'Mobile pill drawer'],
  },
  {
    id: 'security',
    title: 'Accessibility First',
    subtitle: 'Keyboard navigation, focus rings, and screen-reader semantics.',
    icon: ShieldCheck,
    span: 'md:col-span-1',
    badge: 'A11y',
    details:
      'Press Escape to close any focused card, navigate seamlessly using Tab, and automatically respect system-level prefers-reduced-motion settings.',
    specs: ['Escape key support', 'Visible focus states', 'Semantic HTML5'],
  },
  {
    id: 'hosting',
    title: 'Zero-Cost Global Deploy',
    subtitle: 'Ready for Cloudflare Pages, Vercel, and GitHub Pages.',
    icon: Globe,
    span: 'md:col-span-2',
    badge: 'Free Tier',
    details:
      'Built on standard Vite + React + Tailwind CSS with no paid backend dependencies. Connect your GitHub repository to deploy globally with automatic HTTPS on a free platform subdomain.',
    specs: ['Automatic HTTPS', 'Git-driven CI/CD', 'Sub-second builds'],
  },
];

function TactileButton({ children, onClick, className = '', ariaLabel }) {
  const [ripples, setRipples] = useState([]);

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now() + Math.random();
    setRipples((prev) => [...prev, { id, x, y }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);
    if (onClick) onClick(e);
  };

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={handleClick}
      className={`relative overflow-hidden transition-transform active:scale-[0.96] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${className}`}
    >
      {children}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          style={{ left: ripple.x, top: ripple.y }}
          className="glass-ripple pointer-events-none absolute h-16 w-16 rounded-full bg-white/30"
        />
      ))}
    </button>
  );
}

export default function App() {
  const [themeKey, setThemeKey] = useState('obsidian');
  const [activeNav, setActiveNav] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [focusedItem, setFocusedItem] = useState(null);
  const [isClosing, setIsClosing] = useState(false);

  const [glassBlur, setGlassBlur] = useState(20);
  const [glassOpacity, setGlassOpacity] = useState(10);
  const [focusBlurDepth, setFocusBlurDepth] = useState(20);
  const [motionSpeed, setMotionSpeed] = useState(1);

  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [copiedCmd, setCopiedCmd] = useState('');

  const closeTimerRef = useRef(null);
  const theme = THEMES[themeKey];

  const transitionMs = Math.round(380 / motionSpeed);

  const openFocus = (item) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setIsClosing(false);
    setFocusedItem(item);
  };

  const closeFocus = () => {
    if (!focusedItem) return;
    setIsClosing(true);
    closeTimerRef.current = setTimeout(() => {
      setFocusedItem(null);
      setIsClosing(false);
    }, transitionMs);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && focusedItem) {
        closeFocus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 18;
      const y = (e.clientY / window.innerHeight - 0.5) * 18;
      setMouseOffset({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (id) => {
    setActiveNav(id);
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const copyCommand = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(key);
    setTimeout(() => setCopiedCmd(''), 2000);
  };

  const isStageBlurred = focusedItem !== null && !isClosing;

  return (
    <div className={`relative min-h-screen bg-gradient-to-br ${theme.bg} text-white transition-colors duration-700`}>
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className={`animate-pulse-glow absolute -top-32 -left-32 h-[32rem] w-[32rem] rounded-full blur-[120px] ${theme.orb1}`}
        />
        <div
          className={`animate-pulse-glow absolute top-1/3 -right-24 h-[28rem] w-[28rem] rounded-full blur-[120px] ${theme.orb2}`}
          style={{ animationDelay: '2s' }}
        />
        <div
          className={`animate-pulse-glow absolute -bottom-32 left-1/3 h-[26rem] w-[26rem] rounded-full blur-[120px] ${theme.orb3}`}
          style={{ animationDelay: '4s' }}
        />
      </div>

      <div
        style={{
          transitionDuration: `${transitionMs}ms`,
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          filter: isStageBlurred ? `blur(${focusBlurDepth}px) brightness(0.65)` : 'blur(0px) brightness(1)',
          transform: isStageBlurred ? 'scale(0.94)' : 'scale(1)',
        }}
        className="relative z-10 origin-center transition-all will-change-transform"
      >
        <header className="sticky top-4 z-40 px-4">
          <nav
            aria-label="Primary Navigation"
            className="mx-auto flex max-w-4xl items-center justify-between rounded-full border border-white/15 bg-white/10 px-3 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
          >
            <button
              onClick={() => scrollToSection('hero')}
              className="flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold tracking-tight text-white transition hover:bg-white/10"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              AETHER OS
            </button>

            <div className="hidden items-center gap-1 md:flex">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <TactileButton
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? 'border border-white/25 bg-white/20 text-white shadow-inner'
                        : 'border border-transparent text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </TactileButton>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-black/25 p-1 sm:flex">
                {Object.keys(THEMES).map((key) => (
                  <button
                    key={key}
                    onClick={() => setThemeKey(key)}
                    aria-label={`Switch to ${THEMES[key].name} theme`}
                    className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize transition ${
                      themeKey === key
                        ? 'bg-white/25 text-white shadow'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {THEMES[key].name}
                  </button>
                ))}
              </div>
              <TactileButton
                ariaLabel="Toggle menu"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 md:hidden"
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </TactileButton>
            </div>
          </nav>

          {mobileMenuOpen && (
            <div className="mx-auto mt-2 max-w-4xl rounded-3xl border border-white/15 bg-[#0a0d16]/90 p-3 shadow-2xl backdrop-blur-2xl md:hidden">
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`rounded-2xl px-4 py-2.5 text-left text-sm font-medium transition ${
                      activeNav === item.id ? 'bg-white/15 text-white' : 'text-white/75 hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="mt-3 flex gap-2 border-t border-white/10 pt-3 sm:hidden">
                {Object.keys(THEMES).map((key) => (
                  <button
                    key={key}
                    onClick={() => setThemeKey(key)}
                    className={`flex-1 rounded-xl py-1.5 text-xs font-medium transition ${
                      themeKey === key ? 'bg-white/25 text-white' : 'bg-white/5 text-white/60'
                    }`}
                  >
                    {THEMES[key].name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </header>

        <section id="hero" className="mx-auto max-w-6xl px-6 pb-20 pt-20 md:pt-28">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-white/90 backdrop-blur-xl">
              <Sparkles className="h-3.5 w-3.5 text-blue-300" />
              Next-Generation Liquid Glass · 2027 Edition
            </div>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl md:text-7xl">
              Interfaces crafted from{' '}
              <span className={`bg-gradient-to-r ${theme.accent} bg-clip-text text-transparent`}>
                light &amp; glass.
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              A fluid spatial web experience inspired by translucent optics, deep focus morphing, and effortless 60 FPS motion.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <TactileButton
                onClick={() => scrollToSection('architecture')}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white px-7 py-3 text-sm font-semibold text-black shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:bg-white/90"
              >
                Explore Architecture
                <ChevronRight className="h-4 w-4" />
              </TactileButton>
              <TactileButton
                onClick={() =>
                  openFocus({
                    id: 'live-preview',
                    title: 'Spatial Focus Mode',
                    subtitle: 'Press Back or Escape to watch the reverse morph animation.',
                    icon: Eye,
                    badge: 'Interactive Demo',
                    details:
                      'Notice how the entire page behind this panel softly blurred, dimmed, and scaled back while this glass card elevated into focus. Closing this panel smoothly reverses the entire motion back to 100% clarity.',
                    specs: ['Live depth blur', 'GPU transform scaling', 'Smooth reverse return'],
                  })
                }
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-3 text-sm font-semibold text-white backdrop-blur-xl hover:bg-white/20"
              >
                <Play className="h-4 w-4" />
                Try Focus Zoom
              </TactileButton>
            </div>
          </div>

          <div
            style={{
              transform: `translate3d(${mouseOffset.x * 0.6}px, ${mouseOffset.y * 0.6}px, 0)`,
            }}
            className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-4 transition-transform duration-300 ease-out sm:grid-cols-3"
          >
            {[
              { icon: Compass, label: 'Spatial Depth', value: `${focusBlurDepth}px Blur` },
              { icon: Cpu, label: 'Render Target', value: '60 FPS Fluid' },
              { icon: Smartphone, label: 'Viewport', value: '100% Responsive' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-2xl"
              >
                <stat.icon className="mb-3 h-5 w-5 text-white/80" />
                <div className="text-xs font-medium uppercase tracking-wider text-white/50">
                  {stat.label}
                </div>
                <div className="mt-1 text-xl font-semibold">{stat.value}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="architecture" className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Spatial Architecture
              </h2>
              <p className="mt-2 text-white/65">
                Tap any card to zoom it into focus and blur the background stage.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {BENTO_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <TactileButton
                  key={card.id}
                  onClick={() => openFocus(card)}
                  className={`${card.span} group flex flex-col justify-between rounded-[2rem] border border-white/15 bg-white/[0.07] p-7 text-left shadow-[0_12px_40px_rgba(0,0,0,0.3)] backdrop-blur-2xl transition-all duration-300 hover:scale-[1.015] hover:border-white/30 hover:bg-white/[0.11]`}
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/80">
                        {card.badge}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">
                      {card.subtitle}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-white/75 group-hover:text-white">
                    Tap to expand
                    <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </TactileButton>
              );
            })}
          </div>
        </section>

        <section id="lab" className="mx-auto max-w-6xl px-6 py-16">
          <div className="rounded-[2.5rem] border border-white/15 bg-white/[0.06] p-7 backdrop-blur-2xl sm:p-10">
            <div className="mb-8 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
                <Sliders className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-2xl font-semibold sm:text-3xl">Optics &amp; Motion Lab</h2>
                <p className="text-sm text-white/65">
                  Tune glass opacity, blur depth, and spatial animation speed live.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="space-y-6">
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-white/80">Card Blur Radius</span>
                    <span className="font-mono text-white">{glassBlur}px</span>
                  </div>
                  <input
                    type="range"
                    min="4"
                    max="40"
                    value={glassBlur}
                    onChange={(e) => setGlassBlur(Number(e.target.value))}
                    className="w-full accent-white"
                  />
                </div>
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-white/80">Surface Opacity</span>
                    <span className="font-mono text-white">{glassOpacity}%</span>
                  </div>
                  <input
                    type="range"
                    min="4"
                    max="30"
                    value={glassOpacity}
                    onChange={(e) => setGlassOpacity(Number(e.target.value))}
                    className="w-full accent-white"
                  />
                </div>
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-white/80">Background Focus Blur</span>
                    <span className="font-mono text-white">{focusBlurDepth}px</span>
                  </div>
                  <input
                    type="range"
                    min="6"
                    max="36"
                    value={focusBlurDepth}
                    onChange={(e) => setFocusBlurDepth(Number(e.target.value))}
                    className="w-full accent-white"
                  />
                </div>
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-white/80">Animation Speed</span>
                    <span className="font-mono text-white">{motionSpeed}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="1.5"
                    step="0.25"
                    value={motionSpeed}
                    onChange={(e) => setMotionSpeed(Number(e.target.value))}
                    className="w-full accent-white"
                  />
                </div>
              </div>

              <div className="flex items-center justify-center rounded-3xl border border-white/10 bg-gradient-to-br from-blue-500/20 via-violet-500/20 to-cyan-500/20 p-8">
                <div
                  style={{
                    backdropFilter: `blur(${glassBlur}px)`,
                    WebkitBackdropFilter: `blur(${glassBlur}px)`,
                    backgroundColor: `rgba(255, 255, 255, ${glassOpacity / 100})`,
                  }}
                  className="animate-float-slow w-full max-w-xs rounded-[2rem] border border-white/25 p-6 shadow-[0_16px_48px_rgba(0,0,0,0.4)]"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-white/75">
                      Live Specimen
                    </span>
                    <Sparkles className="h-4 w-4 text-white/80" />
                  </div>
                  <div className="text-lg font-semibold">Liquid Surface</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                    Adjust the sliders to preview refraction density and translucent tinting in real time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="deploy" className="mx-auto max-w-6xl px-6 pb-24 pt-10">
          <div className="rounded-[2.5rem] border border-white/15 bg-white/[0.06] p-7 backdrop-blur-2xl sm:p-10">
            <h2 className="text-2xl font-semibold sm:text-3xl">Free Hosting Deployment</h2>
            <p className="mt-2 max-w-2xl text-sm text-white/65">
              Deploy on Cloudflare Pages, Vercel, or GitHub Pages using their free tiers with automatic HTTPS on a free platform subdomain (custom .com domains must be purchased separately).
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {[
                { key: 'install', label: '1. Install & Run Locally', cmd: 'npm install && npm run dev' },
                { key: 'build', label: '2. Build for Production', cmd: 'npm run build' },
              ].map((block) => (
                <div
                  key={block.key}
                  className="rounded-2xl border border-white/15 bg-black/30 p-4"
                >
                  <div className="mb-2 flex items-center justify-between text-xs text-white/60">
                    <span>{block.label}</span>
                    <button
                      onClick={() => copyCommand(block.cmd, block.key)}
                      className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-white hover:bg-white/20"
                    >
                      {copiedCmd === block.key ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" /> Copy
                        </>
                      )}
                    </button>
                  </div>
                  <code className="block font-mono text-sm text-blue-200">{block.cmd}</code>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="border-t border-white/10 py-8 text-center text-xs text-white/50">
          AETHER OS — Liquid Glass (2027 Edition) · Built with React, Vite &amp; Tailwind CSS
        </footer>
      </div>

      {focusedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="focus-title"
          onClick={closeFocus}
          style={{
            transitionDuration: `${transitionMs}ms`,
            opacity: isClosing ? 0 : 1,
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 transition-opacity"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              transitionDuration: `${transitionMs}ms`,
              transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
              transform: isClosing ? 'scale(0.86) translateY(20px)' : 'scale(1) translateY(0px)',
              opacity: isClosing ? 0 : 1,
            }}
            className="relative w-full max-w-xl rounded-[2.25rem] border border-white/25 bg-white/[0.12] p-7 shadow-[0_32px_100px_rgba(0,0,0,0.65)] backdrop-blur-3xl transition-all sm:p-9"
          >
            <div className="mb-6 flex items-center justify-between">
              <TactileButton
                onClick={closeFocus}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-white hover:bg-white/20"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back
              </TactileButton>
              <TactileButton
                ariaLabel="Close dialog"
                onClick={closeFocus}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </TactileButton>
            </div>

            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/90">
              {focusedItem.badge}
            </div>
            <h3 id="focus-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {focusedItem.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
              {focusedItem.details}
            </p>

            {focusedItem.specs && (
              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {focusedItem.specs.map((spec) => (
                  <div
                    key={spec}
                    className="rounded-2xl border border-white/15 bg-black/25 px-3.5 py-2.5 text-xs font-medium text-white/85"
                  >
                    {spec}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
