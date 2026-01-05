import React, { useMemo, useState } from 'react';
import {
  Sparkles,
  Brain,
  Wand2,
  Upload,
  Globe,
  Zap,
  Eye,
  Copy,
  Check,
  FileCode,
  MessageSquare,
  FileJson,
  AlertTriangle,
  TrendingUp,
  Heart,
  Play,
  Shuffle,
  Layers,
  Search,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const genomes = {
  gen_neo_glass_07: {
    name: 'Neo Glass',
    thesis: 'Software should feel like calm physics',
    material: 'glass',
    motion: 'inertial',
    color: 'cool-spectral',
    tokens: {
      '--radius-sm': '8px',
      '--radius-md': '16px',
      '--radius-lg': '24px',
      '--surface-0': 'rgb(10, 10, 15)',
      '--surface-1': 'rgba(255, 255, 255, 0.05)',
      '--surface-2': 'rgba(255, 255, 255, 0.1)',
      '--accent': 'rgb(139, 92, 246)',
      '--text-1': 'rgb(248, 250, 252)',
      '--text-2': 'rgb(148, 163, 184)',
    },
  },
  gen_warm_editorial: {
    name: 'Warm Editorial',
    thesis: 'Content deserves ceremony',
    material: 'paper',
    motion: 'deliberate',
    color: 'warm-earth',
    tokens: {
      '--radius-sm': '2px',
      '--radius-md': '4px',
      '--radius-lg': '6px',
      '--surface-0': 'rgb(252, 248, 242)',
      '--surface-1': 'rgb(255, 253, 250)',
      '--surface-2': 'rgb(255, 255, 255)',
      '--accent': 'rgb(184, 92, 56)',
      '--text-1': 'rgb(30, 25, 20)',
      '--text-2': 'rgb(100, 85, 70)',
    },
  },
  gen_cyber_minimal: {
    name: 'Cyber Minimal',
    thesis: 'Information architecture as aesthetic',
    material: 'matte',
    motion: 'snappy',
    color: 'neon',
    tokens: {
      '--radius-sm': '0px',
      '--radius-md': '0px',
      '--radius-lg': '0px',
      '--surface-0': 'rgb(0, 0, 0)',
      '--surface-1': 'rgb(20, 20, 20)',
      '--surface-2': 'rgb(40, 40, 40)',
      '--accent': 'rgb(0, 255, 255)',
      '--text-1': 'rgb(255, 255, 255)',
      '--text-2': 'rgb(120, 120, 120)',
    },
  },
  gen_soft_brutalism: {
    name: 'Soft Brutalism',
    thesis: 'Raw materials with human touch',
    material: 'concrete',
    motion: 'bouncy',
    color: 'coral',
    tokens: {
      '--radius-sm': '8px',
      '--radius-md': '20px',
      '--radius-lg': '32px',
      '--surface-0': 'rgb(230, 225, 220)',
      '--surface-1': 'rgb(240, 235, 230)',
      '--surface-2': 'rgb(250, 245, 240)',
      '--accent': 'rgb(255, 107, 107)',
      '--text-1': 'rgb(40, 35, 30)',
      '--text-2': 'rgb(100, 95, 90)',
    },
  },
  gen_gradient_pop: {
    name: 'Gradient Pop',
    thesis: 'Energy through color and motion',
    material: 'glossy',
    motion: 'spring',
    color: 'rainbow',
    tokens: {
      '--radius-sm': '12px',
      '--radius-md': '20px',
      '--radius-lg': '28px',
      '--surface-0': 'rgb(15, 10, 20)',
      '--surface-1': 'rgba(168, 85, 247, 0.1)',
      '--surface-2': 'rgba(168, 85, 247, 0.2)',
      '--accent': 'rgb(168, 85, 247)',
      '--text-1': 'rgb(255, 255, 255)',
      '--text-2': 'rgb(203, 213, 225)',
    },
  },
  gen_luxury_dark: {
    name: 'Luxury Dark',
    thesis: 'Sophistication through restraint',
    material: 'velvet',
    motion: 'elegant',
    color: 'gold',
    tokens: {
      '--radius-sm': '4px',
      '--radius-md': '8px',
      '--radius-lg': '16px',
      '--surface-0': 'rgb(10, 10, 10)',
      '--surface-1': 'rgb(20, 20, 20)',
      '--surface-2': 'rgb(30, 30, 30)',
      '--accent': 'rgb(212, 175, 55)',
      '--text-1': 'rgb(255, 255, 255)',
      '--text-2': 'rgb(156, 163, 175)',
    },
  },
};

const componentCatalog = [
  {
    id: 'cmp_hero_001',
    name: 'Gradient Hero w/ Bento',
    category: 'Heroes',
    quality: 'Elite',
    layoutGrammar: ['center-stack', 'cta-row', 'visual-anchor'],
    surfaceGrammar: ['glass', 'soft-border', 'glow-accent'],
    motionSignature: ['fade-up', 'reveal-words', 'hover-lift'],
    pairsWellWith: ['Features Grid', 'Pricing Section'],
    preview: 'gradient-hero',
  },
  {
    id: 'cmp_hero_002',
    name: 'Split Hero w/ Image',
    category: 'Heroes',
    quality: 'Elite',
    layoutGrammar: ['split-60-40', 'left-content', 'right-visual'],
    surfaceGrammar: ['clean', 'image-bleed'],
    motionSignature: ['fade-up', 'parallax', 'scale-in'],
    pairsWellWith: ['Features', 'Testimonials'],
    preview: 'split-hero',
  },
  {
    id: 'cmp_cta_001',
    name: 'Magnetic CTA Card',
    category: 'CTAs',
    quality: 'Elite',
    layoutGrammar: ['centered', 'icon-top'],
    surfaceGrammar: ['elevated', 'soft-shadow'],
    motionSignature: ['scale-in', 'hover-lift', 'magnetic'],
    pairsWellWith: ['Hero', 'Features'],
    preview: 'magnetic-cta',
  },
  {
    id: 'cmp_nav_001',
    name: 'Floating Nav w/ Backdrop',
    category: 'Navigation',
    quality: 'Elite',
    layoutGrammar: ['horizontal', 'floating'],
    surfaceGrammar: ['backdrop-blur', 'border-subtle'],
    motionSignature: ['fade-down', 'hover-lift'],
    pairsWellWith: ['Hero', 'All Sections'],
    preview: 'floating-nav',
  },
  {
    id: 'cmp_pricing_001',
    name: 'Bento Pricing Grid',
    category: 'Pricing',
    quality: 'Elite',
    layoutGrammar: ['three-column', 'center-elevated'],
    surfaceGrammar: ['glass', 'spotlight'],
    motionSignature: ['fade-up', 'hover-lift'],
    pairsWellWith: ['Hero', 'FAQ', 'CTA'],
    preview: 'bento-pricing',
  },
  {
    id: 'cmp_feature_001',
    name: 'Icon Feature Grid',
    category: 'Features',
    quality: 'Elite',
    layoutGrammar: ['grid', 'icon-heading'],
    surfaceGrammar: ['cards', 'icon-accent'],
    motionSignature: ['fade-up', 'scale-in'],
    pairsWellWith: ['Hero', 'CTA', 'Pricing'],
    preview: 'icon-features',
  },
  {
    id: 'cmp_testimonial_001',
    name: 'Carousel Testimonials',
    category: 'Testimonials',
    quality: 'Elite',
    layoutGrammar: ['carousel', 'centered-card'],
    surfaceGrammar: ['glass', 'avatar-quote'],
    motionSignature: ['slide', 'fade-transition'],
    pairsWellWith: ['Pricing', 'CTA'],
    preview: 'carousel-testimonials',
  },
  {
    id: 'cmp_footer_001',
    name: 'Minimal Footer',
    category: 'Footer',
    quality: 'Elite',
    layoutGrammar: ['multi-column', 'social-icons'],
    surfaceGrammar: ['matte', 'border-top'],
    motionSignature: ['fade-up'],
    pairsWellWith: ['All Sections'],
    preview: 'minimal-footer',
  },
  {
    id: 'cmp_form_001',
    name: 'Contact Form Glass',
    category: 'Forms',
    quality: 'Elite',
    layoutGrammar: ['vertical-stack', 'label-above'],
    surfaceGrammar: ['glass', 'focus-glow'],
    motionSignature: ['fade-up', 'input-float'],
    pairsWellWith: ['Contact Section', 'CTA'],
    preview: 'glass-form',
  },
];

const motionEffects = {
  'fade-up': {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
    description: 'Classic rise with easing for hero and feature reveals.',
  },
  'scale-in': {
    initial: { opacity: 0, scale: 0.92 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.4 },
    description: 'Micro-zoom for cards and CTAs to feel present.',
  },
  'hover-lift': {
    whileHover: { y: -4, scale: 1.02 },
    transition: { duration: 0.2 },
    description: 'Subtle hover lift that signals depth without jank.',
  },
  magnetic: {
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.96 },
    transition: { type: 'spring', stiffness: 380 },
    description: 'Springy magnetism for primary actions.',
  },
  'reveal-words': {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.35 },
    description: 'Progressive word reveal to stage hero headlines.',
  },
  parallax: {
    whileInView: { y: [0, -20, 0] },
    transition: { duration: 3, repeat: Infinity },
    description: 'Slow background drift for immersive imagery.',
  },
};

const formatTokens = (tokens) =>
  Object.entries(tokens)
    .map(([key, value]) => `${key}: ${value}`)
    .join('\n');

const buildCodeSnippet = (component, genomeKey) => {
  const genome = genomes[genomeKey];
  const safeName = component.name.replace(/\s+/g, '');
  return `import React from "react";\nimport { motion } from "framer-motion";\nimport { Sparkles } from "lucide-react";\n\n// Genome: ${genome.name} — ${genome.thesis}\n// Component: ${component.name}\n\nexport function ${safeName}() {\n  return (\n    <motion.section\n      initial={{ opacity: 0, y: 24 }}\n      animate={{ opacity: 1, y: 0 }}\n      transition={{ duration: 0.6 }}\n      style={{\n        '--radius-lg': '${genome.tokens['--radius-lg']}',\n        '--accent': '${genome.tokens['--accent']}',\n        '--surface': '${genome.tokens['--surface-1'] || genome.tokens['--surface-0']}',\n        '--text': '${genome.tokens['--text-1']}',\n      }}\n      className="relative overflow-hidden rounded-[var(--radius-lg)] p-10"\n    >\n      <div className="flex items-center gap-3 text-[var(--accent)]">\n        <Sparkles className="w-5 h-5" />\n        <span className="text-sm font-semibold">${component.category}</span>\n      </div>\n      <h2 className="text-4xl font-bold mt-4" style={{ color: 'var(--text)' }}>\n        ${component.name}\n      </h2>\n      <p className="mt-3 text-slate-400">Built with ${genome.name} genome following constitution laws.</p>\n      <motion.button\n        whileHover={{ scale: 1.05 }}\n        whileTap={{ scale: 0.96 }}\n        className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold"\n        style={{ background: 'var(--accent)', color: '#0b1021' }}\n      >\n        Deploy Upgrade\n      </motion.button>\n    </motion.section>\n  );\n}\n`;
};

const buildPrompt = (component, genomeKey) => {
  const genome = genomes[genomeKey];
  return `Create a ${component.category} component called "${component.name}".\n\nSTYLE GENOME: ${genome.name}\nThesis: ${genome.thesis}\nMaterial: ${genome.material} | Motion: ${genome.motion} | Color: ${genome.color}\n\nLAYOUT GRAMMAR:\n${component.layoutGrammar.map((line) => `- ${line}`).join('\n')}\n\nSURFACE TREATMENT:\n${component.surfaceGrammar.map((line) => `- ${line}`).join('\n')}\n\nMOTION SIGNATURE:\n${component.motionSignature.map((line) => `- ${line}`).join('\n')}\n\nDESIGN TOKENS:\n${formatTokens(genome.tokens)}\n\nREQUIREMENTS:\n- React + Vite\n- Tailwind CSS styling\n- Framer Motion for animation\n- lucide-react for icons\n- WCAG AA contrast and keyboard focus\n- Ship as a reusable component ready to paste into a codebase.`;
};

const buildUIJson = (component, genomeKey) => {
  const genome = genomes[genomeKey];
  return JSON.stringify(
    {
      version: '1.1',
      componentId: component.id,
      name: component.name,
      category: component.category,
      genome: {
        id: genomeKey,
        thesis: genome.thesis,
        material: genome.material,
        motion: genome.motion,
        color: genome.color,
      },
      layoutGrammar: component.layoutGrammar,
      surfaceGrammar: component.surfaceGrammar,
      motionSignature: component.motionSignature,
      tokens: genome.tokens,
    },
    null,
    2,
  );
};

function App() {
  const [view, setView] = useState('landing');
  const [analysisInput, setAnalysisInput] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [selectedGenome, setSelectedGenome] = useState('gen_neo_glass_07');
  const [copiedKey, setCopiedKey] = useState('');
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [effectKey, setEffectKey] = useState('fade-up');

  const categories = useMemo(
    () => ['all', ...new Set(componentCatalog.map((item) => item.category))],
    [],
  );

  const filteredCatalog = useMemo(
    () =>
      componentCatalog.filter((item) => {
        const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
        const matchesSearch =
          !search ||
          item.name.toLowerCase().includes(search.toLowerCase()) ||
          item.category.toLowerCase().includes(search.toLowerCase());
        return matchesCategory && matchesSearch;
      }),
    [categoryFilter, search],
  );

  const handleCopy = (label, content) => {
    navigator.clipboard.writeText(content);
    setCopiedKey(label);
    setTimeout(() => setCopiedKey(''), 1600);
  };

  const runAnalysis = async () => {
    if (!analysisInput) return;
    setAnalyzing(true);
    setAnalysisResults(null);
    await new Promise((resolve) => setTimeout(resolve, 2400));
    setAnalyzing(false);
    setAnalysisResults({
      totalComponents: 12,
      potentialLift: '156%',
      timeToImplement: '15 minutes',
      lowQuality: [
        {
          current: 'Generic Bootstrap Hero',
          issue: 'Template smell, no hierarchy, cluttered CTA layout',
          severity: 'high',
          replacement: componentCatalog[0],
          impact: '+85% engagement',
        },
        {
          current: 'Default Material-UI Card',
          issue: 'Heavy shadows, 2018 aesthetic, no motion',
          severity: 'medium',
          replacement: componentCatalog[2],
          impact: '+45% click-through',
        },
        {
          current: 'Static Header Bar',
          issue: 'No depth, boring, takes too much space',
          severity: 'low',
          replacement: componentCatalog[3],
          impact: '+30% scroll depth',
        },
      ],
    });
  };

  const severityColor = (level) => {
    if (level === 'high') return '#f87171';
    if (level === 'medium') return '#fbbf24';
    return '#fcd34d';
  };

  const currentEffect = motionEffects[effectKey];

  return (
    <div className="app-shell">
      {/* Floating navigation */}
      <div className="floating-nav">
        <div className="rail">
          {[
            { key: 'landing', label: 'Landing', icon: <Globe size={18} /> },
            { key: 'analyze', label: 'Analyze', icon: <Brain size={18} /> },
            { key: 'catalog', label: 'Catalog', icon: <Layers size={18} /> },
            { key: 'effects', label: 'Effects', icon: <Play size={18} /> },
          ].map((item) => (
            <button
              key={item.key}
              className={view === item.key ? 'active' : ''}
              onClick={() => {
                setSelectedComponent(null);
                setView(item.key);
              }}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Landing */}
      {view === 'landing' && (
        <div style={{ padding: '80px 22px 160px', maxWidth: 1100, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass-card"
            style={{ padding: '42px', position: 'relative', overflow: 'hidden' }}
          >
            <div
              style={{
                position: 'absolute',
                inset: -200,
                background:
                  'radial-gradient(circle at 20% 30%, rgba(139,92,246,0.15), transparent 35%), radial-gradient(circle at 80% 20%, rgba(236,72,153,0.12), transparent 30%)',
              }}
            />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div className="badge" style={{ background: 'rgba(139,92,246,0.15)', color: '#e9d5ff' }}>
                <Sparkles size={16} /> 20+ elite components • 6 genomes • Infinite variants
              </div>
              <h1 style={{ fontSize: 'clamp(40px, 6vw, 78px)', margin: '18px 0 12px' }}>
                <span style={{ color: '#e2e8f0' }}>Turn Mid UI </span>
                <span style={{
                  background: 'linear-gradient(120deg, #8b5cf6, #ec4899)',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                }}>
                  Into Elite Craft
                </span>
              </h1>
              <p style={{ maxWidth: 720, lineHeight: 1.6, color: '#cbd5e1', fontSize: 18 }}>
                Paste your site URL or upload your project. The Design Constitution Engine spots low-effort
                patterns, applies 21st.dev-grade laws of craft, and hands you production-ready replacements.
              </p>
              <div className="flex-row" style={{ marginTop: 26, gap: 12, flexWrap: 'wrap' }}>
                <button className="primary-btn" onClick={() => setView('analyze')}>
                  <Wand2 size={18} /> Analyze your site
                </button>
                <button className="secondary-btn" onClick={() => setView('catalog')}>
                  <Eye size={18} /> Browse catalog
                </button>
              </div>
              <div className="grid-auto" style={{ marginTop: 26 }}>
                {[
                  ['Speed to fix', '<15 minutes'],
                  ['Quality gate', 'Constitution-compliant'],
                  ['Output modes', 'Code • Prompt • JSON'],
                ].map(([label, value]) => (
                  <div key={label} className="list-card">
                    <p style={{ margin: '0 0 8px', color: '#94a3b8' }}>{label}</p>
                    <div style={{ fontSize: 22, fontWeight: 800 }}>{value}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Analyze */}
      {view === 'analyze' && (
        <div style={{ padding: '80px 22px 160px', maxWidth: 1000, margin: '0 auto' }}>
          <div className="flex-row" style={{ marginBottom: 18 }}>
            <button className="secondary-btn" onClick={() => setView('landing')}>
              ← Back
            </button>
            <div className="badge" style={{ background: 'rgba(59,130,246,0.15)', color: '#bfdbfe' }}>
              Analyzer
            </div>
          </div>
          <div className="glass-card" style={{ padding: 28 }}>
            {!analysisResults && (
              <div style={{ display: 'grid', gap: 20 }}>
                <div>
                  <h2 className="section-title">Identify mid components</h2>
                  <p className="section-subtitle">
                    Paste a URL or upload a ZIP. We score each surface, detect anti-patterns, and map replacements from
                    the constitutional catalog.
                  </p>
                  <input
                    className="input"
                    placeholder="https://your-site.com"
                    value={analysisInput}
                    onChange={(e) => setAnalysisInput(e.target.value)}
                  />
                </div>
                <div className="flex-row" style={{ gap: 12, flexWrap: 'wrap' }}>
                  <button className="primary-btn" onClick={runAnalysis} disabled={analyzing || !analysisInput}>
                    {analyzing ? (
                      <span className="flex-row" style={{ gap: 8 }}>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, ease: 'linear', repeat: Infinity }}
                        >
                          <Brain size={18} />
                        </motion.div>
                        Analyzing...
                      </span>
                    ) : (
                      <span className="flex-row" style={{ gap: 8 }}>
                        <Zap size={18} /> Run analysis
                      </span>
                    )}
                  </button>
                  <button className="secondary-btn">
                    <Upload size={18} /> Upload project ZIP
                  </button>
                </div>
                <div className="grid-auto">
                  <div className="stat-box">
                    <p style={{ color: '#94a3b8', margin: '0 0 8px' }}>Checks</p>
                    <div style={{ fontSize: 22, fontWeight: 800 }}>Hierarchy • Motion • Craft • Accessibility</div>
                  </div>
                  <div className="stat-box">
                    <p style={{ color: '#94a3b8', margin: '0 0 8px' }}>What you get</p>
                    <div style={{ fontSize: 22, fontWeight: 800 }}>Exact replacements + copy modes</div>
                  </div>
                </div>
              </div>
            )}

            {analysisResults && (
              <AnimatePresence>
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <div className="grid-auto" style={{ marginBottom: 18 }}>
                    <div className="stat-box">
                      <p style={{ margin: '0 0 6px', color: '#94a3b8' }}>Found issues</p>
                      <div style={{ fontSize: 28, fontWeight: 800 }}>{analysisResults.lowQuality.length}</div>
                    </div>
                    <div className="stat-box">
                      <p style={{ margin: '0 0 6px', color: '#94a3b8' }}>Potential lift</p>
                      <div style={{ fontSize: 28, fontWeight: 800, color: '#4ade80' }}>
                        +{analysisResults.potentialLift}
                      </div>
                    </div>
                    <div className="stat-box">
                      <p style={{ margin: '0 0 6px', color: '#94a3b8' }}>Time to fix</p>
                      <div style={{ fontSize: 28, fontWeight: 800, color: '#c084fc' }}>
                        {analysisResults.timeToImplement}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'grid', gap: 14 }}>
                    {analysisResults.lowQuality.map((item) => (
                      <div key={item.current} className="list-card" style={{ display: 'grid', gap: 12 }}>
                        <div className="flex-between">
                          <div>
                            <div className="flex-row" style={{ gap: 10 }}>
                              <AlertTriangle color={severityColor(item.severity)} size={18} />
                              <strong>{item.current}</strong>
                            </div>
                            <p style={{ margin: '6px 0', color: '#cbd5e1' }}>{item.issue}</p>
                            <div className="tag" style={{ background: 'rgba(74,222,128,0.1)', color: '#a7f3d0' }}>
                              <TrendingUp size={14} /> {item.impact}
                            </div>
                          </div>
                          <button
                            className="secondary-btn"
                            onClick={() => {
                              setSelectedComponent(item.replacement);
                              setView('catalog');
                            }}
                          >
                            View replacement →
                          </button>
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                          {item.replacement.motionSignature.map((motionKey) => (
                            <span key={motionKey} className="tag">
                              {motionKey}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: 18 }}>
                    <button className="secondary-btn" onClick={() => setAnalysisResults(null)}>
                      Analyze another project
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </div>
      )}

      {/* Catalog */}
      {view === 'catalog' && (
        <div style={{ padding: '80px 22px 160px', maxWidth: 1150, margin: '0 auto' }}>
          {!selectedComponent ? (
            <div style={{ display: 'grid', gap: 18 }}>
              <div className="flex-between" style={{ flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <h2 className="section-title">Component catalog</h2>
                  <p className="section-subtitle">Switch genomes, copy code, or grab UI JSON.</p>
                </div>
                <div className="flex-row" style={{ gap: 12 }}>
                  <div style={{ position: 'relative' }}>
                    <Search size={16} style={{ position: 'absolute', left: 12, top: 12, color: '#94a3b8' }} />
                    <input
                      className="input"
                      style={{ paddingLeft: 36, width: 220 }}
                      placeholder="Search components"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                  <select
                    className="input"
                    style={{ width: 160 }}
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="card-list">
                {filteredCatalog.map((item) => (
                  <motion.div
                    key={item.id}
                    className="glass-card"
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    style={{ padding: 18, display: 'grid', gap: 10 }}
                  >
                    <div className="flex-between">
                      <div style={{ fontWeight: 700 }}>{item.name}</div>
                      <div className="tag" style={{ background: 'rgba(74,222,128,0.08)', color: '#a7f3d0' }}>
                        {item.quality}
                      </div>
                    </div>
                    <p style={{ margin: 0, color: '#94a3b8' }}>{item.category}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {item.motionSignature.map((motionKey) => (
                        <span key={motionKey} className="tag">
                          {motionKey}
                        </span>
                      ))}
                    </div>
                    <button className="secondary-btn" onClick={() => setSelectedComponent(item)}>
                      View details
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          ) : (
            <div className="glass-card" style={{ padding: 22, display: 'grid', gap: 16 }}>
              <div className="flex-between" style={{ gap: 12, flexWrap: 'wrap' }}>
                <div>
                  <h2 style={{ margin: '0 0 6px' }}>{selectedComponent.name}</h2>
                  <div className="flex-row" style={{ gap: 8, flexWrap: 'wrap' }}>
                    <div className="tag" style={{ background: 'rgba(74,222,128,0.08)', color: '#a7f3d0' }}>
                      {selectedComponent.quality}
                    </div>
                    <div className="tag">{selectedComponent.category}</div>
                  </div>
                </div>
                <button className="secondary-btn" onClick={() => setSelectedComponent(null)}>
                  Back to catalog
                </button>
              </div>

              <div className="detail-grid">
                <div>
                  <p style={{ color: '#94a3b8', margin: '0 0 8px' }}>Layout grammar</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {selectedComponent.layoutGrammar.map((item) => (
                      <span key={item} className="tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p style={{ color: '#94a3b8', margin: '0 0 8px' }}>Surface grammar</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {selectedComponent.surfaceGrammar.map((item) => (
                      <span key={item} className="tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p style={{ color: '#94a3b8', margin: '0 0 8px' }}>Motion signature</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {selectedComponent.motionSignature.map((item) => (
                      <span key={item} className="tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gap: 12 }}>
                <p style={{ margin: 0, color: '#94a3b8' }}>Style genome</p>
                <div className="tab-pill" style={{ flexWrap: 'wrap' }}>
                  {Object.keys(genomes).map((key) => (
                    <button
                      key={key}
                      className={selectedGenome === key ? 'active' : ''}
                      onClick={() => setSelectedGenome(key)}
                    >
                      {genomes[key].name}
                    </button>
                  ))}
                </div>
                <div className="grid-auto">
                  {Object.entries(genomes[selectedGenome].tokens).map(([token, value]) => (
                    <div key={token} className="stat-box" style={{ display: 'grid', gap: 4 }}>
                      <div style={{ color: '#94a3b8', fontSize: 12 }}>{token}</div>
                      <div style={{ fontWeight: 700 }}>{value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid-auto">
                <div className="list-card" style={{ display: 'grid', gap: 12 }}>
                  <div className="flex-between">
                    <div className="flex-row" style={{ gap: 8 }}>
                      <FileCode size={16} /> Code
                    </div>
                    <button
                      className="secondary-btn"
                      onClick={() => handleCopy('code', buildCodeSnippet(selectedComponent, selectedGenome))}
                    >
                      {copiedKey === 'code' ? <Check size={16} /> : <Copy size={16} />} Copy
                    </button>
                  </div>
                  <div className="code-block" style={{ maxHeight: 240 }}>
                    <pre style={{ margin: 0 }}>
                      {buildCodeSnippet(selectedComponent, selectedGenome)}
                    </pre>
                  </div>
                </div>
                <div className="list-card" style={{ display: 'grid', gap: 12 }}>
                  <div className="flex-between">
                    <div className="flex-row" style={{ gap: 8 }}>
                      <MessageSquare size={16} /> Prompt
                    </div>
                    <button
                      className="secondary-btn"
                      onClick={() => handleCopy('prompt', buildPrompt(selectedComponent, selectedGenome))}
                    >
                      {copiedKey === 'prompt' ? <Check size={16} /> : <Copy size={16} />} Copy
                    </button>
                  </div>
                  <div className="code-block" style={{ maxHeight: 240 }}>
                    <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
                      {buildPrompt(selectedComponent, selectedGenome)}
                    </pre>
                  </div>
                </div>
                <div className="list-card" style={{ display: 'grid', gap: 12 }}>
                  <div className="flex-between">
                    <div className="flex-row" style={{ gap: 8 }}>
                      <FileJson size={16} /> UI JSON
                    </div>
                    <button
                      className="secondary-btn"
                      onClick={() => handleCopy('json', buildUIJson(selectedComponent, selectedGenome))}
                    >
                      {copiedKey === 'json' ? <Check size={16} /> : <Copy size={16} />} Copy
                    </button>
                  </div>
                  <div className="code-block" style={{ maxHeight: 240 }}>
                    <pre style={{ margin: 0 }}>
                      {buildUIJson(selectedComponent, selectedGenome)}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Effects library */}
      {view === 'effects' && (
        <div style={{ padding: '80px 22px 160px', maxWidth: 1100, margin: '0 auto', display: 'grid', gap: 18 }}>
          <div className="flex-between" style={{ flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h2 className="section-title">Motion & surface effects</h2>
              <p className="section-subtitle">Live previews + copy/paste ready Framer Motion props.</p>
            </div>
            <div className="tab-pill">
              {Object.keys(motionEffects).map((key) => (
                <button key={key} className={effectKey === key ? 'active' : ''} onClick={() => setEffectKey(key)}>
                  {key}
                </button>
              ))}
            </div>
          </div>

          <div className="glass-card" style={{ padding: 18 }}>
            <div className="grid-auto">
              <div className="effect-preview">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={effectKey}
                    initial={currentEffect.initial}
                    animate={currentEffect.animate}
                    exit={{ opacity: 0, scale: 0.9 }}
                    whileHover={currentEffect.whileHover}
                    whileTap={currentEffect.whileTap}
                    transition={currentEffect.transition}
                    style={{
                      padding: '18px 22px',
                      borderRadius: 14,
                      background: 'rgba(255,255,255,0.12)',
                      color: '#0b1021',
                      fontWeight: 800,
                    }}
                  >
                    {effectKey}
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="list-card" style={{ display: 'grid', gap: 10 }}>
                <div className="flex-row" style={{ gap: 8 }}>
                  <Shuffle size={16} /> Motion spec
                </div>
                <div className="code-block">
                  <pre style={{ margin: 0 }}>
                    {JSON.stringify(currentEffect, null, 2)}
                  </pre>
                </div>
                <p style={{ margin: 0, color: '#cbd5e1' }}>{currentEffect.description}</p>
              </div>
            </div>
          </div>

          <div className="card-list">
            {Object.entries(motionEffects).map(([key, spec]) => (
              <motion.div key={key} className="glass-card" style={{ padding: 16 }} whileHover={{ y: -4 }}>
                <div className="flex-between" style={{ marginBottom: 10 }}>
                  <div className="flex-row" style={{ gap: 8 }}>
                    <Play size={16} />
                    <strong>{key}</strong>
                  </div>
                  <button className="secondary-btn" onClick={() => handleCopy(key, JSON.stringify(spec, null, 2))}>
                    {copiedKey === key ? <Check size={16} /> : <Copy size={16} />} Copy props
                  </button>
                </div>
                <p style={{ margin: 0, color: '#cbd5e1', minHeight: 40 }}>{spec.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
