// Direction B — Developer / Technical
// Dark-first. Neue Haas Grotesk-like sans (Space Grotesk) + JetBrains Mono.
// Grid-forward. Terminal cues. Metric-heavy. Indigo #4F46E5 as electric accent.

const B = {
  bg: '#0B0B10',
  bg2: '#111119',
  bg3: '#181824',
  surface: '#1C1C28',
  ink: '#F2F2F7',
  ink2: '#B4B4C2',
  mute: '#6B6B80',
  line: '#26262F',
  accent: '#4F46E5',
  accentGlow: '#7B74F0',
  ok: '#4ADE80',
  warn: '#FBBF24',
  sans: '"Space Grotesk", "Inter", system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, Menlo, monospace',
};

// ─── B01 · Cover ─────────────────────────────────────────────
function B_Cover() {
  return (
    <div style={{ width: 1120, height: 700, background: B.bg,
      color: B.ink, fontFamily: B.sans, position: 'relative', overflow: 'hidden' }}>
      {/* grid */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `linear-gradient(${B.line} 1px, transparent 1px),
                          linear-gradient(90deg, ${B.line} 1px, transparent 1px)`,
        backgroundSize: '80px 80px', opacity: 0.6 }} />
      {/* corner crosshairs */}
      {[['20px','20px'],['20px','auto','20px'],['auto','20px','auto','20px'],['auto','auto','20px','auto']]
        .map((p, i) => (
          <div key={i} style={{ position: 'absolute',
            top: p[0], right: p[1], bottom: p[2], left: p[3],
            width: 16, height: 16, borderTop: `1px solid ${B.accent}`,
            borderLeft: `1px solid ${B.accent}`,
            transform: i === 1 ? 'rotate(90deg)' : i === 2 ? 'rotate(180deg)' : i === 3 ? 'rotate(270deg)' : '' }} />
        ))}

      <div style={{ display: 'flex', justifyContent: 'space-between',
        padding: '22px 40px', fontFamily: B.mono, fontSize: 11,
        color: B.mute, borderBottom: `1px solid ${B.line}` }}>
        <span>ak.style-guide.v1 // direction_b</span>
        <span>● build:passing</span>
        <span>[01/06]</span>
      </div>

      <div style={{ padding: '64px 60px 40px', position: 'relative' }}>
        <div style={{ fontFamily: B.mono, fontSize: 11, color: B.accent,
          letterSpacing: 0.5, marginBottom: 32 }}>
          $ cat identity.md
        </div>

        <div style={{ fontFamily: B.sans, fontWeight: 700, fontSize: 144,
          lineHeight: 0.9, letterSpacing: -5, marginBottom: 0 }}>
          Abanoub<br/>
          Khalil<span style={{ color: B.accent }}>.</span>
        </div>

        <div style={{ position: 'absolute', right: 60, top: 140,
          fontFamily: B.mono, fontSize: 11, color: B.mute,
          textAlign: 'right', lineHeight: 1.9, borderLeft: `1px solid ${B.line}`,
          paddingLeft: 14 }}>
          <div>./role         senior dev</div>
          <div>./stack        wp + webflow</div>
          <div>./exp          5+ years</div>
          <div>./location     cairo, eg</div>
          <div>./uptime       <span style={{ color: B.ok }}>99.9%</span></div>
        </div>

        <div style={{ display: 'flex', gap: 40, marginTop: 56,
          fontSize: 15, color: B.ink2, maxWidth: 640 }}>
          Technical identity system — typography, color, grid and
          components — for a senior WordPress &amp; Webflow developer who
          ships multi-brand sites that stay fast.
        </div>
      </div>
    </div>
  );
}

// ─── B02 · Color ─────────────────────────────────────────────
function B_Colors() {
  return (
    <div style={{ width: 1120, height: 700, background: B.bg, color: B.ink,
      fontFamily: B.sans, padding: '56px 60px' }}>
      <BHeader n="02" title="Color / tokens" sub="Dark-first. Indigo carries the signal. Mono keys carry state." />

      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 32, marginTop: 40 }}>
        <div>
          <div style={{ fontFamily: B.mono, fontSize: 10, color: B.mute,
            marginBottom: 14, letterSpacing: 1, textTransform: 'uppercase' }}>
            // indigo — signature scale
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(11, 1fr)', gap: 4 }}>
            {['#ECEBFF','#D6D4FF','#B8B0FF','#9086FA','#6F65F0','#4F46E5','#3F38C2','#2E289E','#20197A','#131058','#050325']
              .map((c, i) => (
                <div key={i} style={{ background: c, height: 96, borderRadius: 2,
                  display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                  padding: 8, fontFamily: B.mono, fontSize: 9,
                  color: i < 3 ? '#000' : '#fff', opacity: 0.95 }}>
                  <span>{(i + 1) * 100}</span>
                  <span style={{ opacity: 0.7 }}>{c}</span>
                </div>
              ))}
          </div>

          <div style={{ fontFamily: B.mono, fontSize: 10, color: B.mute,
            margin: '32px 0 14px', letterSpacing: 1, textTransform: 'uppercase' }}>
            // neutrals — surface stack
          </div>
          <div style={{ display: 'flex', gap: 4 }}>
            {[
              { c: B.bg, n: 'bg / 950' },
              { c: B.bg2, n: 'bg / 900' },
              { c: B.bg3, n: 'bg / 800' },
              { c: B.surface, n: 'surface / 700' },
              { c: B.line, n: 'line / 600' },
              { c: B.mute, n: 'mute / 400' },
              { c: B.ink2, n: 'ink / 200' },
              { c: B.ink, n: 'ink / 50' },
            ].map(s => (
              <div key={s.n} style={{ flex: 1, background: s.c, height: 80,
                border: `1px solid ${B.line}`, borderRadius: 2,
                padding: 8, fontFamily: B.mono, fontSize: 9,
                color: ['bg / 950','bg / 900','bg / 800','surface / 700','line / 600'].includes(s.n) ? B.ink2 : '#0B0B10' }}>
                {s.n}<br/>
                <span style={{ opacity: 0.6 }}>{s.c}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontFamily: B.mono, fontSize: 10, color: B.mute,
            marginBottom: 14, letterSpacing: 1, textTransform: 'uppercase' }}>
            // semantic
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { c: B.accent, n: '--accent', u: 'links · active · KPIs' },
              { c: B.ok, n: '--ok', u: 'uptime · pass · available' },
              { c: B.warn, n: '--warn', u: 'CWV fails · regressions' },
            ].map(s => (
              <div key={s.n} style={{ display: 'flex', alignItems: 'center', gap: 14,
                background: B.bg2, border: `1px solid ${B.line}`,
                borderRadius: 2, padding: '14px 16px' }}>
                <div style={{ width: 48, height: 48, background: s.c, borderRadius: 2 }} />
                <div>
                  <div style={{ fontFamily: B.mono, fontSize: 12 }}>{s.n}</div>
                  <div style={{ fontSize: 12, color: B.mute, marginTop: 2 }}>{s.u}</div>
                </div>
                <div style={{ marginLeft: 'auto', fontFamily: B.mono,
                  fontSize: 11, color: B.mute }}>{s.c}</div>
              </div>
            ))}
          </div>

          <div style={{ fontFamily: B.mono, fontSize: 10, color: B.mute,
            margin: '26px 0 14px', letterSpacing: 1, textTransform: 'uppercase' }}>
            // contrast matrix
          </div>
          <div style={{ background: B.bg2, border: `1px solid ${B.line}`,
            padding: 14, fontFamily: B.mono, fontSize: 11, lineHeight: 1.9 }}>
            <div>ink/50 on bg/950 &nbsp;&nbsp; <span style={{ color: B.ok }}>▲ 18.2 AAA</span></div>
            <div>ink/200 on bg/950 <span style={{ color: B.ok }}>▲ 11.6 AAA</span></div>
            <div>accent on bg/950 &nbsp; <span style={{ color: B.ok }}>▲ 6.9&nbsp; AA</span></div>
            <div>mute/400 on bg/950 <span style={{ color: B.warn }}>▼ 4.1&nbsp; AA-</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── B03 · Typography ────────────────────────────────────────
function B_Type() {
  return (
    <div style={{ width: 1120, height: 700, background: B.bg, color: B.ink,
      fontFamily: B.sans, padding: '56px 60px' }}>
      <BHeader n="03" title="Type / scale"
        sub="Space Grotesk for display &amp; UI. JetBrains Mono for labels, code and metrics." />

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 48, marginTop: 36 }}>
        <div>
          <BTypeRow mono="display.xl / 120" sample={
            <span style={{ fontSize: 100, fontWeight: 700, letterSpacing: -4, lineHeight: 0.95 }}>
              Sites <span style={{ color: B.accent }}>that</span> ship.
            </span>
          } />
          <BTypeRow mono="display.lg / 72" sample={
            <span style={{ fontSize: 60, fontWeight: 600, letterSpacing: -2, lineHeight: 1 }}>
              5+ years. 20+ brands.
            </span>
          } />
          <BTypeRow mono="h2 / 32 · 500" sample={
            <span style={{ fontSize: 28, fontWeight: 500, letterSpacing: -0.4 }}>
              Senior WordPress &amp; Webflow developer
            </span>
          } />
        </div>
        <div>
          <BTypeRow mono="body / 16 · 1.55" sample={
            <p style={{ fontSize: 15, color: B.ink2, margin: 0, lineHeight: 1.55 }}>
              Ships production WordPress and Webflow sites. Writes custom
              PHP, builds ACF architectures, tunes Core Web Vitals, and runs
              SEMrush audits on live multi-brand platforms.
            </p>
          } />
          <BTypeRow mono="mono.md / 12 · tracked" sample={
            <span style={{ fontFamily: B.mono, fontSize: 12, color: B.accent }}>
              [01]&nbsp; ./work/invitro-capital.wp
            </span>
          } />
          <BTypeRow mono="mono.sm / 10 · UPPER" sample={
            <span style={{ fontFamily: B.mono, fontSize: 10, letterSpacing: 1.5,
              color: B.mute, textTransform: 'uppercase' }}>
              STATUS · SHIPPED · 2025-Q1
            </span>
          } />
          <BTypeRow mono="kpi / 64 · 600" sample={
            <span style={{ fontSize: 56, fontWeight: 600, letterSpacing: -1.5 }}>
              99.9<span style={{ color: B.accent }}>%</span>
            </span>
          } />
        </div>
      </div>
    </div>
  );
}
function BTypeRow({ mono, sample }) {
  return (
    <div style={{ padding: '16px 0', borderTop: `1px solid ${B.line}`,
      display: 'grid', gridTemplateColumns: '140px 1fr', gap: 16, alignItems: 'center' }}>
      <div style={{ fontFamily: B.mono, fontSize: 10, color: B.mute,
        letterSpacing: 0.5 }}>{mono}</div>
      <div>{sample}</div>
    </div>
  );
}

// ─── B04 · Components ────────────────────────────────────────
function B_Components() {
  return (
    <div style={{ width: 1120, height: 700, background: B.bg, color: B.ink,
      fontFamily: B.sans, padding: '56px 60px' }}>
      <BHeader n="04" title="Components" sub="Hard edges, terminal detail, real data." />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20, marginTop: 36 }}>
        {/* buttons */}
        <div>
          <BSub>buttons</BSub>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <button style={{ ...bBtn, background: B.accent, color: '#fff' }}>
              <span>start_project</span>
              <span style={{ fontFamily: B.mono, opacity: 0.7 }}>→</span>
            </button>
            <button style={{ ...bBtn, background: 'transparent', color: B.ink,
              border: `1px solid ${B.line}` }}>
              <span>view_work</span>
              <span style={{ fontFamily: B.mono, color: B.mute }}>[12]</span>
            </button>
            <button style={{ ...bBtn, background: B.bg2, color: B.ink,
              border: `1px solid ${B.line}`, fontFamily: B.mono, fontSize: 12 }}>
              <span>$ npm run cv</span>
              <span style={{ color: B.accent }}>↓.pdf</span>
            </button>
          </div>

          <BSub style={{ marginTop: 26 }}>badges</BSub>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {[
              { l: 'WordPress', c: B.accent },
              { l: 'Webflow', c: '#4ADE80' },
              { l: 'ACF Pro', c: B.ink2 },
              { l: 'Relume', c: B.ink2 },
              { l: 'CWV', c: B.warn },
            ].map(t => (
              <span key={t.l} style={{ fontFamily: B.mono, fontSize: 11,
                color: t.c, border: `1px solid ${t.c}40`,
                padding: '4px 9px', borderRadius: 2 }}>
                {t.l}
              </span>
            ))}
          </div>
        </div>

        {/* case module */}
        <div>
          <BSub>case module</BSub>
          <div style={{ background: B.bg2, border: `1px solid ${B.line}`,
            borderRadius: 2, overflow: 'hidden' }}>
            <div style={{ padding: '12px 14px', borderBottom: `1px solid ${B.line}`,
              fontFamily: B.mono, fontSize: 11, color: B.mute,
              display: 'flex', justifyContent: 'space-between' }}>
              <span>./work/allcare.ai</span>
              <span style={{ color: B.ok }}>● live</span>
            </div>
            <div style={{ height: 140, background:
              `linear-gradient(135deg, ${B.accent}, ${B.accentGlow})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, fontSize: 38, letterSpacing: -1 }}>
              AllCare.ai
            </div>
            <div style={{ padding: 16 }}>
              <div style={{ fontFamily: B.mono, fontSize: 11, color: B.mute,
                display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, lineHeight: 1.7 }}>
                <div>stack<span style={{ color: B.ink }}>&nbsp; wp · acf</span></div>
                <div>lcp  <span style={{ color: B.ok }}>&nbsp; 1.8s</span></div>
                <div>role <span style={{ color: B.ink }}>&nbsp; lead dev</span></div>
                <div>cls  <span style={{ color: B.ok }}>&nbsp; 0.02</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* stat / terminal */}
        <div>
          <BSub>kpi block</BSub>
          <div style={{ background: B.bg2, border: `1px solid ${B.line}`,
            borderRadius: 2, padding: '18px 20px' }}>
            <div style={{ fontFamily: B.mono, fontSize: 10, color: B.mute,
              letterSpacing: 1, textTransform: 'uppercase' }}>
              content_update_time Δ
            </div>
            <div style={{ fontSize: 64, fontWeight: 600, letterSpacing: -1.8,
              lineHeight: 1, marginTop: 6 }}>
              <span style={{ color: B.accent }}>−40</span>%
            </div>
            <div style={{ fontSize: 12, color: B.ink2, marginTop: 8, lineHeight: 1.4 }}>
              Reusable Webflow &amp; ACF libraries across 4 brands.
            </div>
          </div>

          <BSub style={{ marginTop: 22 }}>terminal</BSub>
          <div style={{ background: '#07070C', border: `1px solid ${B.line}`,
            borderRadius: 2, fontFamily: B.mono, fontSize: 11,
            padding: '12px 14px', lineHeight: 1.7 }}>
            <div style={{ color: B.mute }}>ak@studio ~ %</div>
            <div><span style={{ color: B.accent }}>$</span> <span style={{ color: B.ink }}>lighthouse audit</span></div>
            <div style={{ color: B.ok }}>✓ perf 98 / a11y 100</div>
            <div style={{ color: B.ok }}>✓ seo 100 / bp 100</div>
            <div style={{ color: B.mute }}>▍</div>
          </div>
        </div>
      </div>
    </div>
  );
}
const bBtn = {
  padding: '12px 16px', fontSize: 13, fontWeight: 500,
  fontFamily: B.sans, border: 0, borderRadius: 2,
  cursor: 'pointer', display: 'flex',
  justifyContent: 'space-between', alignItems: 'center',
};
function BSub({ children, style }) {
  return <div style={{ fontFamily: B.mono, fontSize: 10, color: B.mute,
    letterSpacing: 1, textTransform: 'uppercase', marginBottom: 12, ...style }}>{children}</div>;
}
function BHeader({ n, title, sub }) {
  return (
    <div>
      <div style={{ fontFamily: B.mono, fontSize: 11, color: B.accent }}>
        [{n}]  {title.toLowerCase()}
      </div>
      <div style={{ fontSize: 52, fontWeight: 600, letterSpacing: -1.2,
        marginTop: 14, lineHeight: 1 }}>{title}</div>
      {sub && <div style={{ fontSize: 14, color: B.ink2, marginTop: 12, maxWidth: 560 }}>{sub}</div>}
    </div>
  );
}

// ─── B05 · Home page ─────────────────────────────────────────
function B_Home({ onNav = () => {} } = {}) {
  return (
    <div style={{ width: '100%', minHeight: 1800, background: B.bg,
      color: B.ink, fontFamily: B.sans, position: 'relative', overflow: 'hidden' }}>
      {/* grid bg */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `linear-gradient(90deg, ${B.line} 1px, transparent 1px)`,
        backgroundSize: '160px 100%', opacity: 0.5, zIndex: 0 }} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        {typeof B_Nav !== 'undefined' && <B_Nav active="home" onNav={onNav} /> }

        {/* hero */}
        <div style={{ padding: '56px 40px 40px', position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between',
            marginBottom: 28 }}>
            <div style={{ fontFamily: B.mono, fontSize: 12, color: B.accent }}>
              $ whoami<span style={{ color: B.mute }}> — senior wp &amp; webflow developer · cairo, eg</span>
            </div>
            <div style={{ fontFamily: B.mono, fontSize: 12, color: B.mute }}>
              v1.0.26 · last build 2026-04-20
            </div>
          </div>

          <div style={{ fontSize: 164, fontWeight: 700, lineHeight: 0.9,
            letterSpacing: -6 }}>
            I build<br/>
            websites <span style={{ color: B.accent }}>that</span><br/>
            don't <span style={{
              borderBottom: `8px solid ${B.accent}`, paddingBottom: 4 }}>break.</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between',
            marginTop: 48, alignItems: 'flex-end' }}>
            <div style={{ maxWidth: 480, color: B.ink2, fontSize: 16, lineHeight: 1.55 }}>
              Senior developer specialising in WordPress and Webflow. Five
              years of shipping multi-brand platforms tuned for Core Web
              Vitals, SEO and 99.9% uptime. Currently in-house at
              <span style={{ color: B.ink }}> InVitro Capital.</span>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button style={{ ...bBtn, background: B.accent, color: '#fff', padding: '14px 20px' }}>
                start_project&nbsp;&nbsp;→
              </button>
              <button style={{ ...bBtn, background: 'transparent',
                color: B.ink, border: `1px solid ${B.line}`, padding: '14px 20px' }}>
                view_work [12]
              </button>
            </div>
          </div>
        </div>

        {/* ticker */}
        <div style={{ borderTop: `1px solid ${B.line}`,
          borderBottom: `1px solid ${B.line}`, padding: '14px 40px',
          display: 'flex', gap: 40, fontFamily: B.mono, fontSize: 12,
          color: B.mute, whiteSpace: 'nowrap', overflow: 'hidden' }}>
          {['● WORDPRESS','● WEBFLOW','● ACF PRO','● ELEMENTOR PRO','● JETENGINE',
            '● WOOCOMMERCE','● RELUME','● FINSWEET','● PHP / MYSQL','● SEMRUSH',
            '● CORE WEB VITALS','● llms.txt','● CURSOR AI'].map((s, i) => (
            <span key={i} style={{ color: i % 3 === 0 ? B.accent : B.mute }}>{s}</span>
          ))}
        </div>

        {/* stack grid */}
        <div style={{ padding: '48px 40px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between',
            marginBottom: 28 }}>
            <div>
              <div style={{ fontFamily: B.mono, fontSize: 11, color: B.accent }}>[02] / stack</div>
              <div style={{ fontSize: 44, fontWeight: 600, letterSpacing: -1,
                marginTop: 8 }}>One developer. Full stack.</div>
            </div>
            <div style={{ fontFamily: B.mono, fontSize: 11, color: B.mute,
              alignSelf: 'flex-end' }}>
              4 capabilities — depth across each
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 12 }}>
            {[
              { n: 'wordpress', v: 'Custom themes, ACF Pro, Elementor, JetEngine, WooCommerce, PHP / MySQL.', k: '8 yrs' },
              { n: 'webflow', v: 'CMS collections, Relume, Finsweet, component libraries, Ecommerce.', k: '5 yrs' },
              { n: 'performance', v: 'CWV tuning, caching, asset pipelines, regression testing.', k: '99.9%' },
              { n: 'findability', v: 'SEMrush audits, structured data, llms.txt for AI indexing.', k: 'SEMrush' },
            ].map((s, i) => (
              <div key={s.n} style={{ background: B.bg2, border: `1px solid ${B.line}`,
                padding: 20, borderRadius: 2, position: 'relative' }}>
                <div style={{ fontFamily: B.mono, fontSize: 10, color: B.mute,
                  letterSpacing: 1, textTransform: 'uppercase' }}>
                  0{i+1}.{s.n}
                </div>
                <div style={{ fontSize: 32, fontWeight: 600, marginTop: 16,
                  letterSpacing: -0.8, color: B.accent }}>{s.k}</div>
                <div style={{ fontSize: 13, color: B.ink2, marginTop: 12, lineHeight: 1.5 }}>
                  {s.v}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* work table */}
        <div style={{ padding: '32px 40px 48px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between',
            marginBottom: 20 }}>
            <div>
              <div style={{ fontFamily: B.mono, fontSize: 11, color: B.accent }}>[03] / selected_work</div>
              <div style={{ fontSize: 44, fontWeight: 600, letterSpacing: -1,
                marginTop: 8 }}>Shipped. Live. Fast.</div>
            </div>
          </div>

          <div style={{ border: `1px solid ${B.line}`, borderRadius: 2,
            fontFamily: B.mono, fontSize: 13 }}>
            <div style={{ display: 'grid',
              gridTemplateColumns: '60px 2fr 1.4fr 1fr 100px 100px',
              padding: '12px 16px', borderBottom: `1px solid ${B.line}`,
              fontSize: 10, color: B.mute, letterSpacing: 1, textTransform: 'uppercase' }}>
              <span>#</span><span>project</span><span>stack</span>
              <span>role</span><span>lcp</span><span>year</span>
            </div>
            {[
              { n: '01', p: 'InVitroCapital.com', s: 'wordpress · acf · semrush', r: 'lead dev', l: '1.4s', y: '2025', live: true },
              { n: '02', p: 'AllCare.ai', s: 'wordpress · woocommerce', r: 'lead dev', l: '1.8s', y: '2025', live: true },
              { n: '03', p: 'Meezy.eu', s: 'webflow · finsweet', r: 'sr webflow', l: '1.2s', y: '2024', live: true },
              { n: '04', p: 'Kaii Lab', s: 'webflow · relume', r: 'dev', l: '1.6s', y: '2023' },
              { n: '05', p: 'Beltone Holding', s: 'wordpress · elementor', r: 'full-stack', l: '2.1s', y: '2024' },
              { n: '06', p: 'AwkwardAds', s: 'webflow', r: 'dev', l: '1.1s', y: '2022' },
            ].map((w, i) => (
              <div key={w.n} style={{ display: 'grid',
                gridTemplateColumns: '60px 2fr 1.4fr 1fr 100px 100px',
                padding: '16px 16px', borderBottom: i < 5 ? `1px solid ${B.line}` : 'none',
                color: B.ink2, alignItems: 'center' }}>
                <span style={{ color: B.mute }}>{w.n}</span>
                <span style={{ color: B.ink, fontWeight: 500,
                  display: 'flex', alignItems: 'center', gap: 8 }}>
                  {w.p}
                  {w.live && <span style={{ width: 6, height: 6, borderRadius: 6, background: B.ok }} />}
                </span>
                <span>{w.s}</span>
                <span>{w.r}</span>
                <span style={{ color: B.ok }}>{w.l}</span>
                <span>{w.y}</span>
              </div>
            ))}
          </div>
        </div>

        {/* metrics band */}
        <div style={{ borderTop: `1px solid ${B.line}`,
          borderBottom: `1px solid ${B.line}`,
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
          {[
            { n: '5+', l: 'years shipping sites', k: 'exp' },
            { n: '−40%', l: 'content update time', k: 'ops' },
            { n: '99.9%', l: 'uptime / 4 brands', k: 'rel' },
            { n: '−60%', l: 'post-launch bugs', k: 'qa' },
          ].map((m, i) => (
            <div key={m.n} style={{ padding: '36px 32px',
              borderRight: i < 3 ? `1px solid ${B.line}` : 'none' }}>
              <div style={{ fontFamily: B.mono, fontSize: 10, color: B.mute,
                letterSpacing: 1, textTransform: 'uppercase' }}>
                Δ.{m.k}
              </div>
              <div style={{ fontSize: 72, fontWeight: 600, letterSpacing: -2,
                color: B.ink, marginTop: 10, lineHeight: 1 }}>
                {m.n.startsWith('−') ?
                  <><span style={{ color: B.accent }}>−</span>{m.n.slice(1)}</>
                  : <>{m.n.replace(/[%+]/g,'')}<span style={{ color: B.accent }}>{m.n.match(/[%+]/)?.[0]}</span></>}
              </div>
              <div style={{ fontSize: 12, color: B.ink2, marginTop: 10 }}>{m.l}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ padding: '72px 40px' }}>
          <div style={{ fontFamily: B.mono, fontSize: 12, color: B.accent,
            marginBottom: 16 }}>
            $ echo $contact
          </div>
          <div style={{ fontSize: 100, fontWeight: 700, letterSpacing: -3,
            lineHeight: 0.95 }}>
            abanoubedd<br/>
            <span style={{ color: B.mute }}>@gmail.com</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between',
            alignItems: 'flex-end', marginTop: 36 }}>
            <div style={{ fontSize: 14, color: B.ink2, maxWidth: 380 }}>
              Open to full-time, contract and multi-brand in-house work.
              Usually replies within a day.
            </div>
            <button onClick={() => onNav('contact')} style={{ padding: '14px 22px',
              background: B.accent, color: '#fff', border: 0, fontSize: 13,
              fontFamily: B.mono, cursor: 'pointer', borderRadius: 2 }}>
              $ start_project →
            </button>
          </div>
        </div>
        {typeof B_Footer !== 'undefined' && <B_Footer onNav={onNav} />}
      </div>
    </div>
  );
}

Object.assign(window, { B_Cover, B_Colors, B_Type, B_Components, B_Home });
