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
  LayoutDashboard,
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
    id: 'cmp_hero_003',
    name: 'Minimalist Hero',
    category: 'Heroes',
    quality: 'Elite',
    layoutGrammar: ['center-stack', 'generous-spacing'],
    surfaceGrammar: ['clean', 'subtle-accent'],
    motionSignature: ['fade-up', 'typing-effect'],
    pairsWellWith: ['Logo Cloud', 'Features'],
    preview: 'minimal-hero',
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
    id: 'cmp_cta_002',
    name: 'Banner CTA',
    category: 'CTAs',
    quality: 'Elite',
    layoutGrammar: ['horizontal', 'split-content-action'],
    surfaceGrammar: ['gradient-bg', 'border-glow'],
    motionSignature: ['fade-up', 'pulse'],
    pairsWellWith: ['Footer', 'Pricing'],
    preview: 'banner-cta',
  },
  {
    id: 'cmp_cta_003',
    name: 'Inline CTA',
    category: 'CTAs',
    quality: 'Elite',
    layoutGrammar: ['inline', 'text-cta-pair'],
    surfaceGrammar: ['minimal', 'underline-accent'],
    motionSignature: ['hover-underline', 'arrow-slide'],
    pairsWellWith: ['Content', 'Features'],
    preview: 'inline-cta',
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
    id: 'cmp_nav_002',
    name: 'Sidebar Nav',
    category: 'Navigation',
    quality: 'Elite',
    layoutGrammar: ['vertical', 'fixed-left'],
    surfaceGrammar: ['solid-bg', 'icon-labels'],
    motionSignature: ['expand-hover', 'indicator-slide'],
    pairsWellWith: ['Dashboard', 'App Layout'],
    preview: 'sidebar-nav',
  },
  {
    id: 'cmp_nav_003',
    name: 'Mega Menu Nav',
    category: 'Navigation',
    quality: 'Elite',
    layoutGrammar: ['horizontal', 'dropdown-grid'],
    surfaceGrammar: ['glass', 'grid-layout'],
    motionSignature: ['fade-down', 'stagger-children'],
    pairsWellWith: ['Hero', 'Complex Sites'],
    preview: 'mega-nav',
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
    id: 'cmp_pricing_002',
    name: 'Toggle Pricing',
    category: 'Pricing',
    quality: 'Elite',
    layoutGrammar: ['toggle-switch', 'two-tier'],
    surfaceGrammar: ['cards', 'toggle-accent'],
    motionSignature: ['fade-in', 'number-morph'],
    pairsWellWith: ['Hero', 'Testimonials'],
    preview: 'toggle-pricing',
  },
  {
    id: 'cmp_pricing_003',
    name: 'Comparison Table',
    category: 'Pricing',
    quality: 'Elite',
    layoutGrammar: ['table-grid', 'sticky-header'],
    surfaceGrammar: ['alternating-rows', 'highlight-column'],
    motionSignature: ['fade-up', 'row-hover'],
    pairsWellWith: ['Features', 'FAQ'],
    preview: 'comparison-pricing',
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
    id: 'cmp_feature_002',
    name: 'Alternating Features',
    category: 'Features',
    quality: 'Elite',
    layoutGrammar: ['alternating', 'image-text-split'],
    surfaceGrammar: ['clean', 'image-visual'],
    motionSignature: ['fade-up', 'image-parallax'],
    pairsWellWith: ['Hero', 'Testimonials'],
    preview: 'alternating-features',
  },
  {
    id: 'cmp_feature_003',
    name: 'Bento Feature Cards',
    category: 'Features',
    quality: 'Elite',
    layoutGrammar: ['bento', 'varied-sizes'],
    surfaceGrammar: ['glass', 'gradient-hover'],
    motionSignature: ['stagger-in', 'hover-glow'],
    pairsWellWith: ['Hero', 'Pricing'],
    preview: 'bento-features',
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
    id: 'cmp_testimonial_002',
    name: 'Grid Testimonials',
    category: 'Testimonials',
    quality: 'Elite',
    layoutGrammar: ['masonry', 'varied-heights'],
    surfaceGrammar: ['cards', 'quote-marks'],
    motionSignature: ['fade-up', 'hover-lift'],
    pairsWellWith: ['Features', 'Pricing'],
    preview: 'grid-testimonials',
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
    id: 'cmp_footer_002',
    name: 'Newsletter Footer',
    category: 'Footer',
    quality: 'Elite',
    layoutGrammar: ['newsletter-top', 'links-below'],
    surfaceGrammar: ['gradient-section', 'input-inline'],
    motionSignature: ['fade-up', 'input-focus'],
    pairsWellWith: ['CTA', 'All Sections'],
    preview: 'newsletter-footer',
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
  {
    id: 'cmp_form_002',
    name: 'Multi-Step Form',
    category: 'Forms',
    quality: 'Elite',
    layoutGrammar: ['wizard', 'progress-bar'],
    surfaceGrammar: ['cards', 'step-indicator'],
    motionSignature: ['slide-transition', 'progress-animate'],
    pairsWellWith: ['Onboarding', 'Signup'],
    preview: 'multistep-form',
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

const previewPalette = (genome) => ({
  surface0: genome.tokens['--surface-0'],
  surface1: genome.tokens['--surface-1'],
  surface2: genome.tokens['--surface-2'] || genome.tokens['--surface-1'],
  accent: genome.tokens['--accent'],
  text: genome.tokens['--text-1'],
  textMuted: genome.tokens['--text-2'],
});

const PreviewBlock = ({ label, value, palette }) => (
  <div
    style={{
      padding: '8px 10px',
      borderRadius: 12,
      background: palette.surface2,
      color: palette.text,
      display: 'grid',
      gap: 4,
      fontSize: 12,
    }}
  >
    <span style={{ color: palette.textMuted }}>{label}</span>
    <strong>{value}</strong>
  </div>
);

const previewRenderers = {
  'gradient-hero': (palette) => (
    <div
      style={{
        height: '100%',
        background: 'linear-gradient(135deg, rgba(139,92,246,0.35), rgba(236,72,153,0.28))',
        color: palette.text,
        display: 'grid',
        gap: 10,
        padding: 18,
        borderRadius: 14,
        border: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div className="badge" style={{ background: 'rgba(255,255,255,0.1)', color: palette.text }}>
        <Sparkles size={14} /> Supercharge launches
      </div>
      <div style={{ fontSize: 20, fontWeight: 800 }}>Hero headline</div>
      <p style={{ color: palette.textMuted, margin: 0 }}>Concise value prop with CTA.</p>
      <div className="flex-row" style={{ gap: 8 }}>
        <button className="primary-btn" style={{ padding: '10px 14px' }}>
          Get started
        </button>
        <button className="secondary-btn" style={{ padding: '10px 14px' }}>
          Book demo
        </button>
      </div>
    </div>
  ),
  'split-hero': (palette) => (
    <div
      style={{
        height: '100%',
        display: 'grid',
        gridTemplateColumns: '1.2fr 0.8fr',
        gap: 12,
      }}
    >
      <div
        style={{
          background: palette.surface1,
          borderRadius: 14,
          padding: 14,
          display: 'grid',
          gap: 8,
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 800 }}>Split hero layout</div>
        <p style={{ color: palette.textMuted, margin: 0 }}>Content with hierarchy and CTA.</p>
        <button className="primary-btn" style={{ padding: '10px 12px', width: 'fit-content' }}>
          Launch
        </button>
      </div>
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(14,165,233,0.2), rgba(244,114,182,0.2))',
          borderRadius: 14,
          border: '1px solid rgba(255,255,255,0.08)',
        }}
      />
    </div>
  ),
  'minimal-hero': (palette) => (
    <div
      style={{
        height: '100%',
        padding: 18,
        background: palette.surface1,
        borderRadius: 14,
        display: 'grid',
        gap: 8,
      }}
    >
      <div style={{ fontSize: 20, fontWeight: 800 }}>Minimal hero</div>
      <p style={{ color: palette.textMuted, margin: 0 }}>Spacious layout with single CTA.</p>
      <button className="secondary-btn" style={{ width: 'fit-content' }}>
        Explore
      </button>
    </div>
  ),
  'magnetic-cta': (palette) => (
    <div
      style={{
        height: '100%',
        background: palette.surface1,
        borderRadius: 14,
        padding: 16,
        display: 'grid',
        gap: 8,
        border: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div className="flex-row" style={{ gap: 8, color: palette.text }}>
        <Zap size={14} /> Magnetic CTA
      </div>
      <p style={{ color: palette.textMuted, margin: 0 }}>Springy hover with glow accent.</p>
      <button className="primary-btn" style={{ padding: '10px 12px' }}>
        Upgrade now
      </button>
    </div>
  ),
  'banner-cta': (palette) => (
    <div
      style={{
        height: '100%',
        borderRadius: 14,
        padding: 16,
        background: 'linear-gradient(120deg, rgba(99,102,241,0.32), rgba(236,72,153,0.3))',
        display: 'grid',
        gridTemplateColumns: '1.2fr 0.8fr',
        gap: 12,
      }}
    >
      <div>
        <div style={{ fontWeight: 800 }}>Banner CTA</div>
        <p style={{ margin: '6px 0', color: palette.textMuted }}>Inline value + action.</p>
      </div>
      <div className="flex-row" style={{ gap: 8, justifyContent: 'flex-end' }}>
        <button className="secondary-btn">Learn more</button>
        <button className="primary-btn">Start</button>
      </div>
    </div>
  ),
  'inline-cta': (palette) => (
    <div
      style={{
        height: '100%',
        borderRadius: 14,
        padding: 14,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: palette.surface1,
      }}
    >
      <span style={{ color: palette.text }}>Inline CTA</span>
      <span style={{ color: palette.accent, fontWeight: 700 }}>Read the guide →</span>
    </div>
  ),
  'floating-nav': (palette) => (
    <div
      style={{
        height: '100%',
        background: palette.surface1,
        borderRadius: 14,
        padding: 12,
        display: 'flex',
        gap: 8,
        alignItems: 'center',
      }}
    >
      {["Product", "Solutions", "Docs", "Pricing"].map((item) => (
        <span key={item} style={{ color: palette.text, fontWeight: 600, fontSize: 12 }}>
          {item}
        </span>
      ))}
      <span style={{ marginLeft: 'auto', color: palette.accent, fontWeight: 700 }}>Launch</span>
    </div>
  ),
  'sidebar-nav': (palette) => (
    <div
      style={{
        height: '100%',
        display: 'grid',
        gridTemplateColumns: '0.35fr 1fr',
        gap: 10,
      }}
    >
      <div
        style={{
          background: palette.surface1,
          borderRadius: 12,
          padding: 10,
          display: 'grid',
          gap: 8,
        }}
      >
        {["Home", "Dashboard", "Team", "Settings"].map((item, idx) => (
          <div key={item} className="flex-row" style={{ gap: 6, color: idx === 1 ? palette.accent : palette.text }}>
            <LayoutDashboard size={14} /> {item}
          </div>
        ))}
      </div>
      <div
        style={{ background: palette.surface1, borderRadius: 12, padding: 12, color: palette.text }}
      >
        App canvas
      </div>
    </div>
  ),
  'mega-nav': (palette) => (
    <div
      style={{
        height: '100%',
        background: palette.surface1,
        borderRadius: 14,
        padding: 12,
        display: 'grid',
        gap: 8,
      }}
    >
      <div className="flex-row" style={{ gap: 10, color: palette.text }}>
        {["Product", "Developers", "Company"].map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <div className="grid-auto" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
        {['Builder', 'API', 'Blog', 'Careers'].map((item) => (
          <PreviewBlock key={item} label={item} value="Explore" palette={palette} />
        ))}
      </div>
    </div>
  ),
  'bento-pricing': (palette) => (
    <div
      style={{
        height: '100%',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
        gap: 10,
      }}
    >
      {['Starter', 'Pro', 'Enterprise'].map((tier, idx) => (
        <PreviewBlock key={tier} label={tier} value={`$${(idx + 1) * 24}/mo`} palette={palette} />
      ))}
    </div>
  ),
  'toggle-pricing': (palette) => (
    <div
      style={{
        height: '100%',
        padding: 14,
        background: palette.surface1,
        borderRadius: 12,
        display: 'grid',
        gap: 10,
      }}
    >
      <div className="flex-row" style={{ gap: 8, color: palette.text }}>
        <span style={{ fontWeight: 700 }}>Billing</span>
        <span className="badge" style={{ background: 'rgba(255,255,255,0.08)', color: palette.text }}>
          Toggle monthly/annual
        </span>
      </div>
      <div className="grid-auto">
        <PreviewBlock label="Monthly" value="$34" palette={palette} />
        <PreviewBlock label="Annual" value="$28" palette={palette} />
      </div>
    </div>
  ),
  'comparison-pricing': (palette) => (
    <div
      style={{
        height: '100%',
        padding: 14,
        background: palette.surface1,
        borderRadius: 12,
        display: 'grid',
        gap: 8,
      }}
    >
      <PreviewBlock label="LCP" value="1.2s" palette={palette} />
      <PreviewBlock label="CLS" value="0.05" palette={palette} />
      <PreviewBlock label="Uptime" value="99.99%" palette={palette} />
    </div>
  ),
  'icon-features': (palette) => (
    <div className="grid-auto" style={{ height: '100%', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
      {['Realtime', 'Secure', 'Snappy', 'Composable'].map((item) => (
        <PreviewBlock key={item} label={item} value="Elite" palette={palette} />
      ))}
    </div>
  ),
  'alternating-features': (palette) => (
    <div style={{ height: '100%', display: 'grid', gap: 10 }}>
      <PreviewBlock label="Feature A" value="Left text" palette={palette} />
      <PreviewBlock label="Feature B" value="Right image" palette={palette} />
    </div>
  ),
  'bento-features': (palette) => (
    <div className="grid-auto" style={{ height: '100%', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
      {['Speed', 'Coverage', 'Design', 'Docs', 'A11y', 'Motion'].map((item) => (
        <PreviewBlock key={item} label={item} value="A+" palette={palette} />
      ))}
    </div>
  ),
  'carousel-testimonials': (palette) => (
    <div
      style={{
        height: '100%',
        background: palette.surface1,
        borderRadius: 12,
        padding: 14,
        display: 'grid',
        gap: 8,
      }}
    >
      <p style={{ margin: 0, color: palette.text }}>
        “Elite quality, consistent craft.”
      </p>
      <span style={{ color: palette.textMuted }}>Lead Designer, DTC</span>
    </div>
  ),
  'grid-testimonials': (palette) => (
    <div className="grid-auto" style={{ height: '100%', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
      {['Flow state', 'Team ready', 'Codegen'].map((item) => (
        <PreviewBlock key={item} label={item} value="5/5" palette={palette} />
      ))}
    </div>
  ),
  'minimal-footer': (palette) => (
    <div
      style={{
        height: '100%',
        padding: 14,
        background: palette.surface1,
        borderRadius: 12,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        color: palette.text,
      }}
    >
      <span>© Vibecoder</span>
      <span style={{ color: palette.textMuted }}>Docs</span>
      <span style={{ color: palette.textMuted }}>Privacy</span>
    </div>
  ),
  'newsletter-footer': (palette) => (
    <div
      style={{
        height: '100%',
        padding: 14,
        background: palette.surface1,
        borderRadius: 12,
        display: 'grid',
        gap: 8,
        color: palette.text,
      }}
    >
      <strong>Stay ahead</strong>
      <div className="flex-row" style={{ gap: 8 }}>
        <div
          style={{
            flex: 1,
            padding: '8px 10px',
            borderRadius: 10,
            background: palette.surface2,
            color: palette.textMuted,
            fontSize: 12,
          }}
        >
          you@elite.design
        </div>
        <button className="primary-btn">Join</button>
      </div>
    </div>
  ),
  'glass-form': (palette) => (
    <div
      style={{
        height: '100%',
        background: palette.surface1,
        borderRadius: 14,
        padding: 14,
        display: 'grid',
        gap: 10,
        color: palette.text,
      }}
    >
      <div className="badge" style={{ background: 'rgba(255,255,255,0.08)', color: palette.text }}>
        Contact
      </div>
      <div style={{ background: palette.surface2, borderRadius: 10, padding: 8 }}>Name</div>
      <div style={{ background: palette.surface2, borderRadius: 10, padding: 8 }}>Email</div>
      <button className="primary-btn">Submit</button>
    </div>
  ),
  'multistep-form': (palette) => (
    <div
      style={{
        height: '100%',
        background: palette.surface1,
        borderRadius: 14,
        padding: 14,
        display: 'grid',
        gap: 10,
        color: palette.text,
      }}
    >
      <div className="flex-row" style={{ gap: 8, color: palette.text }}>
        <span style={{ fontWeight: 700 }}>Step 2/4</span>
        <span style={{ color: palette.textMuted }}>Details</span>
      </div>
      <div className="grid-auto">
        <PreviewBlock label="Team size" value="12" palette={palette} />
        <PreviewBlock label="Stack" value="Next.js" palette={palette} />
      </div>
      <button className="primary-btn">Next</button>
    </div>
  ),
};

const ComponentPreview = ({ previewId, genomeKey = 'gen_neo_glass_07', height = 180 }) => {
  const palette = previewPalette(genomes[genomeKey]);
  const render = previewRenderers[previewId];
  return (
    <div style={{ position: 'relative', height, overflow: 'hidden' }}>
      <motion.div
        key={previewId}
        initial={{ opacity: 0.6, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        style={{ height: '100%' }}
      >
        {render ? render(palette) : <div style={{ height: '100%', background: palette.surface1 }} />}
      </motion.div>
    </div>
  );
};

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
    const heroReplacement = componentCatalog.find((item) => item.id === 'cmp_hero_001');
    const ctaReplacement = componentCatalog.find((item) => item.id === 'cmp_cta_001');
    const navReplacement = componentCatalog.find((item) => item.id === 'cmp_nav_001');
    setAnalysisResults({
      totalComponents: 12,
      potentialLift: '156%',
      timeToImplement: '15 minutes',
      lowQuality: [
        {
          current: 'Generic Bootstrap Hero',
          issue: 'Template smell, no hierarchy, cluttered CTA layout',
          severity: 'high',
          replacement: heroReplacement,
          impact: '+85% engagement',
        },
        {
          current: 'Default Material-UI Card',
          issue: 'Heavy shadows, 2018 aesthetic, no motion',
          severity: 'medium',
          replacement: ctaReplacement,
          impact: '+45% click-through',
        },
        {
          current: 'Static Header Bar',
          issue: 'No depth, boring, takes too much space',
          severity: 'low',
          replacement: navReplacement,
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
                    <ComponentPreview previewId={item.preview} genomeKey={selectedGenome} height={150} />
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

              <div className="glass-card" style={{ padding: 12 }}>
                <ComponentPreview previewId={selectedComponent.preview} genomeKey={selectedGenome} height={220} />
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
