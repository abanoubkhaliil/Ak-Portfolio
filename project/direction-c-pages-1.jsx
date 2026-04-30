// Direction C — Pages part 1: Home, About, Services, Work, Contact

// ── HOME ────────────────────────────────────────────────────
function C_Home({ onNav }) {
  const T = TOK_C;
  return (
    <div style={{ background: T.bg, color: T.ink, minHeight: '100vh',
      fontFamily: T.sans }}>
      <C_Nav active="home" onNav={onNav}/>

      {/* HERO — oversized name + editorial pull-quote */}
      <div style={{ padding: '72px 56px 80px', position: 'relative' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60,
          alignItems: 'end',
        }}>
          <div>
            <C_Caps>Volume 003 · A working monograph</C_Caps>
            <div style={{
              marginTop: 32,
              fontFamily: T.serif, fontSize: 220, lineHeight: 0.86,
              letterSpacing: -8, color: T.ink,
              fontVariationSettings: '"opsz" 144, "SOFT" 50, "WONK" 0',
            }}>
              Abanoub<br/>
              <em style={{ color: T.accent,
                fontVariationSettings: '"opsz" 144, "SOFT" 100, "WONK" 1',
              }}>Khalil</em>
              <span style={{ color: T.accent }}>.</span>
            </div>
          </div>
          <div style={{ paddingBottom: 24 }}>
            <div style={{
              fontFamily: T.serif, fontSize: 34, lineHeight: 1.2,
              color: T.ink, fontStyle: 'italic',
              fontVariationSettings: '"opsz" 72, "SOFT" 100',
              borderLeft: `3px solid ${T.accent}`, paddingLeft: 24,
            }}>
              “I build the kind of WordPress and Webflow sites that
              load in under two seconds, rank on the first page,
              and don’t need a rewrite in eighteen months.”
            </div>
            <div style={{
              marginTop: 20, fontFamily: T.mono, fontSize: 11,
              color: T.mute, letterSpacing: 1, textTransform: 'uppercase',
            }}>— from the opening essay, p. 01</div>
          </div>
        </div>

        {/* Tombstone info-strip under the name */}
        <div style={{
          marginTop: 56, paddingTop: 24, borderTop: `1px solid ${T.line}`,
          display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 24,
        }}>
          {[
            ['Role',     'Senior developer'],
            ['Stack',    'WordPress · Webflow · ACF · PHP'],
            ['Focus',    'Performance · SEO · CMS architecture'],
            ['Based in', 'Cairo, Egypt · GMT+2'],
            ['Status',   'Available — Q3 2026'],
          ].map(([k, v]) => (
            <div key={k}>
              <C_Caps>{k}</C_Caps>
              <div style={{
                marginTop: 8, fontFamily: T.serif, fontSize: 20, lineHeight: 1.25,
                fontVariationSettings: '"opsz" 36',
              }}>{v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* SELECTED WORKS — numbered index with preview plate */}
      <div style={{ padding: '0 56px 80px' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
          marginBottom: 28,
        }}>
          <div>
            <C_Caps>§ I</C_Caps>
            <div style={{
              fontFamily: T.serif, fontSize: 72, lineHeight: 1,
              letterSpacing: -2, marginTop: 8,
              fontVariationSettings: '"opsz" 144',
            }}>
              Selected <em style={{ color: T.accent }}>works</em>.
            </div>
          </div>
          <span onClick={() => onNav('work')} style={{
            fontFamily: T.mono, fontSize: 12, color: T.ink, cursor: 'pointer',
            textTransform: 'uppercase', letterSpacing: 1.5,
            borderBottom: `1px solid ${T.ink}`, paddingBottom: 4,
          }}>View the full index →</span>
        </div>

        {WORK_DATA.slice(0, 5).map((w, i) => (
          <div key={w.n} onClick={() => onNav('work')} style={{
            display: 'grid', gridTemplateColumns: '90px 1.5fr 1fr 1fr 100px 40px',
            gap: 24, alignItems: 'center',
            padding: '28px 0', borderTop: `1px solid ${T.line}`,
            cursor: 'pointer',
          }}>
            <C_Numeral n={w.n} style={{ fontSize: 64 }}/>
            <div>
              <div style={{
                fontFamily: T.serif, fontSize: 32,
                fontVariationSettings: '"opsz" 72',
                lineHeight: 1.1,
              }}>{w.p}</div>
              <div style={{
                marginTop: 6, fontFamily: T.mono, fontSize: 11,
                color: T.mute, textTransform: 'uppercase', letterSpacing: 1,
              }}>{w.s}</div>
            </div>
            <div>
              <C_Caps>Role</C_Caps>
              <div style={{ marginTop: 4, fontSize: 14, color: T.ink2 }}>{w.r}</div>
            </div>
            <div>
              <C_Caps>LCP · Year</C_Caps>
              <div style={{ marginTop: 4, fontSize: 14, color: T.ink2 }}>
                {w.l} · {w.y}
              </div>
            </div>
            <div style={{
              height: 56, width: 80, background: w.col,
              border: `1px solid ${T.line}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: T.serif, fontStyle: 'italic', fontSize: 14,
              fontVariationSettings: '"opsz" 36', color: T.ink,
            }}>fig. {i+1}</div>
            <span style={{
              fontFamily: T.serif, fontSize: 28, color: T.accent,
            }}>→</span>
          </div>
        ))}
      </div>

      {/* OPENING ESSAY */}
      <div style={{
        background: T.bg3, padding: '80px 56px',
        borderTop: `1px solid ${T.line}`, borderBottom: `1px solid ${T.line}`,
      }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 80,
          maxWidth: 1400,
        }}>
          <div>
            <C_Caps>§ II · Opening essay</C_Caps>
            <div style={{
              fontFamily: T.serif, fontSize: 64, lineHeight: 1,
              letterSpacing: -1.5, marginTop: 16,
              fontVariationSettings: '"opsz" 144',
            }}>
              On doing<br/>
              <em style={{ color: T.accent }}>less,</em><br/>
              on purpose.
            </div>
            <div style={{
              marginTop: 28, fontFamily: T.mono, fontSize: 11,
              color: T.mute, letterSpacing: 1.5, textTransform: 'uppercase',
            }}>≈ 6 min · Abanoub, writing</div>
          </div>
          <div style={{
            columnCount: 2, columnGap: 40, columnRule: `1px solid ${T.lineSoft}`,
            fontFamily: T.serif, fontSize: 18, lineHeight: 1.55, color: T.ink2,
            fontVariationSettings: '"opsz" 14',
          }}>
            <p style={{ marginTop: 0 }}>
              <span style={{
                fontSize: 68, float: 'left', lineHeight: 0.85,
                paddingRight: 10, paddingTop: 6, color: T.accent,
                fontVariationSettings: '"opsz" 144', fontWeight: 500,
              }}>I</span>
              think most portfolio sites try to do too much.
              They shout. They animate. They narrate a journey.
              What my clients actually want to know, in the first
              ten seconds, is whether I can ship a website that
              is quietly good at its job — and whether it will still
              be quietly good eighteen months from now.
            </p>
            <p>
              So this is a monograph, not a showreel. Each page
              stands on its own. The work is listed without adjectives.
              The essays are long, because short ones rarely tell the
              truth about engineering. <em>Read what helps.
              Skip what doesn’t.</em>
            </p>
            <p>
              If you’re here because a friend told you I can make
              a slow WooCommerce store fast again — yes, and
              there’s a page for that. If you’re here because you
              read one of the llms.txt essays — hello, welcome,
              you can stay as long as you like.
            </p>
            <span onClick={() => onNav('about')} style={{
              fontFamily: T.mono, fontSize: 11, color: T.accent,
              letterSpacing: 1.5, textTransform: 'uppercase',
              cursor: 'pointer', borderBottom: `1px solid ${T.accent}`,
            }}>Continue the essay in About →</span>
          </div>
        </div>
      </div>

      {/* DISCIPLINES */}
      <div style={{ padding: '80px 56px' }}>
        <C_Caps>§ III · Disciplines</C_Caps>
        <div style={{
          fontFamily: T.serif, fontSize: 72, lineHeight: 1,
          letterSpacing: -2, marginTop: 8, marginBottom: 40,
          fontVariationSettings: '"opsz" 144',
        }}>
          Five things I do<br/>
          <em style={{ color: T.accent }}>well enough to charge for.</em>
        </div>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 0,
          border: `1px solid ${T.line}`,
        }}>
          {SERVICES_DATA.map((s, i) => (
            <div key={s.n} onClick={() => onNav('services')} style={{
              padding: 28, cursor: 'pointer',
              borderRight: i < 4 ? `1px solid ${T.line}` : 'none',
              background: T.bg3, minHeight: 280,
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            }}>
              <div>
                <C_Numeral n={s.n} style={{ fontSize: 44 }}/>
                <div style={{
                  marginTop: 18, fontFamily: T.serif, fontSize: 22, lineHeight: 1.2,
                  fontVariationSettings: '"opsz" 48',
                }}>{s.t}</div>
              </div>
              <div>
                <C_Caps color={T.accent}>{s.price}</C_Caps>
                <div style={{
                  marginTop: 4, fontFamily: T.mono, fontSize: 10,
                  color: T.mute, letterSpacing: 1, textTransform: 'uppercase',
                }}>{s.dur}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PROOF STRIP */}
      <div style={{
        background: T.ink, color: T.bg, padding: '64px 56px',
      }}>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 40,
          alignItems: 'end',
        }}>
          {[
            { k: 'Sites shipped', v: '40+', s: 'across wp & webflow' },
            { k: 'Avg LCP', v: '1.6s', s: 'measured on mobile 4G' },
            { k: 'Years', v: '06', s: 'since 2019 · full time' },
            { k: 'Currently', v: 'InVitro', s: 'Capital · lead dev' },
          ].map(x => (
            <div key={x.k}>
              <C_Caps color="rgba(241,235,223,0.5)">{x.k}</C_Caps>
              <div style={{
                marginTop: 10, fontFamily: T.serif, fontSize: 92, lineHeight: 0.95,
                letterSpacing: -2,
                fontVariationSettings: '"opsz" 144',
              }}>
                <em style={{ color: T.accent }}>{x.v}</em>
              </div>
              <div style={{ marginTop: 8, fontSize: 13, color: 'rgba(241,235,223,0.7)' }}>{x.s}</div>
            </div>
          ))}
        </div>
      </div>

      {/* READING */}
      <div style={{ padding: '80px 56px' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
          marginBottom: 32,
        }}>
          <div>
            <C_Caps>§ IV · From the reading room</C_Caps>
            <div style={{
              fontFamily: T.serif, fontSize: 72, lineHeight: 1,
              letterSpacing: -2, marginTop: 8,
              fontVariationSettings: '"opsz" 144',
            }}>
              Writing, mostly <em style={{ color: T.accent }}>technical</em>.
            </div>
          </div>
          <span onClick={() => onNav('blog')} style={{
            fontFamily: T.mono, fontSize: 12, color: T.ink, cursor: 'pointer',
            textTransform: 'uppercase', letterSpacing: 1.5,
            borderBottom: `1px solid ${T.ink}`, paddingBottom: 4,
          }}>All essays →</span>
        </div>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1,
          background: T.line, border: `1px solid ${T.line}`,
        }}>
          {BLOG_DATA.slice(0,3).map(b => (
            <div key={b.n} onClick={() => onNav('post')} style={{
              background: T.bg3, padding: 32, cursor: 'pointer',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              minHeight: 260,
            }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between',
                  alignItems: 'baseline' }}>
                  <C_Numeral n={b.n} style={{ fontSize: 40 }}/>
                  <C_Caps>{b.cat}</C_Caps>
                </div>
                <div style={{
                  marginTop: 20, fontFamily: T.serif, fontSize: 26, lineHeight: 1.2,
                  fontVariationSettings: '"opsz" 48',
                }}>{b.t}</div>
              </div>
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                marginTop: 20,
              }}>
                <C_Caps>{b.date} · {b.read}</C_Caps>
                <span style={{ color: T.accent, fontFamily: T.serif, fontSize: 24 }}>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* COMMISSION CTA */}
      <div style={{
        background: T.accent, color: T.bg, padding: '96px 56px',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', right: -60, top: -60,
          fontFamily: T.serif, fontSize: 420, lineHeight: 0.8,
          color: 'rgba(255,255,255,0.12)', letterSpacing: -14,
          fontVariationSettings: '"opsz" 144',
          pointerEvents: 'none',
        }}><em>?</em></div>
        <div style={{ maxWidth: 900, position: 'relative', zIndex: 1 }}>
          <C_Caps color="rgba(255,255,255,0.7)">§ V · Closing note</C_Caps>
          <div style={{
            marginTop: 20,
            fontFamily: T.serif, fontSize: 96, lineHeight: 0.95,
            letterSpacing: -2,
            fontVariationSettings: '"opsz" 144, "SOFT" 100',
          }}>
            Have a website that needs to be <em>good again?</em>
          </div>
          <div onClick={() => onNav('contact')} style={{
            marginTop: 32, display: 'inline-flex', alignItems: 'center', gap: 14,
            padding: '18px 28px', background: T.bg, color: T.ink,
            cursor: 'pointer', borderRadius: 999,
            fontFamily: T.mono, fontSize: 12, letterSpacing: 2,
            textTransform: 'uppercase',
          }}>
            Write to me →
          </div>
        </div>
      </div>

      <C_Footer onNav={onNav}/>
    </div>
  );
}

// ── ABOUT ───────────────────────────────────────────────────
function C_About({ onNav }) {
  const T = TOK_C;
  return (
    <div style={{ background: T.bg, color: T.ink, minHeight: '100vh', fontFamily: T.sans }}>
      <C_Nav active="about" onNav={onNav}/>

      {/* Chapter head */}
      <div style={{ padding: '80px 56px 56px', display: 'grid',
        gridTemplateColumns: '180px 1fr 1fr', gap: 40, alignItems: 'end',
        borderBottom: `1px solid ${T.line}` }}>
        <C_Numeral n="§ I" style={{ fontSize: 120, fontStyle: 'normal' }}/>
        <div>
          <C_Caps>Chapter one · The developer</C_Caps>
          <div style={{
            marginTop: 16, fontFamily: T.serif, fontSize: 140, lineHeight: 0.9,
            letterSpacing: -6,
            fontVariationSettings: '"opsz" 144, "SOFT" 80',
          }}>
            <em style={{ color: T.accent }}>About.</em>
          </div>
        </div>
        <div style={{ paddingBottom: 18 }}>
          <C_Caps>Filed under</C_Caps>
          <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {['Cairo', 'Senior', 'WordPress', 'Webflow', 'Performance', 'SEO'].map(t => (
              <span key={t} style={{
                padding: '6px 12px', border: `1px solid ${T.line}`,
                fontFamily: T.mono, fontSize: 10, letterSpacing: 1,
                textTransform: 'uppercase', background: T.bg3,
              }}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Long-form first-person */}
      <div style={{ padding: '64px 56px', display: 'grid',
        gridTemplateColumns: '1fr 2fr', gap: 80 }}>
        <div>
          <C_Caps>Opening paragraph</C_Caps>
          <div style={{
            marginTop: 20, fontFamily: T.serif, fontSize: 42, lineHeight: 1.1,
            letterSpacing: -0.5,
            fontVariationSettings: '"opsz" 72, "SOFT" 80',
            fontStyle: 'italic', color: T.accentInk,
          }}>
            The short version: I have been shipping websites for six years,
            mostly for founders who were let down by their last developer.
          </div>
        </div>
        <div style={{
          columnCount: 2, columnGap: 40, columnRule: `1px solid ${T.lineSoft}`,
          fontFamily: T.serif, fontSize: 19, lineHeight: 1.6, color: T.ink2,
          fontVariationSettings: '"opsz" 14',
        }}>
          <p style={{ marginTop: 0 }}>
            <span style={{
              fontSize: 84, float: 'left', lineHeight: 0.82,
              paddingRight: 12, paddingTop: 4, color: T.accent,
              fontVariationSettings: '"opsz" 144',
            }}>I</span>
            started building sites in 2019 out of a small apartment in Cairo,
            the way a lot of developers do — freelance, a patchwork of clients,
            a stack I was making up as I went. By 2021 the stack had narrowed to
            what I actually liked: WordPress with ACF Pro for anything structural,
            Webflow for anything that needed to move fast.
          </p>
          <p>
            In 2024 I joined InVitro Capital as a senior developer and took over
            four of their brands — AllCare, AllRx, Electricians-LA, and the flagship
            InVitroCapital.com. Four sites, one person, one consistent design system.
            The brief was: <em>make them fast, make them rank, make them not embarrass us.</em>
          </p>
          <p>
            What I’ve found, over six years of this work, is that most websites
            don’t need to be rewritten. They need someone to sit with them for
            a week and make thirty boring decisions in a row. I like making
            those decisions. That is, in a sentence, the pitch.
          </p>
          <p>
            When I’m not writing WordPress, I’m usually writing about it —
            essays on CMS architecture, performance tuning, and lately
            on <em>llms.txt</em> and how AI language models discover content.
          </p>
        </div>
      </div>

      <C_Rule/>

      {/* Timeline — biographical */}
      <div style={{ padding: '72px 56px' }}>
        <C_Caps>§ II · A brief chronology</C_Caps>
        <div style={{
          fontFamily: T.serif, fontSize: 72, lineHeight: 1,
          letterSpacing: -2, marginTop: 8, marginBottom: 48,
          fontVariationSettings: '"opsz" 144',
        }}>
          Six years, <em style={{ color: T.accent }}>briefly.</em>
        </div>
        {[
          ['2026', 'Currently', 'Senior developer at InVitro Capital. Leading four-brand portfolio. Writing more.'],
          ['2025', 'Breakthrough year', 'Shipped AllCare.ai, AllRx.ai and Electricians-LA. Moved portfolio LCP average under 2s.'],
          ['2024', 'Went in-house', 'Joined InVitro Capital as senior developer. Built shared design system for four brands.'],
          ['2023', 'Webflow era', 'Added Webflow + Finsweet + Relume to the stack. Meezy, Kaii Lab, Rainman.'],
          ['2022', 'Agency work', 'Freelance for Beltone Holding, Asfour Crystal, Obourplast. First enterprise clients.'],
          ['2021', 'Learned ACF', 'Standardised on WordPress + ACF Pro + custom PHP. First properly-engineered builds.'],
          ['2019', 'Beginning', 'First freelance contract. Small theme customisations, big curiosity.'],
        ].map(([y, t, d], i) => (
          <div key={y} style={{
            display: 'grid', gridTemplateColumns: '120px 200px 1fr 80px', gap: 32,
            padding: '28px 0', borderTop: `1px solid ${T.line}`, alignItems: 'baseline',
          }}>
            <C_Numeral n={y} style={{ fontSize: 44, fontStyle: 'italic' }}/>
            <div style={{
              fontFamily: T.serif, fontSize: 24,
              fontVariationSettings: '"opsz" 48',
            }}>{t}</div>
            <div style={{ fontSize: 16, lineHeight: 1.55, color: T.ink2, maxWidth: 640 }}>{d}</div>
            <span style={{
              fontFamily: T.mono, fontSize: 10, color: T.mute,
              textTransform: 'uppercase', letterSpacing: 1, textAlign: 'right',
            }}>p. {String(i+1).padStart(2,'0')}</span>
          </div>
        ))}
      </div>

      {/* Principles */}
      <div style={{ background: T.bg3, padding: '80px 56px',
        borderTop: `1px solid ${T.line}`, borderBottom: `1px solid ${T.line}` }}>
        <C_Caps>§ III · Working principles</C_Caps>
        <div style={{
          fontFamily: T.serif, fontSize: 64, lineHeight: 1,
          letterSpacing: -1.5, marginTop: 8, marginBottom: 48,
          fontVariationSettings: '"opsz" 144',
        }}>
          What I <em style={{ color: T.accent }}>believe</em>, after six years.
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0,
          border: `1px solid ${T.line}`, background: T.bg }}>
          {[
            ['01', 'Boring beats clever.', 'A five-year-old WordPress plugin with a good track record is almost always better than a new Next.js rewrite for a five-page site.'],
            ['02', 'Performance is design.', 'If the site loads in four seconds on mobile, the rest of the design does not matter. LCP, CLS and INP are visual design decisions.'],
            ['03', 'One developer, fewer bugs.', 'A single person who owns the whole stack ships fewer handoff defects than a team of four who share it. I work in small scopes on purpose.'],
            ['04', 'Content architecture first.', 'Before any pixel, I design the ACF field structure or Webflow collection schema. Everything downstream gets easier.'],
            ['05', 'Write things down.', 'Every project gets a README. Every decision gets a reason. Future-me reads these more than future-clients do.'],
            ['06', 'Ship, then polish.', 'A live site teaches me more in a week than a staging site does in a month. Launch earlier than feels comfortable.'],
          ].map(([n, t, d]) => (
            <div key={n} style={{
              padding: 32, borderRight: `1px solid ${T.line}`,
              borderBottom: `1px solid ${T.line}`, minHeight: 260,
            }}>
              <C_Numeral n={n} style={{ fontSize: 44 }}/>
              <div style={{
                marginTop: 18, fontFamily: T.serif, fontSize: 28, lineHeight: 1.15,
                fontVariationSettings: '"opsz" 72, "SOFT" 100',
                fontStyle: 'italic',
              }}>{t}</div>
              <div style={{ marginTop: 14, fontSize: 14, lineHeight: 1.55, color: T.ink2 }}>{d}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Stack */}
      <div style={{ padding: '72px 56px' }}>
        <C_Caps>§ IV · The stack, annotated</C_Caps>
        <div style={{
          fontFamily: T.serif, fontSize: 56, lineHeight: 1,
          letterSpacing: -1.5, marginTop: 8, marginBottom: 40,
          fontVariationSettings: '"opsz" 144',
        }}>
          Tools I use, <em style={{ color: T.accent }}>with notes.</em>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 40 }}>
          {[
            ['Core', ['WordPress · daily driver for anything CMS-heavy',
                     'ACF Pro · every field architecture starts here',
                     'Webflow · when design needs to move fast',
                     'PHP · custom post types, REST extensions']],
            ['Performance', ['WP Rocket · opinionated caching defaults',
                             'Perfmatters · script control at route level',
                             'ShortPixel · image pipelines that don’t lie',
                             'Lighthouse CI · regression gating']],
            ['SEO & findability', ['SEMrush · technical audits',
                                   'RankMath · schema at scale',
                                   'llms.txt · AI language-model indexing',
                                   'Search Console · the only analytics I trust']],
            ['Workflow', ['Cursor AI · PR-size refactors',
                          'GitHub · everything is a commit',
                          'Figma · handoff inspection',
                          'Linear · one project, one inbox']],
          ].map(([cat, items]) => (
            <div key={cat} style={{
              padding: 32, border: `1px solid ${T.line}`, background: T.bg3,
            }}>
              <C_Caps color={T.accent}>{cat}</C_Caps>
              <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
                {items.map(x => {
                  const [name, note] = x.split(' · ');
                  return (
                    <div key={name} style={{
                      display: 'grid', gridTemplateColumns: '180px 1fr', gap: 16,
                      alignItems: 'baseline', paddingBottom: 10,
                      borderBottom: `1px solid ${T.lineSoft}`,
                    }}>
                      <span style={{
                        fontFamily: T.serif, fontSize: 20,
                        fontVariationSettings: '"opsz" 36',
                      }}>{name}</span>
                      <span style={{ fontSize: 13, color: T.ink2, lineHeight: 1.5 }}>
                        <em>— {note}</em>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <C_Footer onNav={onNav}/>
    </div>
  );
}

Object.assign(window, { C_Home, C_About });
