// Shared tokens for both directions + common UI primitives

const TOK_A = {
  bg: '#F6F4EE', bg2: '#EEEAE0', ink: '#0F0E14', ink2: '#2A2834',
  mute: '#6B6878', line: '#D9D4C7', accent: '#4F46E5',
  accentInk: '#2E289E', accent2: '#F1EFFF',
  serif: '"Instrument Serif", "Cormorant Garamond", Georgia, serif',
  sans: '"Inter", system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, Menlo, monospace',
};
const TOK_B = {
  bg: '#0B0B10', bg2: '#111119', bg3: '#181824', surface: '#1C1C28',
  ink: '#F2F2F7', ink2: '#B4B4C2', mute: '#6B6B80', line: '#26262F',
  accent: '#4F46E5', accentGlow: '#7B74F0',
  ok: '#4ADE80', warn: '#FBBF24',
  sans: '"Space Grotesk", "Inter", system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, Menlo, monospace',
};

const PAGES = [
  { id: 'home',     label: 'Home' },
  { id: 'about',    label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'work',     label: 'Work' },
  { id: 'blog',     label: 'Blog' },
  { id: 'post',     label: 'Blog post' },
  { id: 'contact',  label: 'Contact' },
  { id: 'ai',       label: 'AI Resources' },
  { id: 'uses',     label: 'Uses' },
  { id: 'policy',   label: 'Policy' },
];

// ── A (Editorial) shared chrome ──────────────────────────────
function A_Nav({ active, onNav }) {
  const T = TOK_A;
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between',
      alignItems: 'center', padding: '24px 48px',
      borderBottom: `1px solid ${T.line}` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10,
        cursor: 'pointer' }} onClick={() => onNav('home')}>
        <div style={{ width: 28, height: 28, background: T.ink, color: T.bg,
          fontFamily: T.serif, fontSize: 18, display: 'flex',
          alignItems: 'center', justifyContent: 'center', fontStyle: 'italic' }}>ak</div>
        <div style={{ fontFamily: T.mono, fontSize: 11, letterSpacing: 1,
          textTransform: 'uppercase', color: T.mute }}>
          Abanoub Khalil — studio of one
        </div>
      </div>
      <div style={{ display: 'flex', gap: 28, fontSize: 13, fontWeight: 500,
        alignItems: 'center' }}>
        {['about','services','work','blog','contact'].map(p => (
          <span key={p} onClick={() => onNav(p)} style={{
            cursor: 'pointer', color: active === p ? T.accent : T.ink,
            textTransform: 'capitalize',
            borderBottom: active === p ? `1px solid ${T.accent}` : 'none',
            paddingBottom: 2 }}>{p}</span>
        ))}
        <span style={{ display: 'flex', alignItems: 'center', gap: 6,
          color: T.mute, fontFamily: T.mono, fontSize: 11, letterSpacing: 1 }}>
          <span style={{ width: 7, height: 7, borderRadius: 7, background: '#2EAE6B' }}/>
          AVAILABLE · Q3 2026
        </span>
      </div>
    </div>
  );
}

function A_Footer({ onNav }) {
  const T = TOK_A;
  return (
    <div style={{ borderTop: `1px solid ${T.line}`, padding: '56px 48px 32px',
      background: T.bg2 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40 }}>
        <div>
          <div style={{ fontFamily: T.serif, fontSize: 48, letterSpacing: -1,
            lineHeight: 1 }}>
            Abanoub<br/>
            <em style={{ color: T.accent }}>Khalil.</em>
          </div>
          <div style={{ fontSize: 13, color: T.mute, marginTop: 16, maxWidth: 320, lineHeight: 1.5 }}>
            Senior WordPress &amp; Webflow developer. Cairo, Egypt. Open to
            remote and in-house engagements.
          </div>
        </div>
        {[
          { t: 'Site', l: ['home','about','services','work'] },
          { t: 'Reading', l: ['blog','ai','uses','policy'] },
          { t: 'Elsewhere', l: ['linkedin','github','email','cv'] },
        ].map(col => (
          <div key={col.t}>
            <div style={{ fontFamily: T.mono, fontSize: 10, letterSpacing: 1,
              color: T.mute, textTransform: 'uppercase', marginBottom: 14 }}>{col.t}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {col.l.map(x => (
                <span key={x} onClick={() => PAGES.find(p => p.id === x) && onNav(x)}
                  style={{ fontFamily: T.serif, fontSize: 22, color: T.ink,
                    textTransform: 'capitalize', cursor: 'pointer' }}>
                  {x} <span style={{ color: T.mute, fontFamily: T.mono, fontSize: 11 }}>→</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 48, paddingTop: 20, borderTop: `1px solid ${T.line}`,
        display: 'flex', justifyContent: 'space-between',
        fontFamily: T.mono, fontSize: 10, letterSpacing: 1,
        color: T.mute, textTransform: 'uppercase' }}>
        <span>© 2026 Abanoub Khalil</span>
        <span>Built with care in Cairo · 30.0444° N, 31.2357° E</span>
        <span>akstudio.me</span>
      </div>
    </div>
  );
}

// ── B (Technical) shared chrome ──────────────────────────────
function B_Nav({ active, onNav }) {
  const T = TOK_B;
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between',
      alignItems: 'center', padding: '20px 40px',
      borderBottom: `1px solid ${T.line}`, fontFamily: T.mono, fontSize: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10,
        cursor: 'pointer' }} onClick={() => onNav('home')}>
        <div style={{ width: 28, height: 28, background: T.accent,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 700, fontSize: 14, color: '#fff', borderRadius: 2 }}>ak</div>
        <span style={{ color: T.mute }}>abanoub.khalil</span>
        <span style={{ color: T.ink }}>/ senior dev</span>
      </div>
      <div style={{ display: 'flex', gap: 22, color: T.ink2 }}>
        {[['01','about'],['02','services'],['03','work'],['04','blog'],['05','contact']].map(([n, p], i) => (
          <span key={p} onClick={() => onNav(p)} style={{
            cursor: 'pointer', color: active === p ? T.accent : T.ink2 }}>
            [{n}] {p}
          </span>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: T.ok }}>
        <span style={{ width: 7, height: 7, borderRadius: 7, background: T.ok }}/>
        available · q3 2026
      </div>
    </div>
  );
}

function B_Footer({ onNav }) {
  const T = TOK_B;
  return (
    <div style={{ borderTop: `1px solid ${T.line}`, background: T.bg2,
      padding: '48px 40px 24px', fontFamily: T.mono, fontSize: 12 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 32 }}>
        <div>
          <div style={{ fontFamily: T.sans, fontSize: 48, fontWeight: 700,
            letterSpacing: -2, lineHeight: 0.95 }}>
            abanoub<br/>khalil<span style={{ color: T.accent }}>.</span>
          </div>
          <div style={{ color: T.ink2, marginTop: 16, maxWidth: 340, lineHeight: 1.5,
            fontFamily: T.sans, fontSize: 13 }}>
            senior_wp_webflow_developer · cairo.eg · currently @ invitro_capital
          </div>
        </div>
        {[
          { t: '// site', l: ['home','about','services','work'] },
          { t: '// reading', l: ['blog','ai','uses','policy'] },
          { t: '// connect', l: ['email','linkedin','github','cv.pdf'] },
        ].map(col => (
          <div key={col.t}>
            <div style={{ color: T.mute, marginBottom: 14 }}>{col.t}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {col.l.map(x => (
                <span key={x} onClick={() => PAGES.find(p => p.id === x) && onNav(x)}
                  style={{ color: T.ink, cursor: 'pointer' }}>
                  ./{x}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 36, paddingTop: 18, borderTop: `1px solid ${T.line}`,
        display: 'flex', justifyContent: 'space-between', color: T.mute }}>
        <span>// © 2026 · all rights · some reserved</span>
        <span style={{ color: T.ok }}>● build:passing  ● uptime:99.9%</span>
        <span>akstudio.me</span>
      </div>
    </div>
  );
}

// Shared meta
const WORK_DATA = [
  { n: '01', p: 'InVitroCapital.com', s: 'wordpress · acf · semrush', r: 'lead dev', l: '1.4s', y: '2025', tag: 'WordPress · ACF · SEO', col: '#E9E4FF' },
  { n: '02', p: 'AllCare.ai', s: 'wordpress · woocommerce', r: 'lead dev', l: '1.8s', y: '2025', tag: 'WordPress · WooCommerce', col: '#DFEAD7' },
  { n: '03', p: 'AllRx.ai', s: 'wordpress · acf', r: 'lead dev', l: '1.7s', y: '2025', tag: 'WordPress · ACF', col: '#F3E2E0' },
  { n: '04', p: 'Electricians-la.com', s: 'wordpress · seo', r: 'lead dev', l: '1.5s', y: '2025', tag: 'WordPress · SEO', col: '#FFE2CC' },
  { n: '05', p: 'Meezy.eu', s: 'webflow · finsweet', r: 'sr webflow', l: '1.2s', y: '2024', tag: 'Webflow · CWV', col: '#D7E4EE' },
  { n: '06', p: 'Kaii Lab', s: 'webflow · relume', r: 'dev', l: '1.6s', y: '2023', tag: 'Webflow · Relume', col: '#EAD7EE' },
  { n: '07', p: 'Beltone Holding', s: 'wordpress · elementor', r: 'full-stack', l: '2.1s', y: '2024', tag: 'WordPress · Elementor', col: '#E2EEDD' },
  { n: '08', p: 'AwkwardAds', s: 'webflow', r: 'dev', l: '1.1s', y: '2022', tag: 'Webflow', col: '#FFE7A8' },
  { n: '09', p: 'Asfour Crystal', s: 'wordpress', r: 'dev', l: '1.9s', y: '2024', tag: 'WordPress', col: '#E0DAFF' },
  { n: '10', p: 'Rainman.co', s: 'webflow', r: 'dev', l: '1.0s', y: '2022', tag: 'Webflow', col: '#CFE7E2' },
  { n: '11', p: 'Cutmethane.eu', s: 'wordpress', r: 'dev', l: '1.7s', y: '2023', tag: 'WordPress', col: '#F4D9C5' },
  { n: '12', p: 'Obourplast', s: 'webflow', r: 'dev', l: '1.4s', y: '2022', tag: 'Webflow', col: '#E0ECD7' },
];

const SERVICES_DATA = [
  {
    n: '01', t: 'WordPress Development',
    d: 'Custom themes, plugins, and CMS architectures built on ACF Pro, Elementor Pro, JetEngine and WooCommerce. Clean PHP, real engineering — not page-builder soup.',
    items: ['Custom themes from Figma', 'ACF field architecture', 'WooCommerce stores', 'Custom post types & relations', 'Plugin extensions (e.g. Ultimate Member)', 'REST API integrations'],
    price: 'from $3.5k', dur: '2–6 weeks',
  },
  {
    n: '02', t: 'Webflow Development',
    d: 'Webflow CMS builds with Relume, Finsweet and Lumos. Reusable component libraries, dynamic interactions, and global style systems that designers love handing off.',
    items: ['Figma-to-Webflow builds', 'CMS collection architecture', 'Finsweet CMS attributes', 'Relume component libraries', 'Webflow Ecommerce', 'Client training & handoff'],
    price: 'from $2.5k', dur: '1–4 weeks',
  },
  {
    n: '03', t: 'Performance & Core Web Vitals',
    d: 'Diagnose and fix slow sites. LCP, CLS, FID tuning with measurable before/after. Caching, image pipelines, render-blocking audits, and regression workflows.',
    items: ['Lighthouse audits', 'LCP / CLS / FID tuning', 'Image & asset pipelines', 'Caching strategy', 'Third-party script audit', 'Regression monitoring'],
    price: 'from $1.2k', dur: '3–10 days',
  },
  {
    n: '04', t: 'SEO & AI Findability',
    d: 'Full SEMrush audits, structured data, on-page SEO, and llms.txt for AI language-model indexing so your content surfaces in ChatGPT and Claude.',
    items: ['SEMrush technical audit', 'Schema / structured data', 'On-page optimization', 'llms.txt for AI indexing', 'Internal linking', 'Core Web Vitals SEO'],
    price: 'from $900', dur: '1–2 weeks',
  },
  {
    n: '05', t: 'Multi-brand maintenance',
    d: 'Monthly retainer for teams running 2+ brands. Uptime, updates, backups, regression testing, and a shared component library so nothing drifts.',
    items: ['99.9% uptime SLA', 'Weekly updates & backups', 'Shared component library', 'Regression testing', 'Security patching', 'Priority response'],
    price: 'from $1.8k/mo', dur: 'ongoing',
  },
];

const BLOG_DATA = [
  { n: '01', t: 'Why I write llms.txt for every site I ship', date: 'Apr 2026', read: '6 min', cat: 'AI' },
  { n: '02', t: 'ACF Pro patterns that hold up at 500+ posts', date: 'Mar 2026', read: '11 min', cat: 'WordPress' },
  { n: '03', t: 'The Webflow–Finsweet CMS pattern I use on every build', date: 'Feb 2026', read: '8 min', cat: 'Webflow' },
  { n: '04', t: 'I took four brands from 4s LCP to under 2s — here is how', date: 'Jan 2026', read: '14 min', cat: 'Performance' },
  { n: '05', t: 'Cursor AI in a WordPress workflow, one year in', date: 'Dec 2025', read: '7 min', cat: 'AI' },
  { n: '06', t: 'The SEMrush audit checklist I run before every launch', date: 'Nov 2025', read: '9 min', cat: 'SEO' },
  { n: '07', t: 'Webflow component libraries: naming, scope, governance', date: 'Oct 2025', read: '10 min', cat: 'Webflow' },
  { n: '08', t: 'When to pick Elementor vs Gutenberg vs custom blocks', date: 'Sep 2025', read: '8 min', cat: 'WordPress' },
];

Object.assign(window, {
  TOK_A, TOK_B, PAGES,
  A_Nav, A_Footer, B_Nav, B_Footer,
  WORK_DATA, SERVICES_DATA, BLOG_DATA,
});
