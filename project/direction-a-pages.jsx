// Direction A — Editorial pages (About, Services, Work, Blog, Post, Contact, AI, Uses, Policy)

function A_Shell({ active, onNav, children }) {
  return (
    <div style={{ background: TOK_A.bg, color: TOK_A.ink,
      fontFamily: TOK_A.sans, minHeight: 1800 }}>
      <A_Nav active={active} onNav={onNav} />
      {children}
      <A_Footer onNav={onNav} />
    </div>
  );
}

function A_PageHead({ n, label, title, sub }) {
  const T = TOK_A;
  return (
    <div style={{ padding: '72px 48px 40px', borderBottom: `1px solid ${T.line}` }}>
      <div style={{ fontFamily: T.mono, fontSize: 11, letterSpacing: 1.5,
        color: T.accent, textTransform: 'uppercase', marginBottom: 24 }}>
        ({n}) {label}
      </div>
      <div style={{ fontFamily: T.serif, fontSize: 92, lineHeight: 0.95,
        letterSpacing: -2.4, maxWidth: 1100 }}>{title}</div>
      {sub && <div style={{ fontSize: 17, color: T.ink2, marginTop: 32, maxWidth: 560, lineHeight: 1.55 }}>{sub}</div>}
    </div>
  );
}

// ── ABOUT ────────────────────────────────────────────────────
function A_About({ onNav }) {
  const T = TOK_A;
  return (
    <A_Shell active="about" onNav={onNav}>
      <A_PageHead n="01" label="About" title={<>A developer who treats <em style={{ color: T.accent }}>the web</em> like a craft.</>}
        sub="Five+ years of building WordPress and Webflow sites that ship on schedule, stay fast, and age well." />
      <div style={{ padding: '72px 48px', display: 'grid',
        gridTemplateColumns: '1.3fr 1fr', gap: 72 }}>
        <div style={{ fontSize: 18, lineHeight: 1.6, color: T.ink2 }}>
          <p style={{ marginTop: 0 }}>
            I'm <strong style={{ color: T.ink }}>Abanoub Khalil</strong>, a Senior
            WordPress &amp; Webflow developer based in Cairo. I build production
            websites for founders, marketing teams and agencies — usually 2–4
            brands in flight at any time.
          </p>
          <p>
            My work sits at the intersection of <em>engineering</em> and <em>marketing</em>.
            I write custom PHP, architect ACF and CMS structures, and turn Figma
            into pixel-perfect builds. Then I audit them with SEMrush, tune Core
            Web Vitals, and ship <span style={{ color: T.accent }}>llms.txt</span> so your
            content surfaces in ChatGPT and Claude.
          </p>
          <p>
            Currently in-house at <strong style={{ color: T.ink }}>InVitro Capital</strong>,
            leading sites for four portfolio ventures simultaneously.
          </p>
          <p style={{ fontFamily: T.serif, fontSize: 36, color: T.ink,
            lineHeight: 1.25, letterSpacing: -0.5, fontStyle: 'italic', marginTop: 48 }}>
            "Builds that passed QA on first submission." — what I aim for, every time.
          </p>
        </div>
        <div>
          <div style={{ fontFamily: T.mono, fontSize: 10, letterSpacing: 1,
            color: T.mute, textTransform: 'uppercase', marginBottom: 18 }}>
            Timeline
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {[
              { y: '2024 — Now', r: 'Senior WP & Webflow Dev', c: 'InVitro Capital' },
              { y: '2024 — 2025', r: 'Senior Webflow Dev', c: 'Meezy' },
              { y: '2023 — 2024', r: 'Full-Stack WP Dev', c: 'Indigo Media' },
              { y: '2023', r: 'Senior WP Dev', c: 'Orthoplex Solutions' },
              { y: '2021 — 2023', r: 'WP & Webflow Dev', c: 'Kaii Lab' },
              { y: '2019 — 2021', r: 'WP Developer', c: 'ZatMasr · Marvelous · HosterZ' },
            ].map((r, i) => (
              <div key={i} style={{ padding: '18px 0',
                borderTop: `1px solid ${T.line}`,
                display: 'grid', gridTemplateColumns: '140px 1fr', gap: 18 }}>
                <div style={{ fontFamily: T.mono, fontSize: 11, color: T.mute,
                  letterSpacing: 0.5 }}>{r.y}</div>
                <div>
                  <div style={{ fontFamily: T.serif, fontSize: 22, letterSpacing: -0.3 }}>{r.r}</div>
                  <div style={{ fontSize: 13, color: T.mute, marginTop: 2 }}>{r.c}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 40, padding: '24px', background: T.bg2,
            border: `1px solid ${T.line}` }}>
            <div style={{ fontFamily: T.mono, fontSize: 10, letterSpacing: 1,
              color: T.mute, textTransform: 'uppercase' }}>Education</div>
            <div style={{ fontFamily: T.serif, fontSize: 22, marginTop: 10 }}>
              B.Sc. Accounting &amp; Finance
            </div>
            <div style={{ fontSize: 13, color: T.mute, marginTop: 2 }}>
              Ain Shams University · 2025
            </div>
            <div style={{ fontSize: 13, color: T.ink2, marginTop: 14, lineHeight: 1.5 }}>
              Plus Route Academy's Full-Stack PHP program and continuous
              self-directed study (JavaScript, Webflow 101, WordPress Dev).
            </div>
          </div>
        </div>
      </div>
    </A_Shell>
  );
}

// ── SERVICES ─────────────────────────────────────────────────
function A_Services({ onNav }) {
  const T = TOK_A;
  return (
    <A_Shell active="services" onNav={onNav}>
      <A_PageHead n="02" label="Services"
        title={<>What I <em style={{ color: T.accent }}>actually</em> do.</>}
        sub="Five services. Scoped clearly, priced from, delivered on time." />
      <div style={{ padding: '40px 48px 72px' }}>
        {SERVICES_DATA.map((s, i) => (
          <div key={s.n} style={{ padding: '40px 0',
            borderTop: `1px solid ${T.line}`,
            display: 'grid', gridTemplateColumns: '80px 1.4fr 1fr', gap: 32 }}>
            <div style={{ fontFamily: T.mono, fontSize: 11, color: T.accent,
              letterSpacing: 1 }}>— {s.n}</div>
            <div>
              <div style={{ fontFamily: T.serif, fontSize: 48, lineHeight: 1,
                letterSpacing: -1, marginBottom: 16 }}>{s.t}</div>
              <div style={{ fontSize: 16, color: T.ink2, lineHeight: 1.55, maxWidth: 520 }}>{s.d}</div>
              <div style={{ display: 'flex', gap: 24, marginTop: 20,
                fontFamily: T.mono, fontSize: 11, color: T.mute,
                letterSpacing: 0.5, textTransform: 'uppercase' }}>
                <span><span style={{ color: T.accent }}>{s.price}</span> · {s.dur}</span>
              </div>
            </div>
            <div>
              <div style={{ fontFamily: T.mono, fontSize: 10, letterSpacing: 1,
                color: T.mute, textTransform: 'uppercase', marginBottom: 12 }}>Includes</div>
              {s.items.map(x => (
                <div key={x} style={{ padding: '8px 0',
                  borderBottom: `1px solid ${T.line}`, fontSize: 14, color: T.ink2,
                  display: 'flex', justifyContent: 'space-between' }}>
                  <span>{x}</span>
                  <span style={{ color: T.accent }}>✓</span>
                </div>
              ))}
            </div>
          </div>
        ))}
        <div style={{ marginTop: 72, padding: '56px 48px', background: T.ink,
          color: T.bg, display: 'flex', justifyContent: 'space-between',
          alignItems: 'center' }}>
          <div style={{ fontFamily: T.serif, fontSize: 56, lineHeight: 1,
            letterSpacing: -1, maxWidth: 640 }}>
            Not sure which one? <em style={{ color: T.accent }}>Send a brief</em> and I'll scope it.
          </div>
          <button onClick={() => onNav('contact')} style={{ padding: '18px 28px',
            background: T.accent, color: '#fff', border: 0, fontSize: 14,
            fontWeight: 500, cursor: 'pointer' }}>
            Start a project ↗
          </button>
        </div>
      </div>
    </A_Shell>
  );
}

// ── WORK ─────────────────────────────────────────────────────
function A_Work({ onNav }) {
  const T = TOK_A;
  const [filter, setFilter] = React.useState('all');
  const filtered = filter === 'all' ? WORK_DATA :
    WORK_DATA.filter(w => w.s.includes(filter));
  return (
    <A_Shell active="work" onNav={onNav}>
      <A_PageHead n="03" label="Work"
        title={<>Twelve sites, <em style={{ color: T.accent }}>one bar.</em></>}
        sub="Selected builds, 2019–2026. Shipped on WordPress and Webflow, tuned for Core Web Vitals." />
      <div style={{ padding: '32px 48px',
        borderBottom: `1px solid ${T.line}`, display: 'flex', gap: 20,
        alignItems: 'center' }}>
        <div style={{ fontFamily: T.mono, fontSize: 10, letterSpacing: 1,
          color: T.mute, textTransform: 'uppercase' }}>Filter —</div>
        {['all','wordpress','webflow'].map(f => (
          <span key={f} onClick={() => setFilter(f)} style={{
            fontSize: 14, fontWeight: 500, cursor: 'pointer',
            color: filter === f ? T.accent : T.ink,
            borderBottom: filter === f ? `1px solid ${T.accent}` : 'none',
            paddingBottom: 2, textTransform: 'capitalize' }}>{f}</span>
        ))}
        <span style={{ marginLeft: 'auto', fontFamily: T.mono, fontSize: 11,
          color: T.mute, letterSpacing: 0.5 }}>
          {filtered.length} of {WORK_DATA.length} · Sorted by recency
        </span>
      </div>
      <div style={{ padding: '2px 48px 72px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2,
          marginTop: 40 }}>
          {filtered.map((w) => (
            <div key={w.n} style={{ border: `1px solid ${T.line}`, background: '#fff' }}>
              <div style={{ height: 260, background: w.col, position: 'relative',
                display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ fontFamily: T.serif, fontSize: 64, color: T.ink,
                  fontStyle: 'italic', letterSpacing: -2, textAlign: 'center', padding: 20 }}>
                  {w.p.split('.')[0]}
                </div>
                <div style={{ position: 'absolute', top: 16, left: 16,
                  fontFamily: T.mono, fontSize: 10, letterSpacing: 1,
                  color: T.ink2, textTransform: 'uppercase' }}>{w.n} / 12</div>
                <div style={{ position: 'absolute', bottom: 16, right: 16,
                  fontFamily: T.mono, fontSize: 10, letterSpacing: 1,
                  color: T.ink2, textTransform: 'uppercase' }}>{w.y} · LCP {w.l}</div>
              </div>
              <div style={{ padding: '20px 24px', display: 'flex',
                justifyContent: 'space-between', alignItems: 'baseline',
                borderTop: `1px solid ${T.line}` }}>
                <div>
                  <div style={{ fontFamily: T.serif, fontSize: 28, letterSpacing: -0.5 }}>{w.p}</div>
                  <div style={{ fontSize: 13, color: T.mute, marginTop: 4 }}>{w.tag}</div>
                </div>
                <div style={{ fontFamily: T.mono, fontSize: 11, color: T.accent,
                  letterSpacing: 0.5 }}>Visit ↗</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </A_Shell>
  );
}

// ── BLOG index ───────────────────────────────────────────────
function A_Blog({ onNav }) {
  const T = TOK_A;
  const feat = BLOG_DATA[0];
  return (
    <A_Shell active="blog" onNav={onNav}>
      <A_PageHead n="04" label="Journal"
        title={<>Notes on <em style={{ color: T.accent }}>the craft.</em></>}
        sub="Patterns, post-mortems and workflow notes from shipping multi-brand sites." />
      {/* featured */}
      <div style={{ padding: '56px 48px', borderBottom: `1px solid ${T.line}` }}>
        <div onClick={() => onNav('post')} style={{ cursor: 'pointer',
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48,
          alignItems: 'center' }}>
          <div style={{ height: 360, background: `linear-gradient(135deg, ${T.accent}, #A79FFF)`,
            display: 'flex', alignItems: 'flex-end', padding: 28,
            color: '#fff' }}>
            <div>
              <div style={{ fontFamily: T.mono, fontSize: 10, letterSpacing: 1.5,
                textTransform: 'uppercase', opacity: 0.85 }}>Featured</div>
              <div style={{ fontFamily: T.serif, fontSize: 56, lineHeight: 1,
                letterSpacing: -1, marginTop: 10 }}>{feat.t}</div>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: T.mono, fontSize: 10, letterSpacing: 1,
              color: T.accent, textTransform: 'uppercase' }}>
              {feat.cat} · {feat.date} · {feat.read}
            </div>
            <div style={{ fontFamily: T.serif, fontSize: 44, lineHeight: 1.05,
              letterSpacing: -0.8, marginTop: 18 }}>{feat.t}</div>
            <div style={{ fontSize: 16, color: T.ink2, marginTop: 20, lineHeight: 1.55 }}>
              Why every site I ship now includes an llms.txt file — and the
              patterns I use to make my content visible to Claude, ChatGPT
              and Perplexity without compromising human readability.
            </div>
            <div style={{ marginTop: 24, fontSize: 14, color: T.ink,
              fontWeight: 500, borderBottom: `1px solid ${T.ink}`,
              display: 'inline-block', paddingBottom: 2 }}>Read the piece →</div>
          </div>
        </div>
      </div>
      {/* list */}
      <div style={{ padding: '40px 48px 72px' }}>
        {BLOG_DATA.slice(1).map((b) => (
          <div key={b.n} onClick={() => onNav('post')} style={{ cursor: 'pointer',
            padding: '28px 0', borderTop: `1px solid ${T.line}`,
            display: 'grid', gridTemplateColumns: '80px 1fr 140px 80px', gap: 20,
            alignItems: 'baseline' }}>
            <div style={{ fontFamily: T.mono, fontSize: 11, color: T.mute,
              letterSpacing: 0.5 }}>— {b.n}</div>
            <div style={{ fontFamily: T.serif, fontSize: 32, letterSpacing: -0.5, lineHeight: 1.1 }}>{b.t}</div>
            <div style={{ fontFamily: T.mono, fontSize: 11, color: T.accent,
              letterSpacing: 0.5, textTransform: 'uppercase' }}>{b.cat}</div>
            <div style={{ fontFamily: T.mono, fontSize: 11, color: T.mute,
              textAlign: 'right' }}>{b.read}</div>
          </div>
        ))}
      </div>
    </A_Shell>
  );
}

// ── POST ─────────────────────────────────────────────────────
function A_Post({ onNav }) {
  const T = TOK_A;
  return (
    <A_Shell active="blog" onNav={onNav}>
      <div style={{ padding: '72px 48px 40px', borderBottom: `1px solid ${T.line}`,
        maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ fontFamily: T.mono, fontSize: 11, letterSpacing: 1.5,
          color: T.accent, textTransform: 'uppercase', marginBottom: 18,
          cursor: 'pointer' }} onClick={() => onNav('blog')}>
          ← Journal / AI · 6 min read · April 2026
        </div>
        <div style={{ fontFamily: T.serif, fontSize: 88, lineHeight: 1,
          letterSpacing: -2, maxWidth: 900 }}>
          Why I write <em style={{ color: T.accent }}>llms.txt</em> for every site I ship.
        </div>
        <div style={{ fontSize: 18, color: T.ink2, marginTop: 28, maxWidth: 640, lineHeight: 1.55 }}>
          An emerging standard that makes your content first-class to
          ChatGPT, Claude and Perplexity. Here is what it is, why it
          matters for SEO in 2026, and the pattern I use on every WordPress
          and Webflow build.
        </div>
      </div>
      <div style={{ maxWidth: 720, margin: '0 auto', padding: '56px 32px 80px',
        fontSize: 18, lineHeight: 1.7, color: T.ink2 }}>
        <p style={{ marginTop: 0 }}>
          The short version: <code style={{ fontFamily: T.mono, fontSize: 14,
          background: T.bg2, padding: '2px 6px', color: T.ink }}>llms.txt</code> is
          a plain-text file you drop at the root of your site. It tells
          language models what your site is about, which pages matter most, and
          where to find canonical copies of your content.
        </p>
        <div style={{ fontFamily: T.serif, fontSize: 36, color: T.ink,
          lineHeight: 1.2, letterSpacing: -0.5, margin: '40px 0',
          paddingLeft: 24, borderLeft: `2px solid ${T.accent}` }}>
          "If robots.txt was the nineties' way of talking to crawlers,
          llms.txt is how we talk to the models that are now reading the web
          for us."
        </div>
        <p>
          I implement it on every InVitro Capital property. The performance
          bump isn't measurable in Google Search Console — it shows up in the
          model outputs themselves. Ask Claude about AllCare.ai and it
          summarises the right services, in the right order, every time.
        </p>
        <h2 style={{ fontFamily: T.serif, fontSize: 44, letterSpacing: -0.8,
          marginTop: 56, color: T.ink }}>The file itself</h2>
        <p>
          Keep it short. Title, description, link list, grouped by
          importance. The best llms.txt files read like a table of contents
          a thoughtful editor would hand you on day one.
        </p>
        <pre style={{ fontFamily: T.mono, fontSize: 13, background: T.ink,
          color: T.bg, padding: 24, overflowX: 'auto', lineHeight: 1.6 }}>
{`# AllCare.ai
> Multi-brand healthcare platform by InVitro Capital.

## Core
- [Services](/services.md): Clinical offerings
- [About](/about.md): Company & leadership
- [Contact](/contact.md): Reach the team

## Optional
- [Press](/press.md): Recent coverage`}
        </pre>
        <p>
          That's it. The models do the rest. Paired with clean schema and a
          reasonable sitemap, your content is now machine-legible in a way
          that wasn't possible two years ago.
        </p>
      </div>
      {/* next up */}
      <div style={{ borderTop: `1px solid ${T.line}`, padding: '40px 48px',
        background: T.bg2, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
        {[BLOG_DATA[1], BLOG_DATA[2]].map(b => (
          <div key={b.n} onClick={() => onNav('post')} style={{ cursor: 'pointer' }}>
            <div style={{ fontFamily: T.mono, fontSize: 10, letterSpacing: 1,
              color: T.accent, textTransform: 'uppercase' }}>Next · {b.cat}</div>
            <div style={{ fontFamily: T.serif, fontSize: 28, letterSpacing: -0.4,
              marginTop: 10, lineHeight: 1.1 }}>{b.t}</div>
          </div>
        ))}
      </div>
    </A_Shell>
  );
}

// ── CONTACT ──────────────────────────────────────────────────
function A_Contact({ onNav }) {
  const T = TOK_A;
  const [svc, setSvc] = React.useState('wp');
  return (
    <A_Shell active="contact" onNav={onNav}>
      <A_PageHead n="05" label="Contact"
        title={<>Let's <em style={{ color: T.accent }}>build.</em></>}
        sub="Brief me in the form, or email direct. I reply within a working day." />
      <div style={{ padding: '56px 48px 72px', display: 'grid',
        gridTemplateColumns: '1.2fr 1fr', gap: 64 }}>
        <div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <A_Field label="Name" placeholder="Abanoub Khalil" />
            <A_Field label="Email" placeholder="you@studio.com" />
            <div>
              <div style={{ fontFamily: T.mono, fontSize: 10, letterSpacing: 1,
                color: T.mute, textTransform: 'uppercase', marginBottom: 10 }}>Service interest</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {[['wp','WordPress'],['webflow','Webflow'],['perf','Performance'],['seo','SEO / AI'],['ret','Retainer']].map(([k, v]) => (
                  <span key={k} onClick={() => setSvc(k)} style={{
                    padding: '10px 16px', fontSize: 13,
                    border: `1px solid ${svc === k ? T.accent : T.line}`,
                    background: svc === k ? T.accent2 : 'transparent',
                    color: svc === k ? T.accent : T.ink, cursor: 'pointer' }}>{v}</span>
                ))}
              </div>
            </div>
            <A_Field label="Budget (USD)" placeholder="e.g. $3k — $8k" />
            <div>
              <div style={{ fontFamily: T.mono, fontSize: 10, letterSpacing: 1,
                color: T.mute, textTransform: 'uppercase', marginBottom: 10 }}>Brief</div>
              <textarea placeholder="What are you building, and by when?"
                style={{ width: '100%', minHeight: 160, padding: 16,
                  border: `1px solid ${T.line}`, background: '#fff',
                  fontFamily: T.sans, fontSize: 15, color: T.ink, outline: 'none',
                  resize: 'vertical', boxSizing: 'border-box' }} />
            </div>
            <button style={{ alignSelf: 'flex-start', padding: '16px 28px',
              background: T.ink, color: T.bg, border: 0, fontSize: 14,
              fontWeight: 500, cursor: 'pointer' }}>
              Send brief ↗
            </button>
          </div>
        </div>
        <div>
          <div style={{ padding: 32, background: T.bg2, border: `1px solid ${T.line}` }}>
            <div style={{ fontFamily: T.mono, fontSize: 10, letterSpacing: 1,
              color: T.mute, textTransform: 'uppercase' }}>Prefer direct</div>
            <div style={{ fontFamily: T.serif, fontSize: 32, marginTop: 12, letterSpacing: -0.5 }}>
              abanoubedd<br/>
              <em style={{ color: T.accent }}>@gmail.com</em>
            </div>
            <div style={{ marginTop: 28, fontFamily: T.mono, fontSize: 11,
              color: T.mute, letterSpacing: 0.5, lineHeight: 2 }}>
              CAIRO, EGYPT · UTC+2<br/>
              +20 103 000 1799<br/>
              TYPICALLY REPLIES IN &lt;24H
            </div>
          </div>
          <div style={{ marginTop: 24, padding: 32, background: T.ink, color: T.bg }}>
            <div style={{ fontFamily: T.mono, fontSize: 10, letterSpacing: 1,
              color: T.accent2, textTransform: 'uppercase' }}>Availability</div>
            <div style={{ fontFamily: T.serif, fontSize: 32, marginTop: 10, letterSpacing: -0.5 }}>
              <em style={{ color: T.accent }}>Q3 2026</em> — taking 2 more projects.
            </div>
            <div style={{ marginTop: 20, fontSize: 13, opacity: 0.75, lineHeight: 1.5 }}>
              Already booked through June for two InVitro portfolio builds.
              Starting new engagements in July.
            </div>
          </div>
        </div>
      </div>
    </A_Shell>
  );
}
function A_Field({ label, placeholder }) {
  const T = TOK_A;
  return (
    <div>
      <div style={{ fontFamily: T.mono, fontSize: 10, letterSpacing: 1,
        color: T.mute, textTransform: 'uppercase', marginBottom: 10 }}>{label}</div>
      <input placeholder={placeholder}
        style={{ width: '100%', padding: '14px 16px',
          border: `1px solid ${T.line}`, background: '#fff',
          fontFamily: T.sans, fontSize: 15, color: T.ink, outline: 'none',
          boxSizing: 'border-box' }} />
    </div>
  );
}

// ── AI RESOURCES ─────────────────────────────────────────────
function A_AI({ onNav }) {
  const T = TOK_A;
  return (
    <A_Shell active="ai" onNav={onNav}>
      <A_PageHead n="06" label="AI Resources"
        title={<>Making sites <em style={{ color: T.accent }}>AI-legible.</em></>}
        sub="Everything I've learned about building for ChatGPT, Claude, Perplexity and the tools that will replace search." />
      <div style={{ padding: '56px 48px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24 }}>
          {[
            { t: 'llms.txt template', d: 'The exact file I drop on every WordPress and Webflow build. Copy, fill, ship.', tag: 'Template' },
            { t: 'Cursor AI for WP dev', d: 'One year of shipping WordPress with Cursor. Rules, workflow, pitfalls.', tag: 'Workflow' },
            { t: 'Schema for AI search', d: 'Structured data patterns that help your content resurface correctly in LLM answers.', tag: 'Pattern' },
            { t: 'AI content audit', d: 'Ask Claude about your site, then fix the hallucinations at their root.', tag: 'Checklist' },
            { t: 'Prompt library — QA', d: 'Prompts I use for pre-launch QA, SEO audits and copy polish.', tag: 'Prompts' },
            { t: 'ChatGPT Actions for Webflow', d: 'Hooking up Webflow CMS to custom GPT Actions for content ops.', tag: 'Integration' },
          ].map(r => (
            <div key={r.t} style={{ padding: 24, background: '#fff',
              border: `1px solid ${T.line}` }}>
              <div style={{ fontFamily: T.mono, fontSize: 10, letterSpacing: 1,
                color: T.accent, textTransform: 'uppercase' }}>{r.tag}</div>
              <div style={{ fontFamily: T.serif, fontSize: 26, letterSpacing: -0.4,
                marginTop: 14, lineHeight: 1.1 }}>{r.t}</div>
              <div style={{ fontSize: 14, color: T.ink2, marginTop: 14, lineHeight: 1.5 }}>{r.d}</div>
              <div style={{ marginTop: 20, fontSize: 13, color: T.ink, fontWeight: 500 }}>
                Open resource →
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 48, padding: 40, background: T.ink, color: T.bg }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 40, alignItems: 'center' }}>
            <div>
              <div style={{ fontFamily: T.mono, fontSize: 11, letterSpacing: 1.5,
                color: T.accent, textTransform: 'uppercase' }}>Newsletter</div>
              <div style={{ fontFamily: T.serif, fontSize: 48, lineHeight: 1.05,
                letterSpacing: -1, marginTop: 12 }}>
                One email a month.<br/>
                <em style={{ color: T.accent }}>What I learned building for AI.</em>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 0 }}>
              <input placeholder="you@studio.com" style={{ flex: 1,
                padding: '16px 18px', background: 'transparent',
                border: `1px solid ${T.bg}`, color: T.bg, outline: 'none',
                fontSize: 15, fontFamily: T.sans }} />
              <button style={{ padding: '16px 24px', background: T.accent,
                color: '#fff', border: 0, fontSize: 14, fontWeight: 500, cursor: 'pointer' }}>
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </A_Shell>
  );
}

// ── USES ─────────────────────────────────────────────────────
function A_Uses({ onNav }) {
  const T = TOK_A;
  const groups = [
    { t: 'Desktop', items: [
      ['Editor', 'Cursor AI (primary) · VS Code'],
      ['Terminal', 'iTerm2 + zsh + oh-my-zsh'],
      ['Design', 'Figma · Adobe XD'],
      ['Local', 'Local by Flywheel · MAMP Pro'],
    ]},
    { t: 'WordPress stack', items: [
      ['Themes', 'Hello Elementor · Custom from scratch'],
      ['Core plugins', 'ACF Pro · Elementor Pro · JetEngine'],
      ['Commerce', 'WooCommerce · Stripe · PayPal'],
      ['Members', 'Ultimate Member (extended)'],
    ]},
    { t: 'Webflow stack', items: [
      ['Libraries', 'Relume · Finsweet · Lumos'],
      ['CMS', 'Finsweet CMS attributes'],
      ['Animations', 'Native IX2 · custom JS'],
      ['Commerce', 'Webflow Ecommerce'],
    ]},
    { t: 'SEO & performance', items: [
      ['Audits', 'SEMrush · Ahrefs (occasional)'],
      ['Vitals', 'PageSpeed · WebPageTest · CrUX'],
      ['Schema', 'schema.org/JSON-LD'],
      ['AI', 'llms.txt · custom GPT actions'],
    ]},
    { t: 'Ops', items: [
      ['Version control', 'Git · GitHub'],
      ['PM', 'ClickUp · Notion · Trello · Bitrix'],
      ['Comms', 'Slack · Loom'],
      ['Monitoring', 'UptimeRobot · Sentry'],
    ]},
    { t: 'Learning', items: [
      ['Books', 'Refactoring UI · Atomic Design'],
      ['Courses', 'The Complete JavaScript (Udemy)'],
      ['Newsletters', 'CSS-Tricks · Smashing'],
      ['Podcasts', 'ShopTalk · WP Builds'],
    ]},
  ];
  return (
    <A_Shell active="uses" onNav={onNav}>
      <A_PageHead n="07" label="Uses"
        title={<>The <em style={{ color: T.accent }}>tools</em> I trust.</>}
        sub="A living list of the software, services and setups I use to ship every day. Updated quarterly." />
      <div style={{ padding: '56px 48px 72px', display: 'grid',
        gridTemplateColumns: '1fr 1fr', gap: 48 }}>
        {groups.map(g => (
          <div key={g.t}>
            <div style={{ fontFamily: T.mono, fontSize: 10, letterSpacing: 1,
              color: T.accent, textTransform: 'uppercase', marginBottom: 14 }}>
              {g.t}
            </div>
            <div style={{ fontFamily: T.serif, fontSize: 36, letterSpacing: -0.6,
              marginBottom: 20 }}>{g.t}</div>
            {g.items.map(([k, v]) => (
              <div key={k} style={{ padding: '14px 0',
                borderTop: `1px solid ${T.line}`,
                display: 'grid', gridTemplateColumns: '140px 1fr', gap: 16 }}>
                <div style={{ fontFamily: T.mono, fontSize: 11, color: T.mute }}>{k}</div>
                <div style={{ fontSize: 14, color: T.ink }}>{v}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </A_Shell>
  );
}

// ── POLICY ───────────────────────────────────────────────────
function A_Policy({ onNav }) {
  const T = TOK_A;
  const sections = [
    { t: 'Privacy', body: "I don't sell your data — full stop. This site uses plausible analytics (cookieless) and a newsletter provider (ConvertKit). If you email me, your email stays with me." },
    { t: 'What I collect', body: 'Form submissions (name, email, project brief). Aggregated pageview counts. That is the list.' },
    { t: 'What I do with it', body: 'Reply to your email. Improve the site. Never share with third parties except to deliver services you asked for.' },
    { t: 'Cookies', body: 'Strictly necessary only. No marketing cookies. No cross-site trackers.' },
    { t: 'Your rights (GDPR)', body: 'Request a copy of your data. Request deletion. Object to processing. Reach me at the email below and I handle it within 7 days.' },
    { t: 'Client work terms', body: '50% deposit. Scope and timeline agreed in writing. Two rounds of revision per milestone. Late-payment clause after 30 days. Full contract provided before kickoff.' },
    { t: 'Contact', body: 'abanoubedd@gmail.com — Cairo, Egypt.' },
  ];
  return (
    <A_Shell active="policy" onNav={onNav}>
      <A_PageHead n="08" label="Policy"
        title={<>The <em style={{ color: T.accent }}>fine print.</em></>}
        sub="Privacy policy, cookies, client terms. Kept short and human." />
      <div style={{ padding: '56px 48px 72px', display: 'grid',
        gridTemplateColumns: '240px 1fr', gap: 48, maxWidth: 1000, margin: '0 auto' }}>
        <div style={{ position: 'sticky', top: 24, alignSelf: 'flex-start' }}>
          <div style={{ fontFamily: T.mono, fontSize: 10, letterSpacing: 1,
            color: T.mute, textTransform: 'uppercase', marginBottom: 14 }}>
            On this page
          </div>
          {sections.map((s, i) => (
            <div key={s.t} style={{ padding: '8px 0', fontSize: 14,
              color: i === 0 ? T.accent : T.ink2,
              borderLeft: i === 0 ? `2px solid ${T.accent}` : `2px solid transparent`,
              paddingLeft: 12 }}>{s.t}</div>
          ))}
          <div style={{ marginTop: 24, fontFamily: T.mono, fontSize: 10,
            color: T.mute, letterSpacing: 0.5 }}>
            Last updated — 2026-04-20
          </div>
        </div>
        <div>
          {sections.map(s => (
            <div key={s.t} style={{ paddingBottom: 32, marginBottom: 32,
              borderBottom: `1px solid ${T.line}` }}>
              <div style={{ fontFamily: T.serif, fontSize: 40, letterSpacing: -0.7,
                marginBottom: 14 }}>{s.t}</div>
              <div style={{ fontSize: 16, color: T.ink2, lineHeight: 1.6 }}>{s.body}</div>
            </div>
          ))}
        </div>
      </div>
    </A_Shell>
  );
}

Object.assign(window, { A_About, A_Services, A_Work, A_Blog, A_Post, A_Contact, A_AI, A_Uses, A_Policy });
