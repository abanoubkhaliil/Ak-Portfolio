// Direction C — Pages part 2: Services, Work, Blog, Post, Contact

// ── SERVICES ────────────────────────────────────────────────
function C_Services({ onNav }) {
  const T = TOK_C;
  return (
    <div style={{ background: T.bg, color: T.ink, minHeight: '100vh', fontFamily: T.sans }}>
      <C_Nav active="services" onNav={onNav}/>

      {/* Chapter head */}
      <div style={{ padding: '80px 56px 56px', display: 'grid',
        gridTemplateColumns: '180px 1fr 1fr', gap: 40, alignItems: 'end',
        borderBottom: `1px solid ${T.line}` }}>
        <C_Numeral n="§ II" style={{ fontSize: 120, fontStyle: 'normal' }}/>
        <div>
          <C_Caps>Chapter two · The disciplines</C_Caps>
          <div style={{
            marginTop: 16, fontFamily: T.serif, fontSize: 140, lineHeight: 0.9,
            letterSpacing: -6,
            fontVariationSettings: '"opsz" 144, "SOFT" 80',
          }}>
            <em style={{ color: T.accent }}>Services.</em>
          </div>
        </div>
        <div style={{
          fontFamily: T.serif, fontSize: 20, lineHeight: 1.5, color: T.ink2,
          fontVariationSettings: '"opsz" 36', fontStyle: 'italic',
          paddingBottom: 18, maxWidth: 400,
        }}>
          Five offerings, fixed-scope, fixed-price where I can. I take no more
          than two projects at once, which is why the calendar matters.
        </div>
      </div>

      {/* Index */}
      <div style={{ padding: '48px 56px',
        display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 1,
        background: T.line, border: `1px solid ${T.line}` }}>
        {SERVICES_DATA.map((s, i) => (
          <div key={s.n} onClick={() => {
            const el = document.getElementById(`svc-${s.n}`);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }} style={{
            background: T.bg3, padding: '28px 20px', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', gap: 14,
          }}>
            <C_Numeral n={s.n} style={{ fontSize: 40 }}/>
            <div style={{
              fontFamily: T.serif, fontSize: 18, lineHeight: 1.2,
              fontVariationSettings: '"opsz" 36',
            }}>{s.t}</div>
            <C_Caps color={T.accent}>{s.price}</C_Caps>
          </div>
        ))}
      </div>

      {/* Long form per service */}
      {SERVICES_DATA.map((s, i) => (
        <div key={s.n} id={`svc-${s.n}`} style={{
          padding: '80px 56px',
          background: i % 2 === 0 ? T.bg : T.bg3,
          borderTop: `1px solid ${T.line}`,
        }}>
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 80,
          }}>
            <div>
              <C_Numeral n={s.n} style={{ fontSize: 140, fontStyle: 'italic' }}/>
              <div style={{
                marginTop: 24, fontFamily: T.serif, fontSize: 56, lineHeight: 0.95,
                letterSpacing: -1,
                fontVariationSettings: '"opsz" 144, "SOFT" 50',
              }}>{s.t.split(' ')[0]}<br/>
                <em style={{ color: T.accent }}>{s.t.split(' ').slice(1).join(' ')}</em>
              </div>
              <div style={{ marginTop: 28, display: 'grid',
                gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                <div>
                  <C_Caps>Investment</C_Caps>
                  <div style={{
                    marginTop: 6, fontFamily: T.serif, fontSize: 32,
                    fontVariationSettings: '"opsz" 72', color: T.accent,
                  }}><em>{s.price}</em></div>
                </div>
                <div>
                  <C_Caps>Duration</C_Caps>
                  <div style={{
                    marginTop: 6, fontFamily: T.serif, fontSize: 32,
                    fontVariationSettings: '"opsz" 72',
                  }}>{s.dur}</div>
                </div>
              </div>
              <div onClick={() => onNav('contact')} style={{
                marginTop: 32, display: 'inline-flex', alignItems: 'center', gap: 10,
                padding: '14px 22px', background: T.ink, color: T.bg,
                cursor: 'pointer', borderRadius: 999,
                fontFamily: T.mono, fontSize: 11, letterSpacing: 2,
                textTransform: 'uppercase',
              }}>
                Commission this →
              </div>
            </div>

            <div>
              <C_Caps>The essay</C_Caps>
              <div style={{
                marginTop: 16, fontFamily: T.serif, fontSize: 24, lineHeight: 1.4,
                color: T.ink2,
                fontVariationSettings: '"opsz" 48, "SOFT" 60',
                fontStyle: 'italic',
              }}>“ {s.d} ”</div>

              <div style={{ marginTop: 40 }}>
                <C_Caps>What’s included</C_Caps>
                <div style={{ marginTop: 20, display: 'grid',
                  gridTemplateColumns: '1fr 1fr', gap: 0 }}>
                  {s.items.map((it, j) => (
                    <div key={j} style={{
                      display: 'grid', gridTemplateColumns: '40px 1fr', gap: 14,
                      padding: '16px 0', borderBottom: `1px solid ${T.lineSoft}`,
                      alignItems: 'baseline',
                    }}>
                      <span style={{
                        fontFamily: T.mono, fontSize: 11, color: T.mute,
                        letterSpacing: 1,
                      }}>{String(j+1).padStart(2, '0')}</span>
                      <span style={{
                        fontFamily: T.serif, fontSize: 18, lineHeight: 1.35,
                        fontVariationSettings: '"opsz" 36',
                      }}>{it}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: 36 }}>
                <C_Caps>Process</C_Caps>
                <div style={{
                  marginTop: 14, display: 'flex', gap: 0,
                  border: `1px solid ${T.line}`,
                }}>
                  {['Discover', 'Architect', 'Build', 'Tune', 'Hand off'].map((p, j) => (
                    <div key={p} style={{
                      flex: 1, padding: '18px 16px', background: T.bg,
                      borderRight: j < 4 ? `1px solid ${T.line}` : 'none',
                    }}>
                      <C_Caps>Step {j+1}</C_Caps>
                      <div style={{
                        marginTop: 6, fontFamily: T.serif, fontSize: 18,
                        fontVariationSettings: '"opsz" 36',
                      }}>{p}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      <C_Footer onNav={onNav}/>
    </div>
  );
}

// ── WORK ────────────────────────────────────────────────────
function C_Work({ onNav }) {
  const T = TOK_C;
  return (
    <div style={{ background: T.bg, color: T.ink, minHeight: '100vh', fontFamily: T.sans }}>
      <C_Nav active="work" onNav={onNav}/>

      {/* Chapter head */}
      <div style={{ padding: '80px 56px 56px', display: 'grid',
        gridTemplateColumns: '180px 1fr 1fr', gap: 40, alignItems: 'end',
        borderBottom: `1px solid ${T.line}` }}>
        <C_Numeral n="§ III" style={{ fontSize: 120, fontStyle: 'normal' }}/>
        <div>
          <C_Caps>Chapter three · The index</C_Caps>
          <div style={{
            marginTop: 16, fontFamily: T.serif, fontSize: 140, lineHeight: 0.9,
            letterSpacing: -6,
            fontVariationSettings: '"opsz" 144, "SOFT" 80',
          }}>
            <em style={{ color: T.accent }}>Work.</em>
          </div>
        </div>
        <div style={{ paddingBottom: 18 }}>
          <C_Caps>Entries</C_Caps>
          <div style={{
            marginTop: 6, fontFamily: T.serif, fontSize: 56,
            fontVariationSettings: '"opsz" 144',
            lineHeight: 1,
          }}>{WORK_DATA.length} <em style={{ color: T.accent, fontSize: 32 }}>of many</em></div>
        </div>
      </div>

      {/* Filter */}
      <div style={{ padding: '24px 56px', borderBottom: `1px solid ${T.line}`,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        background: T.bg3 }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {['All', 'WordPress', 'Webflow', 'Performance', 'SEO'].map((f, i) => (
            <span key={f} style={{
              padding: '8px 16px', border: `1px solid ${T.line}`,
              background: i === 0 ? T.ink : 'transparent',
              color: i === 0 ? T.bg : T.ink,
              fontFamily: T.mono, fontSize: 10, letterSpacing: 1.5,
              textTransform: 'uppercase', cursor: 'pointer', borderRadius: 999,
            }}>{f}</span>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <C_Caps>Sort</C_Caps>
          <span style={{
            fontFamily: T.serif, fontSize: 16, fontStyle: 'italic',
            fontVariationSettings: '"opsz" 36',
            borderBottom: `1px solid ${T.ink}`, paddingBottom: 2,
          }}>most recent</span>
        </div>
      </div>

      {/* Index list */}
      <div style={{ padding: '0 56px' }}>
        {WORK_DATA.map((w, i) => (
          <div key={w.n} style={{
            display: 'grid', gridTemplateColumns: '90px 1.5fr 1fr 120px 120px 180px 40px',
            gap: 24, alignItems: 'center',
            padding: '32px 0', borderBottom: `1px solid ${T.line}`,
            cursor: 'pointer',
          }}>
            <C_Numeral n={w.n} style={{ fontSize: 64 }}/>
            <div>
              <div style={{
                fontFamily: T.serif, fontSize: 36, lineHeight: 1.05,
                fontVariationSettings: '"opsz" 72, "SOFT" 60',
              }}>{w.p}</div>
              <div style={{
                marginTop: 6, fontFamily: T.mono, fontSize: 10,
                color: T.mute, textTransform: 'uppercase', letterSpacing: 1.5,
              }}>{w.s}</div>
            </div>
            <div>
              <C_Caps>Discipline</C_Caps>
              <div style={{ marginTop: 4, fontSize: 13, color: T.ink2 }}>{w.tag}</div>
            </div>
            <div>
              <C_Caps>Role</C_Caps>
              <div style={{ marginTop: 4, fontSize: 13, color: T.ink2 }}>{w.r}</div>
            </div>
            <div>
              <C_Caps>LCP</C_Caps>
              <div style={{
                marginTop: 4, fontFamily: T.serif, fontSize: 24,
                fontVariationSettings: '"opsz" 48', color: T.accent,
              }}>{w.l}</div>
            </div>
            <div style={{
              height: 80, background: w.col, border: `1px solid ${T.line}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: T.serif, fontStyle: 'italic', fontSize: 16,
              fontVariationSettings: '"opsz" 48', color: T.ink,
            }}>Figure {w.n}</div>
            <span style={{
              fontFamily: T.serif, fontSize: 32, color: T.accent, textAlign: 'right',
            }}>→</span>
          </div>
        ))}
      </div>

      {/* Featured case plate */}
      <div style={{
        background: T.ink, color: T.bg, padding: '80px 56px', marginTop: 48,
      }}>
        <C_Caps color="rgba(241,235,223,0.5)">Featured case · Fig. 01</C_Caps>
        <div style={{
          display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 80, marginTop: 20,
        }}>
          <div>
            <div style={{
              fontFamily: T.serif, fontSize: 120, lineHeight: 0.9,
              letterSpacing: -4,
              fontVariationSettings: '"opsz" 144, "SOFT" 80',
            }}>
              InVitro<br/>
              <em style={{ color: T.accent }}>Capital.</em>
            </div>
            <div style={{
              marginTop: 24, fontFamily: T.serif, fontSize: 22, lineHeight: 1.5,
              fontVariationSettings: '"opsz" 48', color: 'rgba(241,235,223,0.85)',
              fontStyle: 'italic', maxWidth: 520,
            }}>
              Rebuilt the flagship holding-company site and then
              its four portfolio brands on one shared design system.
              Average mobile LCP dropped from 3.4s to 1.6s across the portfolio.
            </div>
            <div style={{ marginTop: 32, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {['WordPress', 'ACF Pro', 'Custom PHP', 'SEMrush', 'WP Rocket'].map(t => (
                <span key={t} style={{
                  padding: '6px 14px', border: '1px solid rgba(241,235,223,0.3)',
                  fontFamily: T.mono, fontSize: 10, letterSpacing: 1,
                  textTransform: 'uppercase',
                }}>{t}</span>
              ))}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {[
              ['Mobile LCP', '1.6s', 'was 3.4s'],
              ['Organic keywords', '+340%', 'in 6 months'],
              ['Time on page', '+2m 14s', 'avg session'],
              ['Brands served', '04', 'one system'],
            ].map(([k, v, s]) => (
              <div key={k} style={{
                padding: 24, background: 'rgba(241,235,223,0.05)',
                border: '1px solid rgba(241,235,223,0.12)',
              }}>
                <C_Caps color="rgba(241,235,223,0.5)">{k}</C_Caps>
                <div style={{
                  marginTop: 10, fontFamily: T.serif, fontSize: 56, lineHeight: 0.95,
                  letterSpacing: -1.5,
                  fontVariationSettings: '"opsz" 144',
                }}>
                  <em style={{ color: T.accent }}>{v}</em>
                </div>
                <div style={{
                  marginTop: 6, fontSize: 12, color: 'rgba(241,235,223,0.6)',
                }}>— {s}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <C_Footer onNav={onNav}/>
    </div>
  );
}

// ── BLOG (index) ───────────────────────────────────────────
function C_Blog({ onNav }) {
  const T = TOK_C;
  const featured = BLOG_DATA[0];
  return (
    <div style={{ background: T.bg, color: T.ink, minHeight: '100vh', fontFamily: T.sans }}>
      <C_Nav active="blog" onNav={onNav}/>

      <div style={{ padding: '80px 56px 56px', display: 'grid',
        gridTemplateColumns: '180px 1fr 1fr', gap: 40, alignItems: 'end',
        borderBottom: `1px solid ${T.line}` }}>
        <C_Numeral n="§ IV" style={{ fontSize: 120, fontStyle: 'normal' }}/>
        <div>
          <C_Caps>Chapter four · The reading room</C_Caps>
          <div style={{
            marginTop: 16, fontFamily: T.serif, fontSize: 140, lineHeight: 0.9,
            letterSpacing: -6,
            fontVariationSettings: '"opsz" 144, "SOFT" 80',
          }}>
            <em style={{ color: T.accent }}>Writing.</em>
          </div>
        </div>
        <div style={{
          fontFamily: T.serif, fontSize: 22, lineHeight: 1.45, color: T.ink2,
          fontVariationSettings: '"opsz" 48', fontStyle: 'italic',
          paddingBottom: 18, maxWidth: 420,
        }}>
          Long-form essays on CMS architecture, performance, and
          lately on how AI language models find content.
        </div>
      </div>

      {/* Featured */}
      <div onClick={() => onNav('post')} style={{
        padding: '64px 56px', cursor: 'pointer',
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60,
        borderBottom: `1px solid ${T.line}`,
      }}>
        <div>
          <C_Caps color={T.accent}>Featured · {featured.date}</C_Caps>
          <div style={{
            marginTop: 16, fontFamily: T.serif, fontSize: 88, lineHeight: 0.95,
            letterSpacing: -2,
            fontVariationSettings: '"opsz" 144, "SOFT" 80',
          }}>
            Why I write <em style={{ color: T.accent }}>llms.txt</em> for every site I ship.
          </div>
          <div style={{
            marginTop: 24, fontFamily: T.serif, fontSize: 20, lineHeight: 1.55,
            color: T.ink2, fontVariationSettings: '"opsz" 36',
            fontStyle: 'italic', maxWidth: 540,
          }}>
            An essay on teaching ChatGPT, Claude and Perplexity
            how to read your site. Plus the template I put on
            every project.
          </div>
          <div style={{ marginTop: 24, display: 'flex', gap: 16, alignItems: 'center' }}>
            <C_Caps>{featured.cat}</C_Caps>
            <span style={{ color: T.mute }}>·</span>
            <C_Caps>{featured.read}</C_Caps>
          </div>
        </div>
        <div style={{
          background: T.accentSoft, minHeight: 360,
          border: `1px solid ${T.line}`, padding: 40,
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        }}>
          <C_Caps>Plate I · Cover</C_Caps>
          <div style={{
            fontFamily: T.mono, fontSize: 14, color: T.accentInk, lineHeight: 1.7,
          }}>
            # llms.txt<br/>
            ## About<br/>
            Abanoub Khalil — senior dev.<br/><br/>
            ## Index<br/>
            - /services<br/>
            - /work<br/>
            - /writing<br/><br/>
            ## Read first<br/>
            - /about.md — who I am<br/>
            - /writing/llms.md — why this file<br/>
          </div>
          <div style={{
            alignSelf: 'flex-end',
            fontFamily: T.serif, fontSize: 80, lineHeight: 1, color: T.accent,
            fontVariationSettings: '"opsz" 144',
          }}><em>Fig. I</em></div>
        </div>
      </div>

      {/* Rest of index */}
      <div style={{ padding: '0 56px 80px' }}>
        {BLOG_DATA.slice(1).map(b => (
          <div key={b.n} onClick={() => onNav('post')} style={{
            display: 'grid', gridTemplateColumns: '80px 1.5fr 1fr 120px 100px 40px',
            gap: 24, alignItems: 'center',
            padding: '32px 0', borderBottom: `1px solid ${T.line}`, cursor: 'pointer',
          }}>
            <C_Numeral n={b.n} style={{ fontSize: 48 }}/>
            <div style={{
              fontFamily: T.serif, fontSize: 28, lineHeight: 1.15,
              fontVariationSettings: '"opsz" 72, "SOFT" 60',
            }}>{b.t}</div>
            <div>
              <C_Caps>Filed under</C_Caps>
              <div style={{ marginTop: 4, fontFamily: T.serif, fontSize: 18,
                fontStyle: 'italic',
                fontVariationSettings: '"opsz" 36', color: T.accent }}>{b.cat}</div>
            </div>
            <C_Caps>{b.date}</C_Caps>
            <C_Caps>{b.read}</C_Caps>
            <span style={{
              fontFamily: T.serif, fontSize: 28, color: T.accent, textAlign: 'right',
            }}>→</span>
          </div>
        ))}
      </div>

      <C_Footer onNav={onNav}/>
    </div>
  );
}

// ── BLOG POST ───────────────────────────────────────────────
function C_Post({ onNav }) {
  const T = TOK_C;
  return (
    <div style={{ background: T.bg, color: T.ink, minHeight: '100vh', fontFamily: T.sans }}>
      <C_Nav active="blog" onNav={onNav}/>

      {/* Title block */}
      <div style={{ padding: '72px 56px 56px', borderBottom: `1px solid ${T.line}` }}>
        <div style={{ display: 'flex', gap: 24, marginBottom: 28 }}>
          <span onClick={() => onNav('blog')} style={{ cursor: 'pointer' }}>
            <C_Caps>← Back to the reading room</C_Caps>
          </span>
          <C_Caps>· Essay 01 of 08 ·</C_Caps>
          <C_Caps color={T.accent}>AI · 6 min</C_Caps>
        </div>
        <div style={{
          fontFamily: T.serif, fontSize: 132, lineHeight: 0.9, letterSpacing: -5,
          fontVariationSettings: '"opsz" 144, "SOFT" 80', maxWidth: 1100,
        }}>
          Why I write<br/>
          <em style={{ color: T.accent }}>llms.txt</em><br/>
          for every site I ship.
        </div>
        <div style={{
          marginTop: 40, display: 'flex', gap: 48, alignItems: 'center',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{
              width: 52, height: 52, borderRadius: '50%', background: T.accent,
              color: T.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: T.serif, fontSize: 24, fontStyle: 'italic',
              fontVariationSettings: '"opsz" 72',
            }}>a</div>
            <div>
              <div style={{
                fontFamily: T.serif, fontSize: 20,
                fontVariationSettings: '"opsz" 36',
              }}>Abanoub Khalil</div>
              <C_Caps>Author · Published Apr 12, 2026</C_Caps>
            </div>
          </div>
          <div style={{ width: 1, height: 36, background: T.line }}/>
          <div style={{ display: 'flex', gap: 24 }}>
            {['Tweet it', 'Copy link', 'Read aloud', 'Print'].map(a => (
              <span key={a} style={{
                fontFamily: T.mono, fontSize: 10, letterSpacing: 1.5,
                textTransform: 'uppercase', color: T.ink2, cursor: 'pointer',
                borderBottom: `1px solid ${T.line}`, paddingBottom: 3,
              }}>{a}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '64px 56px',
        display: 'grid', gridTemplateColumns: '200px 1fr 200px', gap: 60,
        maxWidth: 1600, margin: '0 auto' }}>
        {/* Left: TOC */}
        <div>
          <C_Caps>Contents</C_Caps>
          <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 12,
            position: 'sticky', top: 40 }}>
            {['I · What is llms.txt', 'II · Why bother', 'III · The template', 'IV · Edge cases', 'V · A closing note'].map((t, i) => (
              <span key={t} style={{
                fontFamily: T.serif, fontSize: 15, lineHeight: 1.3,
                color: i === 0 ? T.accent : T.ink2,
                borderLeft: i === 0 ? `2px solid ${T.accent}` : `1px solid ${T.lineSoft}`,
                paddingLeft: 12, cursor: 'pointer',
                fontVariationSettings: '"opsz" 36',
              }}>{t}</span>
            ))}
          </div>
        </div>

        {/* Middle: article */}
        <article style={{
          fontFamily: T.serif, fontSize: 21, lineHeight: 1.65, color: T.ink,
          fontVariationSettings: '"opsz" 14',
        }}>
          <p style={{ marginTop: 0, fontSize: 28, lineHeight: 1.4, color: T.ink2,
            fontStyle: 'italic',
            fontVariationSettings: '"opsz" 48',
            borderLeft: `3px solid ${T.accent}`, paddingLeft: 24,
          }}>
            This is a working essay. I update it every few months as the spec
            moves and as I change my mind.
          </p>

          <h3 style={{
            marginTop: 48, fontFamily: T.serif, fontSize: 40, lineHeight: 1,
            fontVariationSettings: '"opsz" 72, "SOFT" 60', letterSpacing: -0.5,
          }}>
            <em style={{ color: T.accent }}>I.</em> What is llms.txt
          </h3>
          <p>
            <span style={{
              fontSize: 80, float: 'left', lineHeight: 0.8,
              paddingRight: 12, paddingTop: 8, color: T.accent,
              fontVariationSettings: '"opsz" 144', fontWeight: 500,
            }}>L</span>
            lms.txt is a small Markdown file you put at the root of your site. It
            answers a very specific question: <em>“If a language model has two
            thousand tokens to learn what this website is, what should it read?”</em>
            Think of it as robots.txt for meaning rather than crawling.
          </p>
          <p>
            I started writing them in late 2024, back when the spec was a handful
            of sentences on Jeremy Howard’s website. A year and change later, I
            put one on every site I ship. It takes twenty minutes and it has
            changed how my clients’ content surfaces in ChatGPT and Claude.
          </p>

          <h3 style={{
            marginTop: 48, fontFamily: T.serif, fontSize: 40, lineHeight: 1,
            fontVariationSettings: '"opsz" 72, "SOFT" 60', letterSpacing: -0.5,
          }}>
            <em style={{ color: T.accent }}>II.</em> Why bother
          </h3>
          <p>
            The simple reason: the models are going to read your site whether
            you help them or not. If you don’t write the summary, they will, and
            theirs will be worse. I have watched a client’s company be described
            by Perplexity as “a small UK logistics firm” when it is an American
            healthcare clinic. That kind of wrong, in 2026, costs real money.
          </p>

          <div style={{
            margin: '40px 0', padding: 28, background: T.bg3,
            border: `1px solid ${T.line}`,
            fontFamily: T.mono, fontSize: 14, lineHeight: 1.8, color: T.ink2,
          }}>
            <div style={{ color: T.accent }}># llms.txt</div>
            <div>## About</div>
            <div>Dr. Ahmed’s Clinic — family practice in LA.</div>
            <div style={{ marginTop: 10, color: T.accent }}>## Index</div>
            <div>- /book-appointment</div>
            <div>- /services/family-medicine</div>
            <div>- /team</div>
          </div>

          <h3 style={{
            marginTop: 48, fontFamily: T.serif, fontSize: 40, lineHeight: 1,
            fontVariationSettings: '"opsz" 72, "SOFT" 60', letterSpacing: -0.5,
          }}>
            <em style={{ color: T.accent }}>III.</em> The template
          </h3>
          <p>
            Four sections: <em>About</em>, <em>Index</em>, <em>Read first</em>,
            and <em>Optional</em>. About is a single paragraph in your own voice.
            Index is a flat list of canonical URLs. Read first is the three links
            that will teach a model the most, quickly. Optional is everything
            else that might be useful but isn’t critical.
          </p>
        </article>

        {/* Right: notes */}
        <div>
          <C_Caps>Footnotes</C_Caps>
          <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 20,
            position: 'sticky', top: 40 }}>
            {[
              ['*', 'The original spec is at llmstxt.org — worth reading.'],
              ['†', 'I’ve had clients whose site schema was wrong since 2019. It takes an afternoon to fix.'],
              ['‡', 'Perplexity and ChatGPT both read llms.txt when they index.'],
            ].map(([m, t]) => (
              <div key={m} style={{
                fontFamily: T.serif, fontSize: 13, lineHeight: 1.5, color: T.ink2,
              }}>
                <span style={{ color: T.accent, fontSize: 18, fontStyle: 'italic' }}>{m} </span>
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Next essay */}
      <div style={{
        borderTop: `1px solid ${T.line}`, padding: '48px 56px',
        background: T.bg3,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div>
          <C_Caps>Next essay</C_Caps>
          <div style={{
            marginTop: 8, fontFamily: T.serif, fontSize: 36, lineHeight: 1.1,
            fontVariationSettings: '"opsz" 72, "SOFT" 60',
          }}>
            ACF Pro patterns that hold up at <em style={{ color: T.accent }}>500+ posts</em> →
          </div>
        </div>
        <span onClick={() => onNav('blog')} style={{
          fontFamily: T.mono, fontSize: 11, color: T.ink, cursor: 'pointer',
          letterSpacing: 1.5, textTransform: 'uppercase',
          padding: '14px 22px', border: `1px solid ${T.ink}`, borderRadius: 999,
        }}>All essays →</span>
      </div>

      <C_Footer onNav={onNav}/>
    </div>
  );
}

// ── CONTACT ─────────────────────────────────────────────────
function C_Contact({ onNav }) {
  const T = TOK_C;
  return (
    <div style={{ background: T.bg, color: T.ink, minHeight: '100vh', fontFamily: T.sans }}>
      <C_Nav active="contact" onNav={onNav}/>

      <div style={{ padding: '80px 56px 56px', display: 'grid',
        gridTemplateColumns: '180px 1fr 1fr', gap: 40, alignItems: 'end',
        borderBottom: `1px solid ${T.line}` }}>
        <C_Numeral n="§ V" style={{ fontSize: 120, fontStyle: 'normal' }}/>
        <div>
          <C_Caps>Closing chapter · Write to me</C_Caps>
          <div style={{
            marginTop: 16, fontFamily: T.serif, fontSize: 140, lineHeight: 0.9,
            letterSpacing: -6,
            fontVariationSettings: '"opsz" 144, "SOFT" 80',
          }}>
            <em style={{ color: T.accent }}>Contact.</em>
          </div>
        </div>
        <div style={{
          fontFamily: T.serif, fontSize: 22, lineHeight: 1.45, color: T.ink2,
          fontVariationSettings: '"opsz" 48', fontStyle: 'italic',
          paddingBottom: 18, maxWidth: 420,
        }}>
          The form is preferred. I read every message. Replies come
          within a day, usually by evening Cairo time.
        </div>
      </div>

      <div style={{
        padding: '64px 56px',
        display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 80,
      }}>
        {/* Letter form */}
        <form onSubmit={e => e.preventDefault()} style={{
          padding: 48, background: T.bg3, border: `1px solid ${T.line}`,
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute', top: -14, left: 48, background: T.bg3,
            padding: '0 14px',
          }}>
            <C_Caps color={T.accent}>A letter to Abanoub</C_Caps>
          </div>

          <div style={{
            fontFamily: T.serif, fontSize: 28, lineHeight: 1.4,
            fontVariationSettings: '"opsz" 48', fontStyle: 'italic', color: T.ink,
          }}>
            Dear Abanoub,
          </div>
          <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div>
              <C_Caps>My name is</C_Caps>
              <input placeholder="Sarah Malek" style={{
                marginTop: 8, width: '100%', padding: '10px 0',
                background: 'transparent', border: 'none',
                borderBottom: `1px solid ${T.line}`,
                fontFamily: T.serif, fontSize: 22, color: T.ink,
                fontVariationSettings: '"opsz" 36', outline: 'none',
              }}/>
            </div>
            <div>
              <C_Caps>And you can reach me at</C_Caps>
              <input placeholder="sarah@brand.com" style={{
                marginTop: 8, width: '100%', padding: '10px 0',
                background: 'transparent', border: 'none',
                borderBottom: `1px solid ${T.line}`,
                fontFamily: T.serif, fontSize: 22, color: T.ink,
                fontVariationSettings: '"opsz" 36', outline: 'none',
              }}/>
            </div>
            <div>
              <C_Caps>I’d like to commission</C_Caps>
              <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {['WordPress build', 'Webflow build', 'Performance audit', 'SEO audit', 'Retainer', 'Not sure yet'].map((t, i) => (
                  <span key={t} style={{
                    padding: '8px 16px', border: `1px solid ${T.line}`,
                    background: i === 0 ? T.accent : T.bg,
                    color: i === 0 ? T.bg : T.ink,
                    fontFamily: T.mono, fontSize: 10, letterSpacing: 1.5,
                    textTransform: 'uppercase', cursor: 'pointer', borderRadius: 999,
                  }}>{t}</span>
                ))}
              </div>
            </div>
            <div>
              <C_Caps>My budget is roughly</C_Caps>
              <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
                {['< $2k', '$2–5k', '$5–10k', '$10k+', 'open'].map((t, i) => (
                  <span key={t} style={{
                    padding: '8px 16px', border: `1px solid ${T.line}`,
                    background: i === 2 ? T.ink : T.bg,
                    color: i === 2 ? T.bg : T.ink,
                    fontFamily: T.mono, fontSize: 10, letterSpacing: 1.5,
                    textTransform: 'uppercase', cursor: 'pointer',
                  }}>{t}</span>
                ))}
              </div>
            </div>
            <div>
              <C_Caps>Here is what I’m trying to do</C_Caps>
              <textarea rows={6} placeholder="Our current WordPress site takes 4 seconds to load on mobile. We ship a lot of content but ranking has plateaued. We’d love a technical audit and a plan..." style={{
                marginTop: 8, width: '100%', padding: '14px 0',
                background: 'transparent', border: 'none',
                borderBottom: `1px solid ${T.line}`,
                fontFamily: T.serif, fontSize: 18, color: T.ink, resize: 'none',
                fontVariationSettings: '"opsz" 36', outline: 'none', lineHeight: 1.5,
              }}/>
            </div>
          </div>

          <div style={{
            marginTop: 36, display: 'flex', justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <div style={{
              fontFamily: T.serif, fontSize: 22, fontStyle: 'italic',
              fontVariationSettings: '"opsz" 48',
            }}>
              Kindly,<br/>
              <span style={{ color: T.mute }}>— your name here</span>
            </div>
            <button style={{
              padding: '16px 28px', background: T.accent, color: T.bg,
              border: 'none', cursor: 'pointer', borderRadius: 999,
              fontFamily: T.mono, fontSize: 11, letterSpacing: 2,
              textTransform: 'uppercase',
            }}>Send the letter ✉</button>
          </div>
        </form>

        {/* Direct channels */}
        <div>
          <C_Caps>Direct channels</C_Caps>
          <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 0,
            border: `1px solid ${T.line}` }}>
            {[
              ['Email', 'hello@akstudio.me', 'reply within a day'],
              ['LinkedIn', 'linkedin.com/in/abanoubkhalil', 'for agencies & recruiters'],
              ['GitHub', 'github.com/akstudio', 'see the code'],
              ['CV', 'akstudio.me/cv.pdf', 'the full résumé'],
              ['Timezone', 'Africa / Cairo · GMT+2', 'working 10:00–19:00'],
            ].map(([k, v, s]) => (
              <div key={k} style={{
                padding: 24, borderBottom: `1px solid ${T.line}`, background: T.bg3,
                cursor: 'pointer',
              }}>
                <C_Caps color={T.accent}>{k}</C_Caps>
                <div style={{
                  marginTop: 6, fontFamily: T.serif, fontSize: 22,
                  fontVariationSettings: '"opsz" 48',
                }}>{v}</div>
                <div style={{ marginTop: 4, fontSize: 13, color: T.mute, fontStyle: 'italic' }}>— {s}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 32 }}>
            <C_Caps>Currently</C_Caps>
            <div style={{
              marginTop: 16, padding: 24, background: T.accentSoft,
              border: `1px solid ${T.accent}`,
            }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ width: 8, height: 8, borderRadius: 8, background: T.accent }}/>
                <C_Caps color={T.accentInk}>Accepting work · Q3 2026</C_Caps>
              </div>
              <div style={{
                marginTop: 12, fontFamily: T.serif, fontSize: 20, lineHeight: 1.35,
                fontVariationSettings: '"opsz" 48', color: T.accentInk,
              }}>
                <em>Two open slots.</em> Performance work can start
                within the week. Full builds, within the month.
              </div>
            </div>
          </div>
        </div>
      </div>

      <C_Footer onNav={onNav}/>
    </div>
  );
}

Object.assign(window, { C_Services, C_Work, C_Blog, C_Post, C_Contact });
