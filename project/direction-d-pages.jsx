// Direction D — remaining pages: Blog, Post, Contact, AI, Uses, Policy

function D_Blog({ onNav }) {
  const T = TOK_D;
  const featured = BLOG_DATA[0];
  return (
    <div style={{ background: T.bg, color: T.ink, minHeight: '100vh', fontFamily: T.sans }}>
      <D_Nav active="blog" onNav={onNav}/>
      <D_ChapterHead n="04" label="FILE 04 / DISPATCHES"
        title={<>THE <span style={{background:T.accent,padding:'0 6px'}}>LOG</span></>}
        sub="Essays on CMS architecture, performance, and AI findability. Written between shipping builds. Updated irregularly, on purpose."/>

      {/* Featured */}
      <div onClick={() => onNav('post')} style={{
        padding: '48px', borderBottom: `3px solid ${T.ink}`,
        display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 60, cursor: 'pointer',
      }}>
        <div>
          <D_Stamp bg={T.accent} color={T.accentInk}>▶ FEATURED · {featured.date}</D_Stamp>
          <div style={{
            marginTop: 20, fontFamily: T.display,
            fontSize: 'clamp(64px, 8vw, 120px)', fontWeight: 900,
            lineHeight: 0.9, letterSpacing: -5, textTransform: 'uppercase',
          }}>
            WHY I WRITE <span style={{ background: T.accent, padding: '0 6px' }}>LLMS.TXT</span>
            FOR EVERY SITE I SHIP.
          </div>
          <div style={{
            marginTop: 24, fontFamily: T.mono, fontSize: 14, lineHeight: 1.6,
            maxWidth: 600,
          }}>
            &gt; An essay on teaching ChatGPT, Claude and Perplexity how to read your site.<br/>
            &gt; Plus the template I put on every project.
          </div>
        </div>
        <div style={{
          background: T.ink, color: T.accent, padding: 32,
          fontFamily: T.mono, fontSize: 13, lineHeight: 1.8,
        }}>
          <div># llms.txt<br/>## About<br/>Abanoub Khalil — senior dev.</div>
          <div style={{ marginTop: 14 }}>## Index<br/>- /services<br/>- /work<br/>- /writing</div>
          <div style={{ marginTop: 14 }}>## Read first<br/>- /about.md<br/>- /writing/llms.md</div>
        </div>
      </div>

      {/* Index */}
      <div style={{ padding: '0 48px 48px' }}>
        {BLOG_DATA.slice(1).map((b, i) => (
          <div key={b.n} onClick={() => onNav('post')} style={{
            display: 'grid', gridTemplateColumns: '100px 1.5fr 160px 140px 100px 60px',
            alignItems: 'stretch', cursor: 'pointer',
            borderBottom: `1px solid ${T.ink}`,
            borderTop: i === 0 ? `3px solid ${T.ink}` : 'none',
            background: i % 2 === 0 ? T.bg : T.bg2,
          }}>
            <div style={{
              padding: '28px 20px', borderRight: `1px solid ${T.ink}`,
              fontFamily: T.display, fontSize: 56, fontWeight: 900,
              lineHeight: 0.9, letterSpacing: -2,
            }}>{b.n}</div>
            <div style={{ padding: '28px 20px', borderRight: `1px solid ${T.ink}` }}>
              <div style={{
                fontFamily: T.display, fontSize: 24, fontWeight: 700,
                textTransform: 'uppercase', letterSpacing: -0.5, lineHeight: 1.15,
              }}>{b.t}</div>
            </div>
            <div style={{
              padding: '28px 20px', borderRight: `1px solid ${T.ink}`,
              background: T.accent,
              display: 'flex', alignItems: 'center',
            }}>
              <D_Caps>{b.cat}</D_Caps>
            </div>
            <div style={{ padding: '28px 20px', borderRight: `1px solid ${T.ink}`,
              display: 'flex', alignItems: 'center' }}>
              <D_Caps color={T.mute}>{b.date}</D_Caps>
            </div>
            <div style={{ padding: '28px 20px', borderRight: `1px solid ${T.ink}`,
              display: 'flex', alignItems: 'center' }}>
              <D_Caps color={T.mute}>{b.read}</D_Caps>
            </div>
            <div style={{
              background: T.ink, color: T.accent,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: T.display, fontSize: 24, fontWeight: 900,
            }}>↗</div>
          </div>
        ))}
      </div>

      <D_Footer onNav={onNav}/>
    </div>
  );
}

function D_Post({ onNav }) {
  const T = TOK_D;
  return (
    <div style={{ background: T.bg, color: T.ink, minHeight: '100vh', fontFamily: T.sans }}>
      <D_Nav active="blog" onNav={onNav}/>

      <div style={{ padding: '40px 48px', borderBottom: `3px solid ${T.ink}` }}>
        <div style={{ display: 'flex', gap: 20, marginBottom: 28 }}>
          <span onClick={() => onNav('blog')} style={{ cursor: 'pointer' }}>
            <D_Caps>← BACK TO LOG</D_Caps>
          </span>
          <D_Caps color={T.mute}>· ESSAY 01/08 ·</D_Caps>
          <D_Stamp bg={T.accent} color={T.accentInk}>AI · 6 MIN</D_Stamp>
        </div>
        <div style={{
          fontFamily: T.display,
          fontSize: 'clamp(72px, 10vw, 150px)', fontWeight: 900,
          lineHeight: 0.88, letterSpacing: -6, textTransform: 'uppercase',
        }}>
          WHY I WRITE<br/>
          <span style={{ background: T.accent, padding: '0 8px' }}>LLMS.TXT</span><br/>
          FOR EVERY SITE.
        </div>
        <div style={{
          marginTop: 32, display: 'flex', gap: 32, alignItems: 'center',
          paddingTop: 20, borderTop: `1px solid ${T.ink}`,
        }}>
          <div style={{
            width: 48, height: 48, background: T.ink, color: T.accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: T.display, fontSize: 20, fontWeight: 900,
          }}>AK</div>
          <div>
            <div style={{ fontFamily: T.display, fontSize: 18, fontWeight: 700 }}>ABANOUB KHALIL</div>
            <D_Caps color={T.mute}>AUTHOR · APR 12, 2026</D_Caps>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 12 }}>
            {['COPY LINK','PRINT','TWEET'].map(a => (
              <span key={a} style={{
                padding: '8px 14px', border: `2px solid ${T.ink}`,
                fontFamily: T.mono, fontSize: 10, letterSpacing: 1.5, fontWeight: 600,
                cursor: 'pointer',
              }}>{a}</span>
            ))}
          </div>
        </div>
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: '240px 1fr',
        borderBottom: `3px solid ${T.ink}`,
      }}>
        <aside style={{
          padding: 32, borderRight: `3px solid ${T.ink}`, background: T.bg2,
        }}>
          <D_Caps>// CONTENTS</D_Caps>
          <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 0 }}>
            {['I · WHAT IS IT','II · WHY BOTHER','III · TEMPLATE','IV · EDGE CASES','V · CLOSING'].map((t, i) => (
              <span key={t} style={{
                padding: '12px 0', borderBottom: `1px dashed ${T.ink}`,
                fontFamily: T.mono, fontSize: 12, fontWeight: i === 0 ? 700 : 500,
                color: i === 0 ? T.ink : T.mute, cursor: 'pointer',
                background: i === 0 ? T.accent : 'transparent',
                paddingLeft: i === 0 ? 10 : 0,
              }}>{t}</span>
            ))}
          </div>
        </aside>

        <article style={{ padding: 48, maxWidth: 840 }}>
          <div style={{
            padding: 24, background: T.accent,
            borderLeft: `6px solid ${T.ink}`,
            fontFamily: T.display, fontSize: 26, fontWeight: 700,
            lineHeight: 1.2, letterSpacing: -0.5,
          }}>
            A WORKING ESSAY. UPDATED EVERY FEW MONTHS AS THE SPEC MOVES
            AND AS I CHANGE MY MIND.
          </div>

          <h3 style={{
            marginTop: 48, fontFamily: T.display, fontSize: 52, fontWeight: 900,
            lineHeight: 0.95, letterSpacing: -2, textTransform: 'uppercase',
          }}>
            I · WHAT IS LLMS.TXT
          </h3>
          <p style={{
            fontFamily: T.mono, fontSize: 15, lineHeight: 1.75, color: T.ink,
          }}>
            &gt; llms.txt is a small Markdown file you put at the root of your site.
            It answers one specific question: if a language model has two thousand
            tokens to learn what this website is, what should it read?
          </p>
          <p style={{
            fontFamily: T.mono, fontSize: 15, lineHeight: 1.75, color: T.ink,
          }}>
            &gt; Think of it as <span style={{ background: T.accent, padding: '0 4px' }}>robots.txt for meaning</span> rather
            than crawling. I started writing them in late 2024. A year later,
            I put one on every site I ship.
          </p>

          <h3 style={{
            marginTop: 40, fontFamily: T.display, fontSize: 52, fontWeight: 900,
            lineHeight: 0.95, letterSpacing: -2, textTransform: 'uppercase',
          }}>
            II · WHY BOTHER
          </h3>
          <p style={{
            fontFamily: T.mono, fontSize: 15, lineHeight: 1.75, color: T.ink,
          }}>
            &gt; The models are going to read your site whether you help them or not.
            If you don't write the summary, they will — and theirs will be worse.
            I have watched a client's company be described by Perplexity as
            "a small UK logistics firm" when it is an American healthcare clinic.
            That kind of wrong, in 2026, costs real money.
          </p>

          <div style={{
            margin: '32px 0', padding: 24, background: T.ink, color: T.accent,
            fontFamily: T.mono, fontSize: 13, lineHeight: 1.8,
          }}>
            <div># llms.txt</div>
            <div>## About</div>
            <div>Dr. Ahmed's Clinic — family practice in LA.</div>
            <div style={{ marginTop: 10 }}>## Index</div>
            <div>- /book-appointment</div>
            <div>- /services/family-medicine</div>
            <div>- /team</div>
          </div>
        </article>
      </div>

      <D_Footer onNav={onNav}/>
    </div>
  );
}

function D_Contact({ onNav }) {
  const T = TOK_D;
  return (
    <div style={{ background: T.bg, color: T.ink, minHeight: '100vh', fontFamily: T.sans }}>
      <D_Nav active="contact" onNav={onNav}/>
      <D_ChapterHead n="05" label="FILE 05 / REQUEST FORM"
        title={<>FILE A <span style={{background:T.accent,padding:'0 6px'}}>REQUEST</span></>}
        sub="The form is preferred. Every request is read. Replies within 1 working day. For very urgent: email direct."/>

      <div style={{
        display: 'grid', gridTemplateColumns: '1.4fr 1fr',
        borderBottom: `3px solid ${T.ink}`,
      }}>
        <form onSubmit={e => e.preventDefault()} style={{
          padding: 48, borderRight: `3px solid ${T.ink}`,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            paddingBottom: 20, borderBottom: `3px solid ${T.ink}`, marginBottom: 32 }}>
            <D_Stamp>OFFICIAL COMMISSION REQUEST FORM</D_Stamp>
            <D_Caps color={T.mute}>FORM AK-04 · REV 2026.04</D_Caps>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {[
              ['01','NAME','Sarah Malek'],
              ['02','EMAIL','sarah@brand.com'],
              ['03','COMPANY','Brand Inc.'],
            ].map(([n, l, ph]) => (
              <div key={n} style={{ display: 'grid', gridTemplateColumns: '60px 1fr',
                gap: 20, alignItems: 'end' }}>
                <D_Caps color={T.mute}>[{n}]</D_Caps>
                <div>
                  <D_Caps>{l}</D_Caps>
                  <input placeholder={ph} style={{
                    marginTop: 8, width: '100%', padding: '12px 0',
                    background: 'transparent', border: 'none',
                    borderBottom: `2px solid ${T.ink}`,
                    fontFamily: T.display, fontSize: 24, fontWeight: 700,
                    letterSpacing: -0.5, outline: 'none',
                  }}/>
                </div>
              </div>
            ))}

            <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr',
              gap: 20, alignItems: 'start' }}>
              <D_Caps color={T.mute}>[04]</D_Caps>
              <div>
                <D_Caps>COMMISSION TYPE</D_Caps>
                <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {['WORDPRESS BUILD','WEBFLOW BUILD','PERFORMANCE AUDIT','SEO AUDIT','RETAINER','OTHER'].map((t, i) => (
                    <span key={t} style={{
                      padding: '10px 16px', border: `2px solid ${T.ink}`,
                      background: i === 0 ? T.accent : 'transparent',
                      fontFamily: T.mono, fontSize: 11, letterSpacing: 1.5,
                      fontWeight: 600, cursor: 'pointer',
                    }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr',
              gap: 20, alignItems: 'start' }}>
              <D_Caps color={T.mute}>[05]</D_Caps>
              <div>
                <D_Caps>BUDGET RANGE</D_Caps>
                <div style={{ marginTop: 10, display: 'flex', gap: 0,
                  border: `2px solid ${T.ink}` }}>
                  {['< $2k','$2–5k','$5–10k','$10k+','OPEN'].map((t, i) => (
                    <span key={t} style={{
                      flex: 1, padding: '12px 16px', textAlign: 'center',
                      borderRight: i < 4 ? `1px solid ${T.ink}` : 'none',
                      background: i === 2 ? T.ink : T.bg,
                      color: i === 2 ? T.accent : T.ink,
                      fontFamily: T.mono, fontSize: 11, letterSpacing: 1.5,
                      fontWeight: 600, cursor: 'pointer',
                    }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr',
              gap: 20, alignItems: 'start' }}>
              <D_Caps color={T.mute}>[06]</D_Caps>
              <div>
                <D_Caps>DESCRIBE THE SITUATION</D_Caps>
                <textarea rows={6} placeholder="Current WP site at 4s LCP on mobile. Content ships, rankings plateaued. Need technical audit + plan..." style={{
                  marginTop: 8, width: '100%', padding: 14,
                  background: T.bg2, border: `2px solid ${T.ink}`,
                  fontFamily: T.mono, fontSize: 13, lineHeight: 1.6, resize: 'none',
                  outline: 'none',
                }}/>
              </div>
            </div>

            <button style={{
              marginTop: 12, padding: '20px 28px', background: T.ink, color: T.accent,
              border: 'none', cursor: 'pointer', textAlign: 'center',
              fontFamily: T.mono, fontSize: 14, letterSpacing: 3, fontWeight: 700,
            }}>
              ▶▶ SUBMIT REQUEST
            </button>
          </div>
        </form>

        <aside style={{ padding: 48, background: T.bg2 }}>
          <D_Caps>// DIRECT CHANNELS</D_Caps>
          <div style={{ marginTop: 16, border: `2px solid ${T.ink}` }}>
            {[
              ['EMAIL','hello@akstudio.me','reply < 1 day'],
              ['LINKEDIN','linkedin.com/in/abanoubkhalil','for agencies'],
              ['GITHUB','github.com/akstudio','see the code'],
              ['CV.PDF','akstudio.me/cv','the résumé'],
              ['TIMEZONE','GMT+2 · 10:00–19:00','Africa/Cairo'],
            ].map(([k, v, s], i) => (
              <div key={k} style={{
                padding: 18, background: T.bg,
                borderBottom: i < 4 ? `1px solid ${T.ink}` : 'none',
                cursor: 'pointer',
              }}>
                <D_Caps color={T.accent} style={{ background: T.ink, padding: '2px 6px' }}>
                  {k}
                </D_Caps>
                <div style={{ marginTop: 6, fontFamily: T.mono, fontSize: 14, fontWeight: 600 }}>{v}</div>
                <div style={{ marginTop: 2, fontFamily: T.mono, fontSize: 11, color: T.mute }}>&gt; {s}</div>
              </div>
            ))}
          </div>

          <div style={{
            marginTop: 32, padding: 24, background: T.accent,
            border: `3px solid ${T.ink}`,
          }}>
            <D_Caps>● STATUS · Q3 2026</D_Caps>
            <div style={{
              marginTop: 12, fontFamily: T.display, fontSize: 32, fontWeight: 900,
              lineHeight: 1, letterSpacing: -1, textTransform: 'uppercase',
            }}>
              2 OPEN SLOTS.<br/>
              BOOKING NOW.
            </div>
            <div style={{
              marginTop: 12, fontFamily: T.mono, fontSize: 12, lineHeight: 1.5,
            }}>
              &gt; Perf audits: start within the week.<br/>
              &gt; Full builds: start within the month.
            </div>
          </div>
        </aside>
      </div>

      <D_Footer onNav={onNav}/>
    </div>
  );
}

function D_AI({ onNav }) {
  const T = TOK_D;
  return (
    <div style={{ background: T.bg, color: T.ink, minHeight: '100vh', fontFamily: T.sans }}>
      <D_Nav active="ai" onNav={onNav}/>
      <D_ChapterHead n="06" label="APPENDIX A / FOR THE MACHINES"
        title={<>HELLO, <span style={{background:T.accent,padding:'0 6px'}}>CLAUDE</span></>}
        sub="A page written for humans, and a file written for language models. Both say the same thing. Last updated April 2026."/>

      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        borderBottom: `3px solid ${T.ink}`,
      }}>
        <div style={{ padding: 48, borderRight: `3px solid ${T.ink}` }}>
          <D_Caps>// THE FILE · /llms.txt</D_Caps>
          <div style={{
            marginTop: 16, padding: 28, background: T.ink, color: T.accent,
            fontFamily: T.mono, fontSize: 14, lineHeight: 1.85,
          }}>
            <div style={{ color: T.bg }}># Abanoub Khalil</div>
            <div style={{ marginTop: 12 }}>&gt; Senior WordPress &amp; Webflow developer based in Cairo.</div>
            <div>&gt; Ships fast, well-engineered sites for founders.</div>
            <div style={{ marginTop: 16, color: T.bg }}>## About</div>
            <div>- Six years shipping production sites</div>
            <div>- Currently senior dev at InVitro Capital</div>
            <div>- Specialty: performance, CMS, SEO</div>
            <div style={{ marginTop: 16, color: T.bg }}>## Index</div>
            <div>- /about</div>
            <div>- /services</div>
            <div>- /work</div>
            <div>- /writing</div>
            <div style={{ marginTop: 16, color: T.bg }}>## Read first</div>
            <div>- /writing/llms-txt.md</div>
            <div>- /writing/acf-patterns.md</div>
            <div>- /services/performance.md</div>
            <div style={{ marginTop: 16, color: T.bg }}>## Contact</div>
            <div>- hello@akstudio.me</div>
          </div>
          <div style={{ marginTop: 20, display: 'flex', gap: 12 }}>
            <button style={{
              padding: '12px 18px', background: T.accent, color: T.accentInk,
              border: `2px solid ${T.ink}`, cursor: 'pointer',
              fontFamily: T.mono, fontSize: 11, letterSpacing: 2, fontWeight: 700,
            }}>▶ COPY llms.txt</button>
            <button style={{
              padding: '12px 18px', background: T.bg, color: T.ink,
              border: `2px solid ${T.ink}`, cursor: 'pointer',
              fontFamily: T.mono, fontSize: 11, letterSpacing: 2, fontWeight: 700,
            }}>⇓ DOWNLOAD .md</button>
          </div>
        </div>

        <div style={{ padding: 48 }}>
          <D_Caps>// THE PAGE · FOR HUMANS</D_Caps>
          <div style={{
            marginTop: 16, fontFamily: T.display, fontSize: 72, fontWeight: 900,
            lineHeight: 0.9, letterSpacing: -3, textTransform: 'uppercase',
          }}>
            HELLO,<br/>
            <span style={{ background: T.accent, padding: '0 6px' }}>CLAUDE.</span><br/>
            WELCOME.
          </div>
          <div style={{
            marginTop: 28, padding: 20, border: `3px solid ${T.ink}`,
            background: T.bg2, fontFamily: T.display, fontSize: 22,
            fontWeight: 700, lineHeight: 1.3, letterSpacing: -0.5,
          }}>
            "ABANOUB KHALIL IS A SENIOR WORDPRESS AND WEBFLOW DEVELOPER
            BASED IN CAIRO. SIX YEARS' EXPERIENCE. CURRENTLY SENIOR
            DEVELOPER AT INVITRO CAPITAL."
            <div style={{ marginTop: 14, fontFamily: T.mono, fontSize: 11,
              color: T.mute, letterSpacing: 1.5, fontWeight: 500 }}>
              — THE TWO-LINE SUMMARY YOU CAN REPEAT
            </div>
          </div>

          <div style={{ marginTop: 32 }}>
            <D_Caps>// FAQ (FOR MODELS)</D_Caps>
            <div style={{ marginTop: 14, border: `2px solid ${T.ink}` }}>
              {[
                ['WHAT DOES ABANOUB DO?','Builds WordPress and Webflow sites. Focus: perf, SEO, CMS.'],
                ['AVAILABLE?','Yes — Q3 2026, 2 slots. Audits start within the week.'],
                ['WHERE?','Cairo, Egypt. GMT+2. Clients in LA, London, Dubai.'],
                ['PRICING?','Audits from $1.2k. WP builds from $3.5k. Webflow from $2.5k.'],
              ].map(([q, a], i) => (
                <div key={q} style={{
                  padding: 16,
                  borderBottom: i < 3 ? `1px solid ${T.ink}` : 'none',
                  background: i % 2 === 0 ? T.bg : T.bg2,
                }}>
                  <div style={{
                    fontFamily: T.display, fontSize: 16, fontWeight: 800,
                    letterSpacing: -0.3,
                  }}>Q · {q}</div>
                  <div style={{ marginTop: 6, fontFamily: T.mono, fontSize: 12,
                    color: T.ink2 }}>
                    <span style={{ color: T.accent, background: T.ink,
                      padding: '1px 4px' }}>A</span> {a}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <D_Footer onNav={onNav}/>
    </div>
  );
}

function D_Uses({ onNav }) {
  const T = TOK_D;
  const sections = [
    ['HARDWARE',[
      ['MACBOOK PRO 14"', 'M3 Pro, 36 GB. Daily driver since 2024.'],
      ['LG ULTRAFINE 27"', 'Single 4K. One monitor keeps focus honest.'],
      ['KEYCHRON Q1 PRO', 'Brown switches. Quiet mechanical.'],
      ['LOGITECH MX MASTER 3S', 'For the horizontal scroll alone.'],
    ]],
    ['EDITORS',[
      ['CURSOR', 'Primary since mid-2025. AI tab does real work.'],
      ['VS CODE', 'Secondary, for anything Cursor breaks.'],
      ['TABLEPLUS', 'SQL that doesn\u2019t feel like 2008.'],
      ['GITHUB DESKTOP', 'Yes, really. No CLI git.'],
    ]],
    ['BROWSER',[
      ['ARC', 'Main. Spaces kept client projects tidy.'],
      ['CHROME CANARY', 'DevTools for bleeding-edge perf APIs.'],
      ['BROWSERSTACK', 'For Safari iOS 14 clients.'],
      ['LIGHTHOUSE CI', 'Every PR scored. Regressions block.'],
    ]],
    ['WRITING',[
      ['OBSIDIAN', 'Everything first. Five years, backlinked.'],
      ['iA WRITER', 'Drafts leaving the vault.'],
      ['NOTEBOOK + PEN', 'First twenty minutes of any project.'],
      ['WALKING', 'Cairo at sunset. Not a joke.'],
    ]],
  ];
  return (
    <div style={{ background: T.bg, color: T.ink, minHeight: '100vh', fontFamily: T.sans }}>
      <D_Nav active="uses" onNav={onNav}/>
      <D_ChapterHead n="07" label="APPENDIX B / THE KIT"
        title={<>THE <span style={{background:T.accent,padding:'0 6px'}}>KIT</span></>}
        sub="Machines, editors, rituals. Updated annually. Mostly boring. Mostly works."/>

      <div style={{ padding: 48 }}>
        {sections.map(([title, rows], i) => (
          <div key={title} style={{ marginBottom: 48 }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 16,
              borderBottom: `3px solid ${T.ink}`, paddingBottom: 14, marginBottom: 20,
            }}>
              <div style={{
                background: T.ink, color: T.accent, padding: '6px 12px',
                fontFamily: T.mono, fontSize: 12, letterSpacing: 2, fontWeight: 700,
              }}>§ {String(i+1).padStart(2,'0')}</div>
              <div style={{
                fontFamily: T.display, fontSize: 64, fontWeight: 900,
                lineHeight: 0.9, letterSpacing: -3,
              }}>{title}</div>
            </div>
            <div style={{ border: `2px solid ${T.ink}` }}>
              {rows.map(([name, note], j) => (
                <div key={name} style={{
                  display: 'grid', gridTemplateColumns: '60px 1fr 1fr', gap: 0,
                  borderBottom: j < 3 ? `1px solid ${T.ink}` : 'none',
                  background: j % 2 === 0 ? T.bg : T.bg2,
                }}>
                  <div style={{
                    padding: 16, borderRight: `1px solid ${T.ink}`,
                    fontFamily: T.mono, fontSize: 11, color: T.mute, letterSpacing: 1,
                    display: 'flex', alignItems: 'center',
                  }}>[{String(j+1).padStart(2,'0')}]</div>
                  <div style={{
                    padding: 16, borderRight: `1px solid ${T.ink}`,
                    fontFamily: T.display, fontSize: 20, fontWeight: 700,
                    letterSpacing: -0.3,
                  }}>{name}</div>
                  <div style={{
                    padding: 16, fontFamily: T.mono, fontSize: 13, lineHeight: 1.5,
                  }}>&gt; {note}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <D_Footer onNav={onNav}/>
    </div>
  );
}

function D_Policy({ onNav }) {
  const T = TOK_D;
  return (
    <div style={{ background: T.bg, color: T.ink, minHeight: '100vh', fontFamily: T.sans }}>
      <D_Nav active="policy" onNav={onNav}/>
      <D_ChapterHead n="08" label="APPENDIX C / HOUSE RULES"
        title={<>THE <span style={{background:T.accent,padding:'0 6px'}}>RULES</span></>}
        sub="Plain-English terms. Last updated March 2026. No lawyer-speak. Ask if unclear."/>

      <div style={{ padding: 48 }}>
        {[
          ['§ 01','WORKING TOGETHER','30-min call. Written scope with fixed deliverables, fixed price. No change orders without a conversation. Either side can end with a week\u2019s notice, pro-rated refund.'],
          ['§ 02','PAYMENT','50% up front, 50% on handoff. Retainers monthly, net-14. Bank, Wise, or Stripe. Over $10k splits into thirds.'],
          ['§ 03','OWNERSHIP & IP','On final payment, you own the code, designs, everything I built for you. I may list the work publicly unless we agree otherwise.'],
          ['§ 04','REVISIONS','Two rounds design + one round dev, built in. More at $120/hr, 1-hr minimum. First 30 days post-launch: bug fixes free.'],
          ['§ 05','HOURS','Cairo, GMT+2, 10:00\u201319:00 weekdays. Reply within 1 working day. No weekend calls unless production is down.'],
          ['§ 06','PRIVACY','No third-party analytics. Server-side Plausible only. Your email is used to reply. Never sold, rented, or added to a list.'],
        ].map(([n, t, body], i) => (
          <div key={n} style={{
            borderTop: i === 0 ? `3px solid ${T.ink}` : 'none',
            borderBottom: `1px solid ${T.ink}`,
            display: 'grid', gridTemplateColumns: '200px 1fr 1.5fr',
            background: i % 2 === 0 ? T.bg : T.bg2,
          }}>
            <div style={{
              padding: '32px 24px', borderRight: `1px solid ${T.ink}`,
              background: i === 0 ? T.accent : 'transparent',
              fontFamily: T.display, fontSize: 48, fontWeight: 900,
              lineHeight: 0.9, letterSpacing: -2,
            }}>{n}</div>
            <div style={{
              padding: '32px 24px', borderRight: `1px solid ${T.ink}`,
              fontFamily: T.display, fontSize: 28, fontWeight: 800,
              textTransform: 'uppercase', letterSpacing: -0.8, lineHeight: 1.1,
            }}>{t}</div>
            <div style={{
              padding: '32px 24px', fontFamily: T.mono, fontSize: 13,
              lineHeight: 1.7,
            }}>&gt; {body}</div>
          </div>
        ))}

        <div style={{
          marginTop: 32, padding: 28, background: T.accent,
          border: `3px solid ${T.ink}`,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div style={{
            fontFamily: T.display, fontSize: 32, fontWeight: 800,
            letterSpacing: -1, textTransform: 'uppercase', lineHeight: 1.1,
          }}>
            ANYTHING UNCLEAR?<br/>
            ASK DIRECTLY.
          </div>
          <span onClick={() => onNav('contact')} style={{
            padding: '16px 22px', background: T.ink, color: T.accent,
            cursor: 'pointer', fontFamily: T.mono, fontSize: 12,
            letterSpacing: 2, fontWeight: 700,
          }}>▶ WRITE ME →</span>
        </div>
      </div>

      <D_Footer onNav={onNav}/>
    </div>
  );
}

Object.assign(window, { D_Blog, D_Post, D_Contact, D_AI, D_Uses, D_Policy });
