// Direction B — Technical pages

function B_Shell({ active, onNav, children }) {
  return (
    <div style={{ background: TOK_B.bg, color: TOK_B.ink,
      fontFamily: TOK_B.sans, minHeight: 1800, position: 'relative' }}>
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `linear-gradient(90deg, ${TOK_B.line} 1px, transparent 1px)`,
        backgroundSize: '160px 100%', opacity: 0.4, zIndex: 0 }} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <B_Nav active={active} onNav={onNav} />
        {children}
        <B_Footer onNav={onNav} />
      </div>
    </div>
  );
}

function B_Head({ n, label, title, sub, prompt }) {
  const T = TOK_B;
  return (
    <div style={{ padding: '56px 40px 40px', borderBottom: `1px solid ${T.line}` }}>
      <div style={{ fontFamily: T.mono, fontSize: 12, color: T.accent, marginBottom: 20 }}>
        {prompt || `$ cd ./${label.toLowerCase()}`}
      </div>
      <div style={{ fontFamily: T.mono, fontSize: 11, color: T.mute, marginBottom: 14 }}>
        [{n}] / {label.toLowerCase()}
      </div>
      <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 0.95,
        letterSpacing: -3.2 }}>{title}</div>
      {sub && <div style={{ fontSize: 16, color: T.ink2, marginTop: 28, maxWidth: 580, lineHeight: 1.55 }}>{sub}</div>}
    </div>
  );
}

// ── ABOUT ────────────────────────────────────────────────────
function B_About({ onNav }) {
  const T = TOK_B;
  return (
    <B_Shell active="about" onNav={onNav}>
      <B_Head n="01" label="about" prompt="$ whoami"
        title={<>One <span style={{ color: T.accent }}>dev.</span><br/>Full stack.</>}
        sub="Senior WordPress & Webflow developer, five years in production." />
      <div style={{ padding: '56px 40px', display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 48 }}>
        <div style={{ fontSize: 16, color: T.ink2, lineHeight: 1.65 }}>
          <p style={{ marginTop: 0 }}>
            I'm <span style={{ color: T.ink, fontWeight: 500 }}>Abanoub Khalil</span> —
            a senior dev based in Cairo, currently in-house at <span style={{ color: T.accent }}>InVitro Capital</span> running
            four portfolio websites concurrently.
          </p>
          <p>
            My day is split between custom PHP, ACF architecture, Webflow
            CMS builds, SEMrush audits, Core Web Vitals tuning, and making
            sites machine-legible via <span style={{ color: T.accent }}>llms.txt</span>.
          </p>
          <p>
            I care about: builds that pass QA first time, sites that stay
            fast a year in, and component libraries marketing can use without
            breaking.
          </p>
          <div style={{ marginTop: 36, background: T.bg2,
            border: `1px solid ${T.line}`, padding: '20px 24px',
            fontFamily: T.mono, fontSize: 12, lineHeight: 1.9 }}>
            <div style={{ color: T.mute }}>// stats.json</div>
            <div><span style={{ color: T.mute }}>"years_shipping":</span> <span style={{ color: T.accent }}>5+</span>,</div>
            <div><span style={{ color: T.mute }}>"brands_in_flight":</span> <span style={{ color: T.accent }}>4</span>,</div>
            <div><span style={{ color: T.mute }}>"uptime":</span> <span style={{ color: T.ok }}>"99.9%"</span>,</div>
            <div><span style={{ color: T.mute }}>"avg_lcp":</span> <span style={{ color: T.ok }}>"1.5s"</span>,</div>
            <div><span style={{ color: T.mute }}>"qa_first_pass":</span> <span style={{ color: T.ok }}>true</span></div>
          </div>
        </div>
        <div>
          <div style={{ fontFamily: T.mono, fontSize: 10, letterSpacing: 1,
            color: T.mute, textTransform: 'uppercase', marginBottom: 14 }}>// git log --oneline</div>
          <div style={{ background: T.bg2, border: `1px solid ${T.line}`,
            fontFamily: T.mono, fontSize: 12 }}>
            {[
              { h: '8f2a1', m: 'invitro capital — senior wp & webflow', d: '2024 → now' },
              { h: 'c91bd', m: 'meezy — senior webflow', d: '2024 → 2025' },
              { h: '4ed77', m: 'marketex — senior wp', d: '2024' },
              { h: '1aab3', m: 'indigo media — full-stack wp', d: '2023 → 2024' },
              { h: 'f02c9', m: 'orthoplex — senior wp', d: '2023' },
              { h: '7bc41', m: 'kaii lab — wp & webflow', d: '2021 → 2023' },
              { h: '3d8fa', m: 'zatmasr — wp', d: '2020 → 2021' },
              { h: '9ce12', m: 'marvelous — wp & frontend', d: '2019 → 2020' },
              { h: '0b7ee', m: 'hosterz — junior wp', d: '2018 → 2019' },
            ].map((c, i) => (
              <div key={c.h} style={{ display: 'grid',
                gridTemplateColumns: '64px 1fr 100px',
                padding: '12px 16px',
                borderTop: i === 0 ? 'none' : `1px solid ${T.line}` }}>
                <span style={{ color: T.accent }}>{c.h}</span>
                <span style={{ color: T.ink }}>{c.m}</span>
                <span style={{ color: T.mute, textAlign: 'right' }}>{c.d}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </B_Shell>
  );
}

// ── SERVICES ─────────────────────────────────────────────────
function B_Services({ onNav }) {
  const T = TOK_B;
  return (
    <B_Shell active="services" onNav={onNav}>
      <B_Head n="02" label="services" prompt="$ ls ./services"
        title={<>Services<span style={{ color: T.accent }}>.</span></>}
        sub="Five services, priced from, scoped clearly, delivered on time." />
      <div style={{ padding: '40px 40px 72px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {SERVICES_DATA.map((s) => (
            <div key={s.n} style={{ background: T.bg2, border: `1px solid ${T.line}`,
              padding: 28, position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between',
                fontFamily: T.mono, fontSize: 11, color: T.mute, letterSpacing: 1,
                textTransform: 'uppercase' }}>
                <span>/ {s.n}</span>
                <span style={{ color: T.accent }}>{s.price}</span>
              </div>
              <div style={{ fontSize: 36, fontWeight: 600, letterSpacing: -0.8,
                marginTop: 16, lineHeight: 1.05 }}>{s.t}</div>
              <div style={{ fontSize: 14, color: T.ink2, marginTop: 14, lineHeight: 1.5 }}>{s.d}</div>
              <div style={{ fontFamily: T.mono, fontSize: 10, color: T.mute,
                letterSpacing: 1, textTransform: 'uppercase', margin: '22px 0 10px' }}>// includes</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 16px',
                fontFamily: T.mono, fontSize: 12, color: T.ink2 }}>
                {s.items.map(x => (
                  <div key={x}><span style={{ color: T.accent }}>+ </span>{x}</div>
                ))}
              </div>
              <div style={{ marginTop: 22, paddingTop: 16,
                borderTop: `1px solid ${T.line}`,
                display: 'flex', justifyContent: 'space-between',
                fontFamily: T.mono, fontSize: 11, color: T.mute }}>
                <span>duration: <span style={{ color: T.ink }}>{s.dur}</span></span>
                <span style={{ color: T.accent, cursor: 'pointer' }} onClick={() => onNav('contact')}>./brief →</span>
              </div>
            </div>
          ))}
          <div style={{ background: T.accent, color: '#fff', padding: 28,
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontFamily: T.mono, fontSize: 11, opacity: 0.85 }}>
                // need something custom?
              </div>
              <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: -0.8,
                marginTop: 16, lineHeight: 1 }}>Build me a<br/>stack.</div>
            </div>
            <button onClick={() => onNav('contact')} style={{ padding: '12px 18px',
              background: '#fff', color: T.accent, border: 0, fontWeight: 500,
              fontSize: 13, cursor: 'pointer', alignSelf: 'flex-start',
              fontFamily: T.mono }}>$ start_brief →</button>
          </div>
        </div>
      </div>
    </B_Shell>
  );
}

// ── WORK ─────────────────────────────────────────────────────
function B_Work({ onNav }) {
  const T = TOK_B;
  const [filter, setFilter] = React.useState('all');
  const filtered = filter === 'all' ? WORK_DATA :
    WORK_DATA.filter(w => w.s.includes(filter));
  return (
    <B_Shell active="work" onNav={onNav}>
      <B_Head n="03" label="work" prompt="$ ls -la ./work"
        title={<>Shipped<span style={{ color: T.accent }}>.</span> Live<span style={{ color: T.accent }}>.</span> Fast<span style={{ color: T.accent }}>.</span></>}
        sub="12 selected builds. Real metrics. Sorted by recency." />
      <div style={{ padding: '24px 40px', borderBottom: `1px solid ${T.line}`,
        display: 'flex', gap: 14, alignItems: 'center', fontFamily: T.mono, fontSize: 12 }}>
        <span style={{ color: T.mute }}>filter:</span>
        {['all','wordpress','webflow'].map(f => (
          <span key={f} onClick={() => setFilter(f)} style={{
            cursor: 'pointer', padding: '4px 10px',
            border: `1px solid ${filter === f ? T.accent : T.line}`,
            color: filter === f ? T.accent : T.ink2, borderRadius: 2 }}>
            --{f}
          </span>
        ))}
        <span style={{ marginLeft: 'auto', color: T.mute }}>
          [{filtered.length}/{WORK_DATA.length}] results
        </span>
      </div>

      <div style={{ padding: '32px 40px 72px' }}>
        <div style={{ border: `1px solid ${T.line}`, fontFamily: T.mono, fontSize: 13 }}>
          <div style={{ display: 'grid',
            gridTemplateColumns: '56px 2fr 1.5fr 1fr 80px 80px 80px',
            padding: '12px 16px', borderBottom: `1px solid ${T.line}`,
            fontSize: 10, color: T.mute, letterSpacing: 1, textTransform: 'uppercase' }}>
            <span>#</span><span>project</span><span>stack</span>
            <span>role</span><span>lcp</span><span>yr</span><span></span>
          </div>
          {filtered.map((w, i) => (
            <div key={w.n} style={{ display: 'grid',
              gridTemplateColumns: '56px 2fr 1.5fr 1fr 80px 80px 80px',
              padding: '16px 16px',
              borderBottom: i < filtered.length - 1 ? `1px solid ${T.line}` : 'none',
              color: T.ink2, alignItems: 'center' }}>
              <span style={{ color: T.mute }}>{w.n}</span>
              <span style={{ color: T.ink, fontWeight: 500,
                display: 'flex', alignItems: 'center', gap: 8 }}>
                {w.p}
                <span style={{ width: 6, height: 6, borderRadius: 6, background: T.ok }} />
              </span>
              <span>{w.s}</span>
              <span>{w.r}</span>
              <span style={{ color: T.ok }}>{w.l}</span>
              <span>{w.y}</span>
              <span style={{ color: T.accent, textAlign: 'right', cursor: 'pointer' }}>visit ↗</span>
            </div>
          ))}
        </div>

        {/* visual grid */}
        <div style={{ marginTop: 32, display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          {filtered.slice(0, 6).map((w) => (
            <div key={w.n} style={{ background: T.bg2,
              border: `1px solid ${T.line}`, overflow: 'hidden' }}>
              <div style={{ height: 160,
                background: `linear-gradient(135deg, ${T.accent}, ${T.accentGlow})`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 700, fontSize: 26, letterSpacing: -0.8,
                color: '#fff', padding: 12, textAlign: 'center' }}>
                {w.p}
              </div>
              <div style={{ padding: 14, fontFamily: T.mono, fontSize: 11,
                color: T.mute, display: 'flex', justifyContent: 'space-between' }}>
                <span>./{w.p.toLowerCase().replace(/[^a-z0-9]/g,'-')}</span>
                <span style={{ color: T.ok }}>{w.l}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </B_Shell>
  );
}

// ── BLOG ─────────────────────────────────────────────────────
function B_Blog({ onNav }) {
  const T = TOK_B;
  return (
    <B_Shell active="blog" onNav={onNav}>
      <B_Head n="04" label="blog" prompt="$ cat ./notes/*.md"
        title={<>Field<br/>notes<span style={{ color: T.accent }}>.</span></>}
        sub="Writing on the craft — WordPress patterns, Webflow workflows, Core Web Vitals, and AI." />
      <div style={{ padding: '40px 40px 72px' }}>
        <div onClick={() => onNav('post')} style={{ cursor: 'pointer',
          background: T.bg2, border: `1px solid ${T.accent}`,
          padding: 28, marginBottom: 16, display: 'grid',
          gridTemplateColumns: '1fr 1.2fr', gap: 28 }}>
          <div>
            <div style={{ fontFamily: T.mono, fontSize: 11, color: T.accent,
              letterSpacing: 1, textTransform: 'uppercase' }}>
              // pinned · {BLOG_DATA[0].cat}
            </div>
            <div style={{ fontSize: 52, fontWeight: 700, letterSpacing: -1.5,
              marginTop: 16, lineHeight: 1 }}>{BLOG_DATA[0].t}</div>
            <div style={{ fontFamily: T.mono, fontSize: 12, color: T.mute, marginTop: 18 }}>
              {BLOG_DATA[0].date} · {BLOG_DATA[0].read}
            </div>
          </div>
          <div style={{ background: `linear-gradient(135deg, ${T.accent}, ${T.accentGlow})`,
            borderRadius: 2, minHeight: 200,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: T.mono, fontSize: 13, color: '#fff', padding: 20 }}>
            &gt; llms.txt · The web standard for language models.
          </div>
        </div>

        <div style={{ border: `1px solid ${T.line}`, fontFamily: T.mono, fontSize: 13 }}>
          {BLOG_DATA.slice(1).map((b, i) => (
            <div key={b.n} onClick={() => onNav('post')} style={{ cursor: 'pointer',
              display: 'grid',
              gridTemplateColumns: '56px 2fr 1fr 100px 80px',
              padding: '18px 20px',
              borderBottom: i < BLOG_DATA.length - 2 ? `1px solid ${T.line}` : 'none',
              alignItems: 'center' }}>
              <span style={{ color: T.mute }}>{b.n}</span>
              <span style={{ fontFamily: T.sans, fontSize: 18, fontWeight: 500, color: T.ink }}>{b.t}</span>
              <span style={{ color: T.accent }}>[{b.cat}]</span>
              <span style={{ color: T.mute }}>{b.date}</span>
              <span style={{ color: T.mute, textAlign: 'right' }}>{b.read}</span>
            </div>
          ))}
        </div>
      </div>
    </B_Shell>
  );
}

// ── POST ─────────────────────────────────────────────────────
function B_Post({ onNav }) {
  const T = TOK_B;
  return (
    <B_Shell active="blog" onNav={onNav}>
      <div style={{ padding: '56px 40px 40px', borderBottom: `1px solid ${T.line}`,
        maxWidth: 1000, margin: '0 auto' }}>
        <div onClick={() => onNav('blog')} style={{ fontFamily: T.mono, fontSize: 12,
          color: T.accent, marginBottom: 18, cursor: 'pointer' }}>
          ← $ cd ..
        </div>
        <div style={{ fontFamily: T.mono, fontSize: 11, color: T.mute,
          marginBottom: 14, letterSpacing: 1, textTransform: 'uppercase' }}>
          [ai] · 6 min read · 2026-04-14
        </div>
        <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3,
          lineHeight: 0.95 }}>
          Why I write <span style={{ color: T.accent }}>llms.txt</span> for every site I ship.
        </div>
        <div style={{ fontSize: 17, color: T.ink2, marginTop: 24, maxWidth: 640, lineHeight: 1.55 }}>
          The emerging standard that makes your content first-class to
          ChatGPT, Claude and Perplexity. What it is, why it matters, and
          the exact pattern I use on every WordPress and Webflow build.
        </div>
      </div>
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '48px 32px 80px',
        fontSize: 16, lineHeight: 1.75, color: T.ink2 }}>
        <p style={{ marginTop: 0 }}>
          The short version: <code style={{ fontFamily: T.mono, background: T.bg2,
          color: T.accent, padding: '2px 6px', fontSize: 14, borderRadius: 2 }}>llms.txt</code> is
          a plain-text file at the root of your site. It tells language models what
          your site is about and where to find canonical content.
        </p>
        <div style={{ borderLeft: `2px solid ${T.accent}`, paddingLeft: 20,
          margin: '32px 0', color: T.ink, fontSize: 22, lineHeight: 1.5 }}>
          "robots.txt for the LLM era — a short, opinionated table of
          contents for the models that are now reading the web for us."
        </div>
        <h2 style={{ fontSize: 32, color: T.ink, marginTop: 48, letterSpacing: -0.8 }}>
          <span style={{ color: T.accent }}>##</span> The file itself
        </h2>
        <p>Keep it short. Title, description, link list, grouped by importance.</p>
        <pre style={{ fontFamily: T.mono, fontSize: 13, background: T.bg2,
          color: T.ink, padding: 20, overflowX: 'auto', lineHeight: 1.7,
          border: `1px solid ${T.line}`, borderRadius: 2 }}>
{`# AllCare.ai
> Multi-brand healthcare platform by InVitro Capital.

## Core
- [Services](/services.md): Clinical offerings
- [About](/about.md): Company & leadership
- [Contact](/contact.md): Reach the team

## Optional
- [Press](/press.md): Recent coverage`}
        </pre>
        <h2 style={{ fontSize: 32, color: T.ink, marginTop: 48, letterSpacing: -0.8 }}>
          <span style={{ color: T.accent }}>##</span> Why it works
        </h2>
        <p>
          Paired with clean schema and a reasonable sitemap, llms.txt makes
          your content machine-legible in a way that wasn't possible two
          years ago. Ask Claude about AllCare.ai and it summarises the right
          services, in the right order, every time.
        </p>
      </div>
      <div style={{ borderTop: `1px solid ${T.line}`, background: T.bg2,
        padding: '32px 40px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20,
        fontFamily: T.mono, fontSize: 13 }}>
        {[BLOG_DATA[1], BLOG_DATA[2]].map(b => (
          <div key={b.n} onClick={() => onNav('post')} style={{ cursor: 'pointer',
            border: `1px solid ${T.line}`, padding: 20, borderRadius: 2 }}>
            <div style={{ color: T.accent }}>./next [{b.cat}]</div>
            <div style={{ fontFamily: T.sans, fontSize: 22, fontWeight: 500,
              color: T.ink, marginTop: 10, lineHeight: 1.2 }}>{b.t}</div>
          </div>
        ))}
      </div>
    </B_Shell>
  );
}

// ── CONTACT ──────────────────────────────────────────────────
function B_Contact({ onNav }) {
  const T = TOK_B;
  const [svc, setSvc] = React.useState('wp');
  return (
    <B_Shell active="contact" onNav={onNav}>
      <B_Head n="05" label="contact" prompt="$ echo $contact > brief.md"
        title={<>Start a<br/>project<span style={{ color: T.accent }}>.</span></>}
        sub="Fill the brief or email direct. Typical response within 24h." />
      <div style={{ padding: '48px 40px 72px', display: 'grid',
        gridTemplateColumns: '1.2fr 1fr', gap: 40 }}>
        <div style={{ background: T.bg2, border: `1px solid ${T.line}`, padding: 28 }}>
          <div style={{ fontFamily: T.mono, fontSize: 11, color: T.mute,
            letterSpacing: 1, textTransform: 'uppercase', marginBottom: 20 }}>
            // brief.form
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <B_Field label="name" placeholder="your name" />
            <B_Field label="email" placeholder="you@domain.com" />
            <div>
              <B_Label>service</B_Label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {[['wp','WordPress'],['webflow','Webflow'],['perf','Performance'],['seo','SEO / AI'],['ret','Retainer']].map(([k, v]) => (
                  <span key={k} onClick={() => setSvc(k)} style={{
                    padding: '8px 14px', fontSize: 12, fontFamily: T.mono,
                    border: `1px solid ${svc === k ? T.accent : T.line}`,
                    background: svc === k ? T.accent : 'transparent',
                    color: svc === k ? '#fff' : T.ink2, cursor: 'pointer',
                    borderRadius: 2 }}>--{k}</span>
                ))}
              </div>
            </div>
            <B_Field label="budget_usd" placeholder="e.g. 3000 — 8000" />
            <div>
              <B_Label>brief</B_Label>
              <textarea placeholder="what are you building, and by when?"
                style={{ width: '100%', minHeight: 140, padding: 14,
                  border: `1px solid ${T.line}`, background: T.bg,
                  fontFamily: T.mono, fontSize: 13, color: T.ink, outline: 'none',
                  resize: 'vertical', boxSizing: 'border-box', borderRadius: 2 }} />
            </div>
            <button style={{ alignSelf: 'flex-start', padding: '14px 22px',
              background: T.accent, color: '#fff', border: 0, fontSize: 13,
              fontWeight: 500, cursor: 'pointer', fontFamily: T.mono, borderRadius: 2 }}>
              $ submit_brief →
            </button>
          </div>
        </div>
        <div>
          <div style={{ background: T.bg2, border: `1px solid ${T.line}`,
            padding: 28, fontFamily: T.mono, fontSize: 13, lineHeight: 1.9 }}>
            <div style={{ color: T.mute }}>// direct.channels</div>
            <div style={{ color: T.ink, fontSize: 18, margin: '10px 0 18px' }}>
              abanoubedd<span style={{ color: T.accent }}>@</span>gmail.com
            </div>
            <div style={{ color: T.ink2 }}>./phone &nbsp; +20 103 000 1799</div>
            <div style={{ color: T.ink2 }}>./tz &nbsp;&nbsp;&nbsp; UTC+2 (cairo)</div>
            <div style={{ color: T.ink2 }}>./reply &nbsp;<span style={{ color: T.ok }}>&lt; 24h</span></div>
            <div style={{ color: T.ink2 }}>./status <span style={{ color: T.ok }}>● available q3</span></div>
          </div>
          <div style={{ marginTop: 20, background: T.accent, color: '#fff',
            padding: 28 }}>
            <div style={{ fontFamily: T.mono, fontSize: 11, opacity: 0.85 }}>// capacity.q3_2026</div>
            <div style={{ fontSize: 52, fontWeight: 700, letterSpacing: -1.5,
              lineHeight: 1, marginTop: 12 }}>2 slots<br/>left.</div>
            <div style={{ fontFamily: T.mono, fontSize: 12, opacity: 0.85, marginTop: 16 }}>
              starting july 2026
            </div>
          </div>
        </div>
      </div>
    </B_Shell>
  );
}
function B_Label({ children }) {
  const T = TOK_B;
  return <div style={{ fontFamily: T.mono, fontSize: 10, color: T.mute,
    letterSpacing: 1, textTransform: 'uppercase', marginBottom: 10 }}>{children}</div>;
}
function B_Field({ label, placeholder }) {
  const T = TOK_B;
  return (
    <div>
      <B_Label>{label}</B_Label>
      <input placeholder={placeholder}
        style={{ width: '100%', padding: '12px 14px',
          border: `1px solid ${T.line}`, background: T.bg,
          fontFamily: T.mono, fontSize: 13, color: T.ink, outline: 'none',
          boxSizing: 'border-box', borderRadius: 2 }} />
    </div>
  );
}

// ── AI RESOURCES ─────────────────────────────────────────────
function B_AI({ onNav }) {
  const T = TOK_B;
  return (
    <B_Shell active="ai" onNav={onNav}>
      <B_Head n="06" label="ai_resources" prompt="$ cat ./ai/README.md"
        title={<>AI<br/>resources<span style={{ color: T.accent }}>.</span></>}
        sub="Templates, prompts and patterns for making sites legible to LLMs." />
      <div style={{ padding: '40px 40px 72px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          {[
            { t: 'llms.txt template', d: 'The exact file I drop on every site.', tag: 'template', k: 'txt' },
            { t: 'Cursor AI for WP', d: 'One year shipping WordPress with Cursor.', tag: 'workflow', k: 'md' },
            { t: 'Schema for AI search', d: 'JSON-LD patterns that resurface in LLM answers.', tag: 'pattern', k: 'json' },
            { t: 'AI content audit', d: 'Ask Claude about your site. Fix hallucinations.', tag: 'checklist', k: 'md' },
            { t: 'Prompt library · QA', d: 'Prompts for pre-launch QA and SEO audits.', tag: 'prompts', k: 'md' },
            { t: 'GPT Actions + Webflow', d: 'Webflow CMS → custom GPT actions.', tag: 'integration', k: 'yml' },
          ].map(r => (
            <div key={r.t} style={{ background: T.bg2,
              border: `1px solid ${T.line}`, padding: 22, borderRadius: 2 }}>
              <div style={{ fontFamily: T.mono, fontSize: 10, color: T.accent,
                letterSpacing: 1, textTransform: 'uppercase',
                display: 'flex', justifyContent: 'space-between' }}>
                <span>// {r.tag}</span>
                <span style={{ color: T.mute }}>.{r.k}</span>
              </div>
              <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: -0.5,
                marginTop: 16, lineHeight: 1.15 }}>{r.t}</div>
              <div style={{ fontSize: 13, color: T.ink2, marginTop: 14, lineHeight: 1.5 }}>{r.d}</div>
              <div style={{ marginTop: 20, fontFamily: T.mono, fontSize: 12,
                color: T.accent }}>$ open_resource →</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 36, background: T.bg2,
          border: `1px solid ${T.line}`, padding: 32,
          display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 40, alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: T.mono, fontSize: 11, color: T.accent }}>
              $ subscribe --newsletter
            </div>
            <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1.2,
              marginTop: 14, lineHeight: 1 }}>
              One email / month.<br/>
              What I learned <span style={{ color: T.accent }}>building for AI.</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 0, fontFamily: T.mono }}>
            <input placeholder="you@domain.com" style={{ flex: 1,
              padding: '14px 16px', background: T.bg,
              border: `1px solid ${T.line}`, color: T.ink, outline: 'none',
              fontSize: 13, borderRadius: 0 }} />
            <button style={{ padding: '14px 22px', background: T.accent,
              color: '#fff', border: 0, fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
              $ subscribe
            </button>
          </div>
        </div>
      </div>
    </B_Shell>
  );
}

// ── USES ─────────────────────────────────────────────────────
function B_Uses({ onNav }) {
  const T = TOK_B;
  const groups = [
    { t: 'desktop', i: [['editor','Cursor AI · VS Code'],['terminal','iTerm2 + zsh'],['design','Figma · Adobe XD'],['local','Local by Flywheel']] },
    { t: 'wordpress', i: [['themes','Hello Elementor · custom'],['core','ACF Pro · Elementor · JetEngine'],['commerce','WooCommerce'],['members','Ultimate Member']] },
    { t: 'webflow', i: [['libs','Relume · Finsweet · Lumos'],['cms','Finsweet attributes'],['anim','Native IX2 + JS'],['commerce','Webflow Ecommerce']] },
    { t: 'seo / perf', i: [['audits','SEMrush · Ahrefs'],['vitals','PageSpeed · WebPageTest'],['schema','schema.org JSON-LD'],['ai','llms.txt · GPT actions']] },
    { t: 'ops', i: [['vcs','Git · GitHub'],['pm','ClickUp · Notion · Trello'],['comms','Slack · Loom'],['monitor','UptimeRobot · Sentry']] },
    { t: 'learning', i: [['books','Refactoring UI'],['courses','The Complete JS · Udemy'],['newsletters','CSS-Tricks · Smashing'],['podcasts','ShopTalk · WP Builds']] },
  ];
  return (
    <B_Shell active="uses" onNav={onNav}>
      <B_Head n="07" label="uses" prompt="$ cat ~/.uses"
        title={<>Stack<span style={{ color: T.accent }}>.</span></>}
        sub="Software, services and setups I use daily. Updated quarterly." />
      <div style={{ padding: '40px 40px 72px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {groups.map(g => (
            <div key={g.t} style={{ background: T.bg2,
              border: `1px solid ${T.line}`, padding: 22, fontFamily: T.mono, fontSize: 13 }}>
              <div style={{ fontSize: 10, color: T.accent, letterSpacing: 1,
                textTransform: 'uppercase', marginBottom: 14 }}>// {g.t}</div>
              {g.i.map(([k, v]) => (
                <div key={k} style={{ padding: '10px 0',
                  borderTop: `1px solid ${T.line}`,
                  display: 'grid', gridTemplateColumns: '90px 1fr', gap: 10 }}>
                  <span style={{ color: T.mute }}>{k}</span>
                  <span style={{ color: T.ink }}>{v}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </B_Shell>
  );
}

// ── POLICY ───────────────────────────────────────────────────
function B_Policy({ onNav }) {
  const T = TOK_B;
  const sections = [
    { t: 'privacy', body: "I don't sell your data — full stop. Plausible analytics (cookieless) + ConvertKit newsletter. Emails stay with me." },
    { t: 'collected', body: 'Form fields (name, email, brief). Aggregated pageviews. Nothing else.' },
    { t: 'usage', body: 'Reply to you. Improve the site. Never shared with third parties except to deliver services.' },
    { t: 'cookies', body: 'Strictly necessary only. No marketing cookies. No cross-site trackers.' },
    { t: 'gdpr', body: 'Data export, deletion, and objection handled within 7 days of request.' },
    { t: 'client terms', body: '50% deposit · scope + timeline in writing · 2 revisions per milestone · late-payment after 30d · full contract pre-kickoff.' },
    { t: 'contact', body: 'abanoubedd@gmail.com · Cairo, Egypt.' },
  ];
  return (
    <B_Shell active="policy" onNav={onNav}>
      <B_Head n="08" label="policy" prompt="$ cat LICENSE.md"
        title={<>Fine<br/>print<span style={{ color: T.accent }}>.</span></>}
        sub="Privacy, cookies, client terms. Short. Human." />
      <div style={{ padding: '40px 40px 72px', display: 'grid',
        gridTemplateColumns: '220px 1fr', gap: 40, maxWidth: 1000, margin: '0 auto',
        fontFamily: T.mono, fontSize: 13 }}>
        <div style={{ position: 'sticky', top: 24, alignSelf: 'flex-start' }}>
          <div style={{ fontSize: 10, color: T.mute, letterSpacing: 1,
            textTransform: 'uppercase', marginBottom: 14 }}>// on this page</div>
          {sections.map((s, i) => (
            <div key={s.t} style={{ padding: '8px 0', fontSize: 12,
              color: i === 0 ? T.accent : T.ink2,
              borderLeft: i === 0 ? `2px solid ${T.accent}` : `2px solid ${T.line}`,
              paddingLeft: 12 }}>./{s.t}</div>
          ))}
          <div style={{ marginTop: 24, fontSize: 11, color: T.mute }}>
            // updated 2026-04-20
          </div>
        </div>
        <div>
          {sections.map(s => (
            <div key={s.t} style={{ paddingBottom: 28, marginBottom: 28,
              borderBottom: `1px solid ${T.line}` }}>
              <div style={{ fontFamily: T.sans, fontSize: 36, fontWeight: 600,
                letterSpacing: -0.8, marginBottom: 12, color: T.ink }}>
                <span style={{ color: T.accent }}>##</span> {s.t}
              </div>
              <div style={{ fontFamily: T.sans, fontSize: 15, color: T.ink2, lineHeight: 1.6 }}>{s.body}</div>
            </div>
          ))}
        </div>
      </div>
    </B_Shell>
  );
}

Object.assign(window, { B_About, B_Services, B_Work, B_Blog, B_Post, B_Contact, B_AI, B_Uses, B_Policy });
