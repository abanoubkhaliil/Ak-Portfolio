// Direction A — Editorial / Studio
// Light-first. Serif display (Instrument Serif) + Inter body + JetBrains Mono micro.
// Indigo #4F46E5 as signature. Refined, senior, gallery-like.

const A = {
  bg: '#F6F4EE',          // warm paper
  bg2: '#EEEAE0',
  ink: '#0F0E14',
  ink2: '#2A2834',
  mute: '#6B6878',
  line: '#D9D4C7',
  accent: '#4F46E5',      // indigo
  accentInk: '#2E289E',
  accent2: '#F1EFFF',     // indigo wash
  serif: '"Instrument Serif", "Cormorant Garamond", Georgia, serif',
  sans: '"Inter", system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, Menlo, monospace',
};

// ─── A01 · Cover / Title card ─────────────────────────────────
function A_Cover() {
  return (
    <div style={{
      width: 1120, height: 700, background: A.bg, position: 'relative',
      fontFamily: A.sans, color: A.ink, overflow: 'hidden',
    }}>
      {/* grid lines */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `linear-gradient(${A.line} 1px, transparent 1px)`,
        backgroundSize: '100% 80px', opacity: 0.5 }} />
      {/* top bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between',
        padding: '28px 40px', fontFamily: A.mono, fontSize: 11,
        letterSpacing: 0.5, color: A.mute, textTransform: 'uppercase',
        borderBottom: `1px solid ${A.line}` }}>
        <span>AK · Style Guide</span>
        <span>Direction A — Editorial</span>
        <span>01 / 06</span>
      </div>

      <div style={{ padding: '80px 60px 40px', position: 'relative' }}>
        <div style={{ fontFamily: A.mono, fontSize: 11, letterSpacing: 1.5,
          color: A.accent, textTransform: 'uppercase', marginBottom: 40 }}>
          ① Identity · Visual language · Home page
        </div>

        <div style={{ fontFamily: A.serif, fontWeight: 400,
          fontSize: 148, lineHeight: 0.9, letterSpacing: -3,
          color: A.ink, marginBottom: 24 }}>
          Abanoub<br/>
          <span style={{ fontStyle: 'italic', color: A.accent }}>Khalil.</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between',
          alignItems: 'flex-end', marginTop: 48 }}>
          <div style={{ maxWidth: 460, fontSize: 17, lineHeight: 1.55, color: A.ink2 }}>
            A personal identity system for a senior WordPress &amp; Webflow
            developer — five years of shipping scalable, fast, findable
            multi-brand sites from Cairo.
          </div>
          <div style={{ fontFamily: A.mono, fontSize: 11, color: A.mute,
            letterSpacing: 0.5, textAlign: 'right', lineHeight: 1.8 }}>
            CAIRO, EG<br/>
            30.0444° N, 31.2357° E<br/>
            akstudio.me
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── A02 · Color system ──────────────────────────────────────
function A_Colors() {
  const Swatch = ({ hex, name, role, ink = '#fff' }) => (
    <div style={{ flex: 1, background: hex, color: ink, padding: '20px 18px',
      height: 220, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div style={{ fontFamily: A.mono, fontSize: 10, letterSpacing: 1,
        textTransform: 'uppercase', opacity: 0.7 }}>{role}</div>
      <div>
        <div style={{ fontFamily: A.serif, fontSize: 28, lineHeight: 1 }}>{name}</div>
        <div style={{ fontFamily: A.mono, fontSize: 12, marginTop: 6, opacity: 0.8 }}>{hex}</div>
      </div>
    </div>
  );
  return (
    <div style={{ width: 1120, height: 700, background: A.bg, fontFamily: A.sans,
      color: A.ink, padding: '56px 60px' }}>
      <Header label="② Color" title="A measured palette."
        sub="Indigo as signature. Warm paper as ground. Ink for voice." />
      <div style={{ display: 'flex', gap: 2, marginTop: 48 }}>
        <Swatch hex={A.ink} name="Ink" role="primary / text" />
        <Swatch hex={A.accent} name="Indigo" role="signature" />
        <Swatch hex="#7B74F0" name="Violet" role="accent hover" />
        <Swatch hex={A.bg} name="Paper" role="ground" ink={A.ink} />
        <Swatch hex={A.bg2} name="Stone" role="surface" ink={A.ink} />
        <Swatch hex={A.mute} name="Slate" role="meta" />
      </div>
      <div style={{ marginTop: 36, display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)',
        gap: 0, border: `1px solid ${A.line}` }}>
        {['#EFEDFF','#DAD5FF','#B8B0FF','#8B80F3','#6558ED','#4F46E5','#3F38C2','#2E289E','#20197A','#131058','#0A0838','#050325']
          .map((c, i) => (
            <div key={i} style={{ background: c, height: 54, display: 'flex',
              alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 6,
              fontFamily: A.mono, fontSize: 9,
              color: i < 4 ? A.ink2 : '#fff', opacity: 0.85 }}>
              {i === 0 ? 50 : i * 100}
            </div>
          ))}
      </div>
    </div>
  );
}

// ─── A03 · Typography ────────────────────────────────────────
function A_Type() {
  return (
    <div style={{ width: 1120, height: 700, background: A.bg, fontFamily: A.sans,
      color: A.ink, padding: '56px 60px' }}>
      <Header label="③ Typography" title="Serif voice, sans utility, mono detail."
        sub="Instrument Serif for display. Inter for UI. JetBrains Mono for code and metadata." />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, marginTop: 40 }}>
        <div>
          <TypeRow role="DISPLAY · Instrument Serif · 96 / 0.95" sample={
            <span style={{ fontFamily: A.serif, fontSize: 84, lineHeight: 0.95,
              letterSpacing: -1.5 }}>
              Builds <em style={{ color: A.accent }}>that perform.</em>
            </span>
          } />
          <TypeRow role="H1 · Instrument Serif · 56" sample={
            <span style={{ fontFamily: A.serif, fontSize: 48, letterSpacing: -0.8 }}>
              Selected work, 2019 — 2026
            </span>
          } />
          <TypeRow role="H2 · Inter Medium · 28" sample={
            <span style={{ fontSize: 24, fontWeight: 500, letterSpacing: -0.3 }}>
              Senior WordPress &amp; Webflow Developer
            </span>
          } />
        </div>
        <div>
          <TypeRow role="BODY · Inter Regular · 17 / 1.55" sample={
            <p style={{ fontSize: 15, lineHeight: 1.55, margin: 0, color: A.ink2 }}>
              Five years engineering scalable, SEO-optimized sites on
              WordPress and Webflow. Comfortable in ACF, Elementor, JetEngine,
              Relume, Finsweet — and the Core Web Vitals that keep them fast.
            </p>
          } />
          <TypeRow role="META · JetBrains Mono · 11 / tracked" sample={
            <span style={{ fontFamily: A.mono, fontSize: 11,
              letterSpacing: 1.5, textTransform: 'uppercase', color: A.accent }}>
              01 · IN-HOUSE · INVITRO CAPITAL · 2024 — NOW
            </span>
          } />
          <TypeRow role="UI · Inter SemiBold · 14" sample={
            <span style={{ fontSize: 13, fontWeight: 600 }}>
              View case study →
            </span>
          } />
          <TypeRow role="QUOTE · Instrument Serif Italic · 22" sample={
            <span style={{ fontFamily: A.serif, fontSize: 20, fontStyle: 'italic',
              lineHeight: 1.3, color: A.ink2 }}>
              “Passed QA on first submission.”
            </span>
          } />
        </div>
      </div>
    </div>
  );
}

function TypeRow({ role, sample }) {
  return (
    <div style={{ padding: '18px 0', borderTop: `1px solid ${A.line}` }}>
      <div style={{ fontFamily: A.mono, fontSize: 10, letterSpacing: 1,
        textTransform: 'uppercase', color: A.mute, marginBottom: 12 }}>{role}</div>
      {sample}
    </div>
  );
}

// ─── A04 · Components ────────────────────────────────────────
function A_Components() {
  return (
    <div style={{ width: 1120, height: 700, background: A.bg, fontFamily: A.sans,
      color: A.ink, padding: '56px 60px' }}>
      <Header label="④ Components"
        title="Quiet on the outside. Precise on the inside."
        sub="Thin rules, generous padding, understated shadows. Motion is subtle." />

      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr 1fr', gap: 28, marginTop: 40 }}>
        {/* Buttons */}
        <div>
          <Sub>Buttons</Sub>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <button style={{ ...btnBase, background: A.ink, color: A.bg }}>
              Start a project <span style={{ fontFamily: A.mono, marginLeft: 8, opacity: 0.6 }}>↗</span>
            </button>
            <button style={{ ...btnBase, background: A.accent, color: '#fff' }}>
              View selected work
            </button>
            <button style={{ ...btnBase, background: 'transparent', color: A.ink,
              border: `1px solid ${A.ink}` }}>
              Download CV — PDF
            </button>
            <button style={{ padding: 0, fontSize: 14, fontWeight: 500,
              background: 'transparent', border: 0, borderBottom: `1px solid ${A.ink}`,
              alignSelf: 'flex-start', color: A.ink, paddingBottom: 2 }}>
              Read case study →
            </button>
          </div>
        </div>

        {/* Case card */}
        <div>
          <Sub>Work card</Sub>
          <div style={{ background: '#fff', border: `1px solid ${A.line}`,
            overflow: 'hidden' }}>
            <div style={{ height: 160, background: A.bg2, position: 'relative',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              borderBottom: `1px solid ${A.line}` }}>
              <div style={{ fontFamily: A.serif, fontSize: 54, color: A.ink, fontStyle: 'italic' }}>AllCare</div>
              <div style={{ position: 'absolute', top: 12, left: 12,
                fontFamily: A.mono, fontSize: 10, color: A.mute,
                letterSpacing: 1, textTransform: 'uppercase' }}>
                01 · WordPress
              </div>
            </div>
            <div style={{ padding: '18px 20px 22px' }}>
              <div style={{ fontFamily: A.serif, fontSize: 24, letterSpacing: -0.4 }}>
                AllCare.ai
              </div>
              <div style={{ fontSize: 13, color: A.mute, marginTop: 4 }}>
                Multi-brand platform · ACF Pro · SEMrush audit
              </div>
              <div style={{ display: 'flex', gap: 6, marginTop: 14, flexWrap: 'wrap' }}>
                {['WordPress','ACF','SEO','CWV'].map(t =>
                  <span key={t} style={tag}>{t}</span>)}
              </div>
            </div>
          </div>
        </div>

        {/* Metric + nav */}
        <div>
          <Sub>Stat card</Sub>
          <div style={{ background: A.ink, color: A.bg, padding: '20px 22px' }}>
            <div style={{ fontFamily: A.serif, fontSize: 64, lineHeight: 1,
              letterSpacing: -1.5, color: A.accent2 }}>
              99.9<span style={{ color: A.accent }}>%</span>
            </div>
            <div style={{ fontSize: 13, opacity: 0.7, marginTop: 8, lineHeight: 1.4 }}>
              Uptime across four in-house ventures — InVitro, AllCare, AllRx, Electricians LA.
            </div>
          </div>
          <Sub style={{ marginTop: 22 }}>Nav link</Sub>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {['Work','About','Journal','Contact'].map((n, i) => (
              <div key={n} style={{ display: 'flex', justifyContent: 'space-between',
                padding: '8px 0', borderBottom: `1px solid ${A.line}`,
                fontSize: 14, color: i === 0 ? A.accent : A.ink }}>
                <span style={{ fontFamily: A.serif, fontSize: 18 }}>
                  {i === 0 && <span style={{ color: A.accent }}>● </span>}
                  {n}
                </span>
                <span style={{ fontFamily: A.mono, fontSize: 11, color: A.mute }}>
                  0{i + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const btnBase = {
  padding: '14px 20px', fontSize: 14, fontWeight: 500,
  fontFamily: A.sans, border: 0, borderRadius: 0,
  cursor: 'pointer', textAlign: 'left', display: 'flex',
  justifyContent: 'space-between', alignItems: 'center',
};
const tag = {
  fontFamily: A.mono, fontSize: 10, letterSpacing: 0.5,
  textTransform: 'uppercase', color: A.ink2,
  border: `1px solid ${A.line}`, padding: '4px 8px',
};
function Sub({ children, style }) {
  return <div style={{ fontFamily: A.mono, fontSize: 10, letterSpacing: 1,
    textTransform: 'uppercase', color: A.mute, marginBottom: 14, ...style }}>{children}</div>;
}
function Header({ label, title, sub }) {
  return (
    <div>
      <div style={{ fontFamily: A.mono, fontSize: 11, letterSpacing: 1.5,
        color: A.accent, textTransform: 'uppercase' }}>{label}</div>
      <div style={{ fontFamily: A.serif, fontSize: 56, lineHeight: 1, letterSpacing: -1,
        marginTop: 16, maxWidth: 760 }}>{title}</div>
      {sub && <div style={{ fontSize: 15, color: A.mute, marginTop: 14, maxWidth: 540 }}>{sub}</div>}
    </div>
  );
}

// ─── A05 & A06 · Home page mockup (two artboards) ────────────
function A_Home({ onNav = () => {} } = {}) {
  return (
    <div style={{ width: '100%', minHeight: 1800, background: A.bg,
      fontFamily: A.sans, color: A.ink, position: 'relative', overflow: 'hidden' }}>
      {typeof A_Nav !== 'undefined' && <A_Nav active="home" onNav={onNav} />}

      {/* hero */}
      <div style={{ padding: '80px 48px 60px', position: 'relative' }}>
        <div style={{ fontFamily: A.mono, fontSize: 11, letterSpacing: 1.5,
          color: A.accent, textTransform: 'uppercase', marginBottom: 32 }}>
          (01) Index · Cairo, Egypt · 5+ years
        </div>

        <div style={{ fontFamily: A.serif, fontSize: 152, lineHeight: 0.92,
          letterSpacing: -4, fontWeight: 400 }}>
          I build websites<br/>
          that are <em style={{ color: A.accent }}>fast,</em><br/>
          <em style={{ color: A.accent }}>findable,</em> and<br/>
          made to scale.
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between',
          alignItems: 'flex-end', marginTop: 64 }}>
          <div style={{ maxWidth: 440, fontSize: 17, lineHeight: 1.55, color: A.ink2 }}>
            Senior WordPress &amp; Webflow developer. Five years building
            multi-brand platforms — custom themes, CMS architectures, SEO
            audits, Core Web Vitals wins. Currently in-house at InVitro Capital.
          </div>
          <div style={{ display: 'flex', gap: 14 }}>
            <button style={{ ...btnBase, background: A.ink, color: A.bg }}>
              Start a project&nbsp;&nbsp;↗
            </button>
            <button style={{ ...btnBase, background: 'transparent', color: A.ink,
              border: `1px solid ${A.ink}` }}>
              View work
            </button>
          </div>
        </div>
      </div>

      {/* capabilities strip */}
      <div style={{ borderTop: `1px solid ${A.line}`, borderBottom: `1px solid ${A.line}`,
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {[
          { k: 'WordPress', v: 'Custom themes & plugins · ACF Pro · Elementor · JetEngine · WooCommerce' },
          { k: 'Webflow', v: 'CMS collections · Relume · Finsweet · component libraries · Ecommerce' },
          { k: 'Performance', v: 'Core Web Vitals · caching · asset pipelines · regression testing' },
          { k: 'Findability', v: 'SEMrush audits · structured data · llms.txt for AI indexing' },
        ].map((c, i) => (
          <div key={c.k} style={{ padding: '28px 24px',
            borderRight: i < 3 ? `1px solid ${A.line}` : 'none' }}>
            <div style={{ fontFamily: A.mono, fontSize: 10, letterSpacing: 1,
              color: A.accent, textTransform: 'uppercase' }}>
              0{i+1} — {c.k}
            </div>
            <div style={{ fontSize: 13, color: A.ink2, marginTop: 14, lineHeight: 1.5 }}>
              {c.v}
            </div>
          </div>
        ))}
      </div>

      {/* selected work */}
      <div style={{ padding: '72px 48px 40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{ fontFamily: A.mono, fontSize: 11, letterSpacing: 1.5,
              color: A.mute, textTransform: 'uppercase' }}>(02) Selected work</div>
            <div style={{ fontFamily: A.serif, fontSize: 56, letterSpacing: -1, marginTop: 12 }}>
              Twelve sites, four years, <em style={{ color: A.accent }}>one bar.</em>
            </div>
          </div>
          <div style={{ fontFamily: A.mono, fontSize: 11, color: A.mute }}>
            INDEX · 01 — 04 OF 12
          </div>
        </div>

        <div style={{ marginTop: 44, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2,
          border: `1px solid ${A.line}`, background: A.line }}>
          {[
            { n: '01', name: 'InVitro Capital', tag: 'WordPress · ACF · SEO', col: '#E9E4FF' },
            { n: '02', name: 'AllCare.ai', tag: 'WordPress · WooCommerce', col: '#DFEAD7' },
            { n: '03', name: 'Meezy.eu', tag: 'Webflow · CWV', col: '#FFE2CC' },
            { n: '04', name: 'Kaii Lab', tag: 'Webflow · Relume', col: '#D7E4EE' },
          ].map((w) => (
            <div key={w.n} style={{ background: '#fff', padding: 0 }}>
              <div style={{ height: 280, background: w.col, position: 'relative',
                display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ fontFamily: A.serif, fontSize: 72, color: A.ink,
                  fontStyle: 'italic', letterSpacing: -2 }}>{w.name.split('.')[0].split(' ')[0]}</div>
                <div style={{ position: 'absolute', top: 20, left: 20,
                  fontFamily: A.mono, fontSize: 10, letterSpacing: 1,
                  color: A.ink2, textTransform: 'uppercase' }}>{w.n} / 12</div>
                <div style={{ position: 'absolute', bottom: 20, right: 20,
                  fontFamily: A.mono, fontSize: 10, letterSpacing: 1,
                  color: A.ink2, textTransform: 'uppercase' }}>Case study ↗</div>
              </div>
              <div style={{ padding: '20px 24px', display: 'flex',
                justifyContent: 'space-between', alignItems: 'baseline' }}>
                <div style={{ fontFamily: A.serif, fontSize: 28, letterSpacing: -0.5 }}>{w.name}</div>
                <div style={{ fontFamily: A.mono, fontSize: 11, color: A.mute,
                  letterSpacing: 0.5 }}>{w.tag}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* metric band */}
      <div style={{ background: A.ink, color: A.bg, padding: '56px 48px',
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 48 }}>
        {[
          { n: '5+', l: 'years shipping production sites' },
          { n: '40%', l: 'faster content updates for marketing teams' },
          { n: '99.9%', l: 'uptime across four concurrent brands' },
          { n: '60%', l: 'fewer post-launch bugs via QA workflows' },
        ].map(m => (
          <div key={m.n}>
            <div style={{ fontFamily: A.serif, fontSize: 88, lineHeight: 1,
              letterSpacing: -2, color: A.accent2 }}>
              {m.n.replace(/[^\d.+%]/g, '').match(/%|\+/) ?
                <>
                  <span>{m.n.replace(/[%+]/g, '')}</span>
                  <span style={{ color: A.accent }}>{m.n.match(/[%+]/)?.[0]}</span>
                </>
                : m.n}
            </div>
            <div style={{ fontSize: 13, opacity: 0.7, marginTop: 10, lineHeight: 1.5,
              maxWidth: 180 }}>{m.l}</div>
          </div>
        ))}
      </div>

      {/* footer CTA */}
      <div style={{ padding: '80px 48px' }}>
        <div style={{ fontFamily: A.serif, fontSize: 96, lineHeight: 1,
          letterSpacing: -2, maxWidth: 900 }}>
          Have a build that needs to <em style={{ color: A.accent }}>ship and stay fast?</em>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between',
          alignItems: 'flex-end', marginTop: 48 }}>
          <div style={{ fontSize: 15, color: A.ink2, maxWidth: 380 }}>
            abanoubedd@gmail.com — usually responds within a day. Cairo, open to
            remote and in-house engagements.
          </div>
          <button onClick={() => onNav('contact')} style={{ padding: '18px 28px',
            background: A.ink, color: A.bg, border: 0, fontSize: 14,
            fontWeight: 500, cursor: 'pointer' }}>Start a project ↗</button>
        </div>
      </div>
      {typeof A_Footer !== 'undefined' && <A_Footer onNav={onNav} />}
    </div>
  );
}

Object.assign(window, { A_Cover, A_Colors, A_Type, A_Components, A_Home });
