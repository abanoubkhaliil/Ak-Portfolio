// Direction D — "Brutalist Terminal"
// Black & white, signal-yellow accent, heavy rules, oversized numerals,
// dense paperwork aesthetic. All pages in one file.

const TOK_D = {
  bg: '#FFFFFF',
  bg2: '#F2F2F0',
  ink: '#000000',
  ink2: '#1A1A1A',
  mute: '#6B6B6B',
  line: '#000000',
  accent: '#FFD400',     // signal yellow
  accentInk: '#111111',  // text on yellow
  warn: '#FF3B00',
  sans: '"Neue Haas Grotesk", "Helvetica Neue", Helvetica, Arial, sans-serif',
  display: '"PP Neue Montreal", "Helvetica Neue", Helvetica, Arial, sans-serif',
  mono: '"IBM Plex Mono", "JetBrains Mono", ui-monospace, Menlo, monospace',
};

// ── primitives ──────────────────────────────────────────────
function D_Stamp({ children, bg, color, style }) {
  const T = TOK_D;
  return (
    <span style={{
      display: 'inline-block', padding: '4px 10px',
      background: bg || T.ink, color: color || T.bg,
      fontFamily: T.mono, fontSize: 10, letterSpacing: 2,
      textTransform: 'uppercase', fontWeight: 600,
      ...style,
    }}>{children}</span>
  );
}

function D_Caps({ children, color, style }) {
  const T = TOK_D;
  return (
    <span style={{
      fontFamily: T.mono, fontSize: 11, letterSpacing: 2,
      textTransform: 'uppercase', color: color || T.ink, fontWeight: 500,
      ...style,
    }}>{children}</span>
  );
}

function D_Section({ n, label, children }) {
  const T = TOK_D;
  return (
    <div style={{ borderTop: `3px solid ${T.ink}`, padding: '48px 48px 72px' }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: 32,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{
            background: T.ink, color: T.bg, padding: '6px 12px',
            fontFamily: T.mono, fontSize: 12, letterSpacing: 2,
            fontWeight: 700,
          }}>█ {n}</div>
          <D_Caps>{label}</D_Caps>
        </div>
        <D_Caps color={T.mute}>·────── //</D_Caps>
      </div>
      {children}
    </div>
  );
}

function D_Nav({ active, onNav }) {
  const T = TOK_D;
  const items = [
    ['01','about'],['02','services'],['03','work'],
    ['04','blog'],['05','contact'],
  ];
  return (
    <div style={{
      borderBottom: `3px solid ${T.ink}`, background: T.bg,
      position: 'sticky', top: 0, zIndex: 10,
    }}>
      {/* Marquee strip */}
      <div style={{
        background: T.ink, color: T.accent, padding: '8px 0',
        overflow: 'hidden', whiteSpace: 'nowrap',
        fontFamily: T.mono, fontSize: 11, letterSpacing: 2, fontWeight: 500,
      }}>
        <div style={{ display: 'inline-block',
          animation: 'dMarquee 40s linear infinite' }}>
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i}>
              ✦ CURRENTLY ACCEPTING COMMISSIONS — Q3 2026 · 02 OPEN SLOTS · WORDPRESS + WEBFLOW + PERFORMANCE · REPLY WITHIN 1 DAY · CAIRO → ANYWHERE ·{'  '}
            </span>
          ))}
        </div>
      </div>
      <style>{`@keyframes dMarquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }`}</style>

      <div style={{
        display: 'grid', gridTemplateColumns: '1fr auto 1fr',
        alignItems: 'stretch',
      }}>
        {/* Left: logomark */}
        <div onClick={() => onNav('home')} style={{
          padding: '18px 24px', display: 'flex', alignItems: 'center', gap: 14,
          borderRight: `3px solid ${T.ink}`, cursor: 'pointer',
        }}>
          <div style={{
            width: 46, height: 46, background: T.ink, color: T.accent,
            fontFamily: T.display, fontSize: 24, fontWeight: 900,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            letterSpacing: -1,
          }}>AK</div>
          <div>
            <div style={{
              fontFamily: T.display, fontSize: 20, fontWeight: 700,
              lineHeight: 1, letterSpacing: -0.5,
            }}>Abanoub Khalil <span style={{
              background: T.accent, padding: '0 4px', fontSize: 11,
              fontFamily: T.mono, letterSpacing: 1, fontWeight: 500,
              verticalAlign: 'middle',
            }}>DEV</span></div>
            <div style={{
              marginTop: 3, fontFamily: T.mono, fontSize: 10, letterSpacing: 1.5,
              color: T.mute, textTransform: 'uppercase',
            }}>Senior · WP + Webflow · Est. 2019</div>
          </div>
        </div>

        {/* Middle: nav items */}
        <div style={{ display: 'flex' }}>
          {items.map(([n, p]) => (
            <div key={p} onClick={() => onNav(p)} style={{
              padding: '18px 24px', cursor: 'pointer',
              borderRight: `1px solid ${T.ink}`,
              background: active === p ? T.accent : T.bg,
              display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
              justifyContent: 'center', minWidth: 120,
            }}>
              <span style={{
                fontFamily: T.mono, fontSize: 10, letterSpacing: 1.5,
                color: active === p ? T.accentInk : T.mute,
              }}>[{n}]</span>
              <span style={{
                marginTop: 2, fontFamily: T.display, fontSize: 18, fontWeight: 700,
                textTransform: 'uppercase', letterSpacing: -0.3,
              }}>{p}</span>
            </div>
          ))}
        </div>

        {/* Right: CTA */}
        <div onClick={() => onNav('contact')} style={{
          padding: '18px 24px', background: T.ink, color: T.bg,
          display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
          gap: 12, cursor: 'pointer', borderLeft: `3px solid ${T.ink}`,
        }}>
          <span style={{
            width: 10, height: 10, background: T.accent,
            animation: 'dPulse 1.6s ease-in-out infinite',
          }}/>
          <span style={{
            fontFamily: T.mono, fontSize: 11, letterSpacing: 2, fontWeight: 600,
          }}>COMMISSION ↗</span>
        </div>
        <style>{`@keyframes dPulse { 0%,100%{opacity:1} 50%{opacity:0.3} }`}</style>
      </div>
    </div>
  );
}

function D_Footer({ onNav }) {
  const T = TOK_D;
  return (
    <div style={{ borderTop: `3px solid ${T.ink}`, background: T.ink, color: T.bg }}>
      {/* Enormous wordmark */}
      <div style={{
        padding: '40px 24px 20px',
        fontFamily: T.display, fontSize: 'clamp(120px, 18vw, 280px)',
        fontWeight: 900, lineHeight: 0.85, letterSpacing: -8,
        textTransform: 'uppercase', color: T.bg,
      }}>
        ABANOUB <span style={{
          color: T.accent, WebkitTextStroke: `2px ${T.accent}`,
        }}>KHALIL.</span>
      </div>

      <div style={{ padding: '32px 24px', borderTop: `1px solid ${T.bg}`,
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 32 }}>
        {[
          { t: '[PAGES]', l: ['home','about','services','work'] },
          { t: '[READING]', l: ['blog','ai','uses','policy'] },
          { t: '[CONNECT]', l: ['email','linkedin','github','cv'] },
          { t: '[SIGNAL]', l: ['q3-2026-available','2-open-slots','reply-within-1d','cairo-gmt+2'] },
        ].map(col => (
          <div key={col.t}>
            <div style={{
              fontFamily: T.mono, fontSize: 10, letterSpacing: 2,
              color: T.accent, marginBottom: 14, fontWeight: 600,
            }}>{col.t}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {col.l.map(x => (
                <span key={x} onClick={() => PAGES.find(p => p.id === x) && onNav(x)}
                  style={{
                    fontFamily: T.mono, fontSize: 13, color: T.bg,
                    cursor: col.t === '[SIGNAL]' ? 'default' : 'pointer',
                  }}>
                  <span style={{ color: T.mute }}>├─ </span>{x}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{
        padding: '14px 24px', borderTop: `1px solid ${T.bg}`,
        display: 'flex', justifyContent: 'space-between',
        fontFamily: T.mono, fontSize: 10, letterSpacing: 1.5,
      }}>
        <span>© 2026 A.K. / ALL RIGHTS RESERVED / SOME WRONGS UNSETTLED</span>
        <span style={{ color: T.accent }}>● BUILD 26.04 ● UPTIME 99.97%</span>
        <span>AKSTUDIO.ME</span>
      </div>
    </div>
  );
}

// ── big reusable title plate ────────────────────────────────
function D_ChapterHead({ n, label, title, sub }) {
  const T = TOK_D;
  return (
    <div style={{
      background: T.bg, padding: '48px 48px 40px',
      borderBottom: `3px solid ${T.ink}`,
      display: 'grid', gridTemplateColumns: '200px 1fr', gap: 40,
    }}>
      <div>
        <div style={{
          fontFamily: T.display, fontSize: 160, fontWeight: 900,
          lineHeight: 0.85, letterSpacing: -8, color: T.ink,
        }}>{n}</div>
        <D_Stamp bg={T.accent} color={T.accentInk} style={{ marginTop: 10 }}>
          {label}
        </D_Stamp>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column',
        justifyContent: 'space-between' }}>
        <div style={{
          fontFamily: T.display, fontSize: 'clamp(80px, 10vw, 160px)',
          fontWeight: 900, lineHeight: 0.88, letterSpacing: -6,
          textTransform: 'uppercase', color: T.ink,
        }}>{title}</div>
        <div style={{
          marginTop: 24, fontFamily: T.mono, fontSize: 14, lineHeight: 1.55,
          color: T.ink, maxWidth: 600, borderLeft: `3px solid ${T.accent}`,
          paddingLeft: 16,
        }}>{sub}</div>
      </div>
    </div>
  );
}

// ── HOME ────────────────────────────────────────────────────
function D_Home({ onNav }) {
  const T = TOK_D;
  return (
    <div style={{ background: T.bg, color: T.ink, minHeight: '100vh', fontFamily: T.sans }}>
      <D_Nav active="home" onNav={onNav}/>

      {/* HERO */}
      <div style={{ borderBottom: `3px solid ${T.ink}`, padding: 0 }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 380px',
        }}>
          <div style={{ padding: '48px 48px 40px' }}>
            <D_Stamp bg={T.accent} color={T.accentInk}>FILE № 004 · BRUTALIST EDITION</D_Stamp>
            <div style={{
              marginTop: 28,
              fontFamily: T.display, fontSize: 'clamp(120px, 16vw, 260px)',
              fontWeight: 900, lineHeight: 0.82, letterSpacing: -10,
              textTransform: 'uppercase',
            }}>
              BUILDS<br/>
              <span style={{
                background: T.accent, padding: '0 8px',
                display: 'inline-block', lineHeight: 0.95,
              }}>WEBSITES</span><br/>
              THAT <span style={{ textDecoration: `underline ${T.accent}`,
                textDecorationThickness: 10, textUnderlineOffset: 8 }}>WORK</span>.
            </div>
            <div style={{
              marginTop: 28, fontFamily: T.mono, fontSize: 16, lineHeight: 1.6,
              maxWidth: 600,
            }}>
              &gt; Senior WordPress &amp; Webflow developer.<br/>
              &gt; Based in Cairo, Egypt. Ships worldwide.<br/>
              &gt; Six years. Forty-plus sites. Zero page builders.
            </div>
          </div>

          {/* Spec sheet */}
          <div style={{
            borderLeft: `3px solid ${T.ink}`, background: T.bg2,
            display: 'flex', flexDirection: 'column',
          }}>
            {[
              ['[FILE]', 'AK-004-MONO-2026'],
              ['[ROLE]', 'SENIOR DEVELOPER'],
              ['[STACK]', 'WP · ACF · WEBFLOW · PHP'],
              ['[LOCATION]', 'CAIRO.EG / GMT+2'],
              ['[STATUS]', '▓▓▓▓░ AVAILABLE Q3 2026'],
              ['[SITES]', '40+ SHIPPED'],
              ['[LCP AVG]', '1.6s MOBILE'],
              ['[CLIENT]', 'INVITRO CAPITAL · SR'],
            ].map(([k, v], i) => (
              <div key={k} style={{
                padding: '18px 20px',
                borderBottom: i < 7 ? `1px solid ${T.ink}` : 'none',
                display: 'grid', gridTemplateColumns: '110px 1fr', gap: 12,
              }}>
                <span style={{
                  fontFamily: T.mono, fontSize: 11, fontWeight: 600, color: T.mute,
                  letterSpacing: 1.5,
                }}>{k}</span>
                <span style={{
                  fontFamily: T.mono, fontSize: 13, fontWeight: 600, letterSpacing: 0.5,
                }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SELECTED WORK */}
      <D_Section n="01" label="SELECTED WORK / SEE INDEX FOR FULL SET">
        <div style={{ border: `3px solid ${T.ink}`, background: T.bg2 }}>
          {WORK_DATA.slice(0, 6).map((w, i) => (
            <div key={w.n} onClick={() => onNav('work')} style={{
              display: 'grid', gridTemplateColumns: '80px 1.5fr 1fr 120px 120px 180px 60px',
              gap: 0, alignItems: 'stretch', cursor: 'pointer',
              borderBottom: i < 5 ? `1px solid ${T.ink}` : 'none',
              background: i % 2 === 0 ? T.bg : T.bg2,
            }}>
              <div style={{
                padding: 24, borderRight: `1px solid ${T.ink}`,
                fontFamily: T.display, fontSize: 48, fontWeight: 900,
                lineHeight: 1, letterSpacing: -2,
              }}>{w.n}</div>
              <div style={{ padding: 24, borderRight: `1px solid ${T.ink}` }}>
                <div style={{
                  fontFamily: T.display, fontSize: 28, fontWeight: 800,
                  letterSpacing: -0.8, textTransform: 'uppercase',
                }}>{w.p}</div>
                <div style={{ marginTop: 6, fontFamily: T.mono, fontSize: 11,
                  color: T.mute, letterSpacing: 1 }}>&gt; {w.s}</div>
              </div>
              <div style={{ padding: 24, borderRight: `1px solid ${T.ink}` }}>
                <D_Caps color={T.mute}>[ROLE]</D_Caps>
                <div style={{ marginTop: 6, fontFamily: T.mono, fontSize: 13 }}>{w.r}</div>
              </div>
              <div style={{ padding: 24, borderRight: `1px solid ${T.ink}` }}>
                <D_Caps color={T.mute}>[LCP]</D_Caps>
                <div style={{ marginTop: 2, fontFamily: T.display, fontSize: 24,
                  fontWeight: 800, letterSpacing: -0.5 }}>{w.l}</div>
              </div>
              <div style={{ padding: 24, borderRight: `1px solid ${T.ink}` }}>
                <D_Caps color={T.mute}>[YEAR]</D_Caps>
                <div style={{ marginTop: 2, fontFamily: T.display, fontSize: 24,
                  fontWeight: 800, letterSpacing: -0.5 }}>{w.y}</div>
              </div>
              <div style={{ background: w.col, borderRight: `1px solid ${T.ink}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: T.mono, fontSize: 12, fontWeight: 600, letterSpacing: 1 }}>
                {w.tag.split(' · ')[0].toUpperCase()}
              </div>
              <div style={{
                background: T.ink, color: T.accent, display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                fontFamily: T.display, fontSize: 28, fontWeight: 900,
              }}>↗</div>
            </div>
          ))}
        </div>
        <div onClick={() => onNav('work')} style={{
          marginTop: 20, display: 'inline-flex', alignItems: 'center', gap: 10,
          padding: '14px 22px', border: `3px solid ${T.ink}`, cursor: 'pointer',
          fontFamily: T.mono, fontSize: 12, letterSpacing: 2, fontWeight: 600,
          background: T.bg,
        }}>
          VIEW FULL INDEX [12 FILES] →
        </div>
      </D_Section>

      {/* CAPABILITIES */}
      <D_Section n="02" label="CAPABILITIES / WHAT I CAN DO FOR YOU">
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)',
          border: `3px solid ${T.ink}`,
        }}>
          {SERVICES_DATA.map((s, i) => (
            <div key={s.n} onClick={() => onNav('services')} style={{
              padding: 24, cursor: 'pointer',
              borderRight: i < 4 ? `1px solid ${T.ink}` : 'none',
              minHeight: 320, background: i === 0 ? T.accent : T.bg,
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            }}>
              <div>
                <div style={{
                  fontFamily: T.display, fontSize: 64, fontWeight: 900,
                  lineHeight: 0.9, letterSpacing: -3,
                  color: i === 0 ? T.accentInk : T.ink,
                }}>{s.n}</div>
                <div style={{
                  marginTop: 16, fontFamily: T.display, fontSize: 22, fontWeight: 700,
                  lineHeight: 1.1, letterSpacing: -0.5, textTransform: 'uppercase',
                }}>{s.t}</div>
              </div>
              <div>
                <div style={{
                  fontFamily: T.mono, fontSize: 11, letterSpacing: 1.5,
                  fontWeight: 600,
                }}>{s.price}</div>
                <div style={{
                  fontFamily: T.mono, fontSize: 10, letterSpacing: 1,
                  color: T.mute, marginTop: 2, textTransform: 'uppercase',
                }}>{s.dur}</div>
              </div>
            </div>
          ))}
        </div>
      </D_Section>

      {/* METRICS */}
      <div style={{
        background: T.ink, color: T.bg, borderTop: `3px solid ${T.ink}`,
        padding: '0',
      }}>
        <div style={{ padding: '20px 48px',
          borderBottom: `1px solid rgba(255,255,255,0.2)`,
          display: 'flex', gap: 14, alignItems: 'center' }}>
          <D_Stamp bg={T.accent} color={T.accentInk}>█ 03</D_Stamp>
          <D_Caps color={T.bg}>METRICS / RECEIPTS</D_Caps>
        </div>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
        }}>
          {[
            ['40+', 'SITES SHIPPED', 'since 2019'],
            ['1.6s', 'AVG LCP', 'mobile 4G'],
            ['06', 'YEARS', 'full-time dev'],
            ['99.9%', 'UPTIME', 'retainer sites'],
          ].map(([v, k, s], i) => (
            <div key={k} style={{
              padding: '48px 32px',
              borderRight: i < 3 ? `1px solid rgba(255,255,255,0.2)` : 'none',
            }}>
              <div style={{
                fontFamily: T.display, fontSize: 120, fontWeight: 900,
                lineHeight: 0.85, letterSpacing: -6, color: T.accent,
              }}>{v}</div>
              <D_Caps color={T.bg} style={{ marginTop: 12, display: 'block' }}>{k}</D_Caps>
              <div style={{
                marginTop: 4, fontFamily: T.mono, fontSize: 11,
                color: 'rgba(255,255,255,0.6)',
              }}>&gt; {s}</div>
            </div>
          ))}
        </div>
      </div>

      {/* WRITING */}
      <D_Section n="04" label="DISPATCHES / WRITING">
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          border: `3px solid ${T.ink}`,
        }}>
          {BLOG_DATA.slice(0, 3).map((b, i) => (
            <div key={b.n} onClick={() => onNav('post')} style={{
              padding: 28, cursor: 'pointer',
              borderRight: i < 2 ? `1px solid ${T.ink}` : 'none',
              minHeight: 260, background: T.bg,
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between',
                  alignItems: 'center' }}>
                  <div style={{
                    fontFamily: T.display, fontSize: 48, fontWeight: 900,
                    lineHeight: 0.9, letterSpacing: -2,
                  }}>{b.n}</div>
                  <D_Stamp bg={T.accent} color={T.accentInk}>{b.cat}</D_Stamp>
                </div>
                <div style={{
                  marginTop: 20, fontFamily: T.display, fontSize: 24, fontWeight: 700,
                  lineHeight: 1.15, letterSpacing: -0.5, textTransform: 'uppercase',
                }}>{b.t}</div>
              </div>
              <div style={{
                paddingTop: 16, borderTop: `1px solid ${T.ink}`,
                display: 'flex', justifyContent: 'space-between',
              }}>
                <D_Caps color={T.mute}>{b.date} · {b.read}</D_Caps>
                <span style={{ fontFamily: T.display, fontSize: 20, fontWeight: 900 }}>↗</span>
              </div>
            </div>
          ))}
        </div>
      </D_Section>

      {/* BIG CTA */}
      <div style={{
        background: T.accent, borderTop: `3px solid ${T.ink}`,
        borderBottom: `3px solid ${T.ink}`, padding: '64px 48px',
      }}>
        <D_Caps>█ 05 · END OF FILE</D_Caps>
        <div style={{
          marginTop: 20, fontFamily: T.display,
          fontSize: 'clamp(80px, 11vw, 180px)', fontWeight: 900,
          lineHeight: 0.85, letterSpacing: -8, textTransform: 'uppercase',
          color: T.accentInk,
        }}>
          HIRE ME.<br/>
          SHIP THE<br/>
          WEBSITE.
        </div>
        <div onClick={() => onNav('contact')} style={{
          marginTop: 32, display: 'inline-flex', alignItems: 'center', gap: 14,
          padding: '20px 32px', background: T.ink, color: T.accent,
          cursor: 'pointer',
          fontFamily: T.mono, fontSize: 13, letterSpacing: 2, fontWeight: 600,
        }}>
          ▶ FILE A COMMISSION REQUEST
        </div>
      </div>

      <D_Footer onNav={onNav}/>
    </div>
  );
}

// ── ABOUT ───────────────────────────────────────────────────
function D_About({ onNav }) {
  const T = TOK_D;
  return (
    <div style={{ background: T.bg, color: T.ink, minHeight: '100vh', fontFamily: T.sans }}>
      <D_Nav active="about" onNav={onNav}/>
      <D_ChapterHead n="01" label="FILE 01 / DOSSIER"
        title={<>THE <span style={{background:T.accent,padding:'0 6px'}}>DEV</span></>}
        sub="Full dossier. Who, what, where, why. Six years on file. Currently employed. Available for outside commissions Q3 2026."/>

      {/* Two-column bio */}
      <div style={{ padding: 48, borderBottom: `3px solid ${T.ink}`,
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60 }}>
        <div>
          <D_Caps>// OPENING STATEMENT</D_Caps>
          <div style={{
            marginTop: 20, fontFamily: T.display, fontSize: 42,
            fontWeight: 700, lineHeight: 1.05, letterSpacing: -1.5,
          }}>
            I BUILD THE KIND OF WEBSITES THAT LOAD FAST, RANK WELL,
            AND <span style={{ background: T.accent, padding: '0 6px' }}>DON'T BREAK</span> AT 3AM.
          </div>
        </div>
        <div style={{
          fontFamily: T.mono, fontSize: 14, lineHeight: 1.7, color: T.ink,
        }}>
          <p style={{ marginTop: 0 }}>
            &gt; Started freelancing in Cairo in 2019. Small theme jobs,
            big curiosity.
          </p>
          <p>
            &gt; Standardised on WordPress + ACF Pro by 2021. Every field
            architected, no page-builder soup.
          </p>
          <p>
            &gt; Added Webflow + Finsweet + Relume in 2023 for clients
            who wanted design speed without CMS compromises.
          </p>
          <p>
            &gt; Joined InVitro Capital in 2024 as senior developer.
            Took four brands from 3.4s LCP to under 2s on a shared
            design system.
          </p>
          <p style={{ background: T.ink, color: T.accent,
            padding: 14, margin: '20px 0 0',
            borderLeft: `6px solid ${T.accent}` }}>
            &gt; TL;DR — I ship fast, well-engineered sites that
            still work well two years from now.
          </p>
        </div>
      </div>

      {/* Timeline */}
      <D_Section n="02" label="CHRONOLOGY / SINCE 2019">
        <div style={{ border: `3px solid ${T.ink}` }}>
          {[
            ['2026','CURRENTLY','Senior developer @ InVitro Capital. Writing more. Accepting select outside commissions.'],
            ['2025','BREAKTHROUGH','Shipped AllCare, AllRx, Electricians-LA. Portfolio LCP avg under 2s.'],
            ['2024','WENT IN-HOUSE','Joined InVitro Capital. Built shared design system across four brands.'],
            ['2023','WEBFLOW ERA','Added Webflow + Finsweet + Relume to the stack.'],
            ['2022','AGENCY WORK','Freelance for Beltone, Asfour Crystal, Obourplast.'],
            ['2021','LEARNED ACF','WordPress + ACF Pro + custom PHP. Engineered builds.'],
            ['2019','BEGINNING','First contract. Cairo apartment. Small theme edits.'],
          ].map(([y, t, d], i) => (
            <div key={y} style={{
              display: 'grid', gridTemplateColumns: '160px 280px 1fr 80px',
              borderBottom: i < 6 ? `1px solid ${T.ink}` : 'none',
              background: i % 2 === 0 ? T.bg : T.bg2,
            }}>
              <div style={{
                padding: '28px 24px', borderRight: `1px solid ${T.ink}`,
                background: i === 0 ? T.accent : 'transparent',
                fontFamily: T.display, fontSize: 56, fontWeight: 900,
                lineHeight: 0.9, letterSpacing: -3,
              }}>{y}</div>
              <div style={{
                padding: '28px 24px', borderRight: `1px solid ${T.ink}`,
                fontFamily: T.display, fontSize: 22, fontWeight: 700,
                letterSpacing: -0.5,
              }}>{t}</div>
              <div style={{
                padding: '28px 24px', borderRight: `1px solid ${T.ink}`,
                fontFamily: T.mono, fontSize: 13, lineHeight: 1.55,
              }}>{d}</div>
              <div style={{
                padding: '28px 16px', fontFamily: T.mono, fontSize: 11,
                color: T.mute, letterSpacing: 1, textAlign: 'right',
              }}>§ {String(i+1).padStart(2,'0')}</div>
            </div>
          ))}
        </div>
      </D_Section>

      {/* Principles */}
      <D_Section n="03" label="WORKING PRINCIPLES / CODE OF CONDUCT">
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          border: `3px solid ${T.ink}`,
        }}>
          {[
            ['01','BORING BEATS CLEVER','A five-year-old WordPress plugin with a track record beats a new framework nine times out of ten.'],
            ['02','PERFORMANCE = DESIGN','If the site loads in four seconds on mobile, the rest of the design does not matter.'],
            ['03','ONE DEV, FEWER BUGS','A single person who owns the whole stack ships fewer handoff defects than a team of four who share it.'],
            ['04','CONTENT FIRST','Before any pixel, I architect the ACF fields or Webflow collection schema.'],
            ['05','WRITE IT DOWN','Every project gets a README. Every decision gets a reason.'],
            ['06','SHIP, THEN POLISH','A live site teaches more in a week than staging does in a month.'],
          ].map(([n, t, d], i) => (
            <div key={n} style={{
              padding: 28,
              borderRight: (i % 3 !== 2) ? `1px solid ${T.ink}` : 'none',
              borderBottom: i < 3 ? `1px solid ${T.ink}` : 'none',
              background: i === 1 || i === 5 ? T.accent : T.bg,
              minHeight: 240,
            }}>
              <div style={{
                fontFamily: T.display, fontSize: 52, fontWeight: 900,
                lineHeight: 0.9, letterSpacing: -2,
              }}>{n}</div>
              <div style={{
                marginTop: 16, fontFamily: T.display, fontSize: 22, fontWeight: 800,
                textTransform: 'uppercase', letterSpacing: -0.5, lineHeight: 1.1,
              }}>{t}</div>
              <div style={{
                marginTop: 12, fontFamily: T.mono, fontSize: 12, lineHeight: 1.55,
              }}>&gt; {d}</div>
            </div>
          ))}
        </div>
      </D_Section>

      <D_Footer onNav={onNav}/>
    </div>
  );
}

// ── SERVICES ────────────────────────────────────────────────
function D_Services({ onNav }) {
  const T = TOK_D;
  return (
    <div style={{ background: T.bg, color: T.ink, minHeight: '100vh', fontFamily: T.sans }}>
      <D_Nav active="services" onNav={onNav}/>
      <D_ChapterHead n="02" label="FILE 02 / MENU"
        title={<>THE <span style={{background:T.accent,padding:'0 6px'}}>OFFER</span></>}
        sub="Five offerings. Fixed scope, fixed price where I can. Max two concurrent projects. Currently: 2 open slots."/>

      {SERVICES_DATA.map((s, i) => (
        <div key={s.n} style={{
          borderBottom: `3px solid ${T.ink}`,
          background: i % 2 === 0 ? T.bg : T.bg2,
        }}>
          <div style={{
            display: 'grid', gridTemplateColumns: '200px 1fr 260px',
          }}>
            <div style={{
              padding: '48px 32px', borderRight: `3px solid ${T.ink}`,
              background: i === 0 ? T.accent : 'transparent',
              display: 'flex', alignItems: 'flex-start',
            }}>
              <div style={{
                fontFamily: T.display, fontSize: 140, fontWeight: 900,
                lineHeight: 0.85, letterSpacing: -8,
              }}>{s.n}</div>
            </div>
            <div style={{ padding: '48px 32px', borderRight: `3px solid ${T.ink}` }}>
              <D_Stamp>SERVICE № {s.n}</D_Stamp>
              <div style={{
                marginTop: 20, fontFamily: T.display,
                fontSize: 'clamp(48px, 6vw, 88px)', fontWeight: 900,
                lineHeight: 0.9, letterSpacing: -3, textTransform: 'uppercase',
              }}>{s.t}</div>
              <div style={{
                marginTop: 20, fontFamily: T.mono, fontSize: 14, lineHeight: 1.6,
                maxWidth: 640, borderLeft: `3px solid ${T.accent}`, paddingLeft: 16,
              }}>&gt; {s.d}</div>

              <div style={{ marginTop: 28 }}>
                <D_Caps>// SCOPE INCLUDES</D_Caps>
                <div style={{
                  marginTop: 14, display: 'grid',
                  gridTemplateColumns: '1fr 1fr', gap: 0,
                }}>
                  {s.items.map((it, j) => (
                    <div key={j} style={{
                      display: 'grid', gridTemplateColumns: '40px 1fr',
                      padding: '12px 0', borderBottom: `1px dashed ${T.ink}`,
                      alignItems: 'baseline',
                    }}>
                      <span style={{
                        fontFamily: T.mono, fontSize: 11, color: T.mute,
                      }}>[{String(j+1).padStart(2,'0')}]</span>
                      <span style={{ fontFamily: T.mono, fontSize: 13, fontWeight: 500 }}>
                        {it}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div style={{
              padding: '48px 28px', background: T.ink, color: T.bg,
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            }}>
              <div>
                <D_Caps color={T.accent}>// INVESTMENT</D_Caps>
                <div style={{
                  marginTop: 10, fontFamily: T.display, fontSize: 48, fontWeight: 900,
                  lineHeight: 0.9, letterSpacing: -2, color: T.accent,
                }}>{s.price}</div>
                <div style={{ marginTop: 24 }}>
                  <D_Caps color={T.accent}>// DURATION</D_Caps>
                  <div style={{
                    marginTop: 8, fontFamily: T.display, fontSize: 32, fontWeight: 800,
                    letterSpacing: -1,
                  }}>{s.dur}</div>
                </div>
              </div>
              <div onClick={() => onNav('contact')} style={{
                marginTop: 32, padding: '14px 18px', background: T.accent,
                color: T.accentInk, cursor: 'pointer', textAlign: 'center',
                fontFamily: T.mono, fontSize: 12, letterSpacing: 2, fontWeight: 600,
              }}>
                ▶ FILE REQUEST
              </div>
            </div>
          </div>
        </div>
      ))}

      <D_Footer onNav={onNav}/>
    </div>
  );
}

// ── WORK ────────────────────────────────────────────────────
function D_Work({ onNav }) {
  const T = TOK_D;
  return (
    <div style={{ background: T.bg, color: T.ink, minHeight: '100vh', fontFamily: T.sans }}>
      <D_Nav active="work" onNav={onNav}/>
      <D_ChapterHead n="03" label="FILE 03 / INDEX"
        title="THE WORK"
        sub={`${WORK_DATA.length} files on record. Six years. Mostly WordPress, some Webflow, all fast.`}/>

      {/* Filter bar */}
      <div style={{
        background: T.ink, color: T.bg, padding: '16px 48px',
        borderBottom: `3px solid ${T.ink}`,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontFamily: T.mono, fontSize: 11, letterSpacing: 1.5,
      }}>
        <div style={{ display: 'flex', gap: 8 }}>
          {['ALL','WORDPRESS','WEBFLOW','PERFORMANCE','SEO'].map((f, i) => (
            <span key={f} style={{
              padding: '6px 12px', cursor: 'pointer',
              background: i === 0 ? T.accent : 'transparent',
              color: i === 0 ? T.accentInk : T.bg,
              border: `1px solid ${i === 0 ? T.accent : 'rgba(255,255,255,0.3)'}`,
              fontWeight: 600,
            }}>{f}</span>
          ))}
        </div>
        <span>[ SORTED: NEWEST FIRST ] · [ {WORK_DATA.length} FILES ]</span>
      </div>

      {/* Index */}
      <div style={{ padding: '0 48px 48px' }}>
        {WORK_DATA.map((w, i) => (
          <div key={w.n} style={{
            display: 'grid',
            gridTemplateColumns: '120px 1.5fr 1fr 120px 100px 100px 60px',
            gap: 0, alignItems: 'stretch',
            borderBottom: `1px solid ${T.ink}`,
            borderTop: i === 0 ? `3px solid ${T.ink}` : 'none',
            cursor: 'pointer',
            background: i % 2 === 0 ? T.bg : T.bg2,
          }}>
            <div style={{
              padding: '28px 20px', borderRight: `1px solid ${T.ink}`,
              background: w.col,
              fontFamily: T.display, fontSize: 64, fontWeight: 900,
              lineHeight: 0.85, letterSpacing: -3,
            }}>{w.n}</div>
            <div style={{ padding: '28px 20px', borderRight: `1px solid ${T.ink}` }}>
              <div style={{
                fontFamily: T.display, fontSize: 32, fontWeight: 800,
                letterSpacing: -1, textTransform: 'uppercase',
              }}>{w.p}</div>
              <div style={{
                marginTop: 4, fontFamily: T.mono, fontSize: 11, color: T.mute,
                letterSpacing: 1,
              }}>&gt; {w.s}</div>
            </div>
            <div style={{ padding: '28px 20px', borderRight: `1px solid ${T.ink}` }}>
              <D_Caps color={T.mute}>[DISCIPLINE]</D_Caps>
              <div style={{ marginTop: 4, fontFamily: T.mono, fontSize: 12 }}>{w.tag}</div>
            </div>
            <div style={{ padding: '28px 20px', borderRight: `1px solid ${T.ink}` }}>
              <D_Caps color={T.mute}>[ROLE]</D_Caps>
              <div style={{ marginTop: 4, fontFamily: T.mono, fontSize: 12 }}>{w.r}</div>
            </div>
            <div style={{
              padding: '28px 20px', borderRight: `1px solid ${T.ink}`,
              background: T.accent,
            }}>
              <D_Caps>[LCP]</D_Caps>
              <div style={{ marginTop: 2, fontFamily: T.display, fontSize: 24,
                fontWeight: 900, letterSpacing: -0.5 }}>{w.l}</div>
            </div>
            <div style={{ padding: '28px 20px', borderRight: `1px solid ${T.ink}` }}>
              <D_Caps color={T.mute}>[YEAR]</D_Caps>
              <div style={{ marginTop: 2, fontFamily: T.display, fontSize: 24,
                fontWeight: 900, letterSpacing: -0.5 }}>{w.y}</div>
            </div>
            <div style={{
              background: T.ink, color: T.accent,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: T.display, fontSize: 28, fontWeight: 900,
            }}>↗</div>
          </div>
        ))}
      </div>

      {/* Featured */}
      <div style={{
        background: T.accent, borderTop: `3px solid ${T.ink}`,
        borderBottom: `3px solid ${T.ink}`, padding: '48px 48px',
      }}>
        <D_Stamp>█ FEATURED CASE · FILE 01</D_Stamp>
        <div style={{
          marginTop: 20,
          display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 48,
        }}>
          <div>
            <div style={{
              fontFamily: T.display,
              fontSize: 'clamp(72px, 10vw, 140px)',
              fontWeight: 900, lineHeight: 0.85, letterSpacing: -6,
              textTransform: 'uppercase',
            }}>
              INVITRO<br/>
              CAPITAL.
            </div>
            <div style={{
              marginTop: 24, fontFamily: T.mono, fontSize: 14, lineHeight: 1.6,
              maxWidth: 520,
            }}>
              &gt; Rebuilt flagship + 4 portfolio brands on one shared design system.<br/>
              &gt; Avg mobile LCP: 3.4s → 1.6s across the portfolio.<br/>
              &gt; Role: lead developer, sole engineer.
            </div>
          </div>
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0,
            border: `3px solid ${T.ink}`,
          }}>
            {[
              ['1.6s','LCP','was 3.4s'],
              ['+340%','KEYWORDS','in 6 months'],
              ['+2m 14s','TIME','avg session'],
              ['04','BRANDS','one system'],
            ].map(([v, k, s], i) => (
              <div key={k} style={{
                padding: 24, background: T.bg,
                borderRight: i % 2 === 0 ? `1px solid ${T.ink}` : 'none',
                borderBottom: i < 2 ? `1px solid ${T.ink}` : 'none',
              }}>
                <D_Caps color={T.mute}>[{k}]</D_Caps>
                <div style={{
                  marginTop: 8, fontFamily: T.display, fontSize: 48, fontWeight: 900,
                  lineHeight: 0.9, letterSpacing: -2,
                }}>{v}</div>
                <div style={{
                  marginTop: 6, fontFamily: T.mono, fontSize: 10, color: T.mute,
                }}>&gt; {s}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <D_Footer onNav={onNav}/>
    </div>
  );
}

const BLOG_DATA = [
  { n: '08', t: 'Why I write llms.txt for every site I ship.', cat: 'AI',         date: 'APR 12, 2026', read: '6 MIN' },
  { n: '07', t: 'ACF patterns that survive client handoff.',   cat: 'WORDPRESS',  date: 'MAR 02, 2026', read: '9 MIN' },
  { n: '06', t: 'The 400ms budget. Where it goes. How I cut.', cat: 'PERFORMANCE',date: 'FEB 14, 2026', read: '7 MIN' },
  { n: '05', t: 'Webflow CMS, one year in: five mistakes.',    cat: 'WEBFLOW',    date: 'JAN 20, 2026', read: '5 MIN' },
  { n: '04', t: 'Stop writing \u201cdigital craftsman\u201d in your bio.',  cat: 'ESSAY',      date: 'DEC 08, 2025', read: '3 MIN' },
  { n: '03', t: 'Cursor + WordPress: a practical workflow.',   cat: 'AI',         date: 'NOV 11, 2025', read: '8 MIN' },
  { n: '02', t: 'Why I charge fixed price.',                   cat: 'BUSINESS',   date: 'OCT 02, 2025', read: '4 MIN' },
  { n: '01', t: 'Hello. The first post.',                      cat: 'META',       date: 'SEP 22, 2025', read: '2 MIN' },
];

Object.assign(window, {
  TOK_D, BLOG_DATA,
  D_Stamp, D_Caps, D_Section, D_ChapterHead,
  D_Nav, D_Footer,
  D_Home, D_About, D_Services, D_Work,
});
