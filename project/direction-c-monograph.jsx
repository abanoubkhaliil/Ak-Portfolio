// Direction C — "Archive / Monograph"
// Cream off-white, Fraunces serif, vermilion accent, first-person voice,
// oversized numerals, footnote metadata, asymmetric grids.

const TOK_C = {
  bg:    '#F1EBDF',   // cream
  bg2:   '#E8E0CE',   // deeper cream
  bg3:   '#FAF6EC',   // paper highlight
  ink:   '#151410',   // deep ink
  ink2:  '#3A3630',
  mute:  '#8A8478',
  line:  '#D4CBB7',
  lineSoft: '#E2D9C5',
  accent: '#E14328', // vermilion
  accentInk: '#A82E18',
  accentSoft: '#F6D8CF',

  // Fraunces is optical-sized; use font-variation-settings for display vs text.
  serif: '"Fraunces", "Playfair Display", Georgia, serif',
  sans:  '"General Sans", "Inter", system-ui, sans-serif',
  mono:  '"JetBrains Mono", ui-monospace, Menlo, monospace',
};

// ── Shared C primitives ─────────────────────────────────────
function C_Caps({ children, color, style }) {
  const T = TOK_C;
  return (
    <span style={{
      fontFamily: T.mono, fontSize: 10, letterSpacing: 1.5,
      textTransform: 'uppercase', color: color || T.mute,
      ...style,
    }}>{children}</span>
  );
}

function C_Display({ children, size = 120, style }) {
  const T = TOK_C;
  return (
    <span style={{
      fontFamily: T.serif, fontSize: size, lineHeight: 0.92,
      letterSpacing: -0.02 * size,
      fontVariationSettings: '"opsz" 144, "SOFT" 100, "WONK" 0',
      fontWeight: 400, color: T.ink,
      ...style,
    }}>{children}</span>
  );
}

function C_Numeral({ n, style }) {
  const T = TOK_C;
  return (
    <span style={{
      fontFamily: T.serif, fontSize: 56, lineHeight: 1,
      fontStyle: 'italic',
      fontVariationSettings: '"opsz" 72',
      color: T.accent, display: 'inline-block',
      ...style,
    }}>{n}</span>
  );
}

function C_Rule({ color, style }) {
  const T = TOK_C;
  return <div style={{ height: 1, background: color || T.line, width: '100%', ...style }}/>;
}

function C_Nav({ active, onNav }) {
  const T = TOK_C;
  const items = ['about','services','work','blog','contact'];
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
      padding: '28px 56px 18px', borderBottom: `1px solid ${T.line}`,
      background: T.bg,
    }}>
      <div onClick={() => onNav('home')} style={{ cursor: 'pointer', lineHeight: 1 }}>
        <div style={{
          fontFamily: T.serif, fontStyle: 'italic', fontSize: 36,
          fontVariationSettings: '"opsz" 72', lineHeight: 0.9, color: T.ink,
        }}>
          Abanoub Khalil
          <span style={{ color: T.accent }}>.</span>
        </div>
        <div style={{ marginTop: 4, display: 'flex', gap: 10, alignItems: 'center' }}>
          <C_Caps>№ 003 · The monograph</C_Caps>
          <span style={{ color: T.mute }}>·</span>
          <C_Caps>Est. 2019</C_Caps>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
        {items.map((p, i) => (
          <div key={p} onClick={() => onNav(p)} style={{
            cursor: 'pointer', display: 'flex', flexDirection: 'column',
            alignItems: 'center', gap: 2,
          }}>
            <span style={{
              fontFamily: T.mono, fontSize: 9, color: T.mute, letterSpacing: 1,
            }}>{String(i+1).padStart(2,'0')}</span>
            <span style={{
              fontFamily: T.serif, fontSize: 20,
              fontStyle: active === p ? 'italic' : 'normal',
              fontVariationSettings: '"opsz" 36',
              color: active === p ? T.accent : T.ink,
              textTransform: 'lowercase',
              borderBottom: active === p ? `1.5px solid ${T.accent}` : '1.5px solid transparent',
              paddingBottom: 2,
            }}>{p}</span>
          </div>
        ))}
        <div style={{
          marginLeft: 12, padding: '10px 16px',
          border: `1px solid ${T.ink}`, borderRadius: 999,
          display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer',
          background: T.ink, color: T.bg,
        }} onClick={() => onNav('contact')}>
          <span style={{
            width: 6, height: 6, borderRadius: 6, background: '#6FC18A',
          }}/>
          <span style={{
            fontFamily: T.mono, fontSize: 10, letterSpacing: 1.5,
            textTransform: 'uppercase',
          }}>Commission a project</span>
        </div>
      </div>
    </div>
  );
}

function C_Footer({ onNav }) {
  const T = TOK_C;
  return (
    <div style={{
      background: T.bg2, padding: '64px 56px 28px',
      borderTop: `1px solid ${T.line}`, position: 'relative',
    }}>
      {/* Huge editorial mark */}
      <div style={{
        position: 'absolute', right: 56, bottom: -30,
        fontFamily: T.serif, fontSize: 260, lineHeight: 0.85,
        color: T.ink, opacity: 0.06, letterSpacing: -8,
        fontVariationSettings: '"opsz" 144',
        pointerEvents: 'none',
      }}>ak</div>

      <div style={{
        display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 40,
        position: 'relative', zIndex: 1,
      }}>
        <div>
          <C_Caps>Colophon</C_Caps>
          <div style={{
            marginTop: 18, fontFamily: T.serif, fontSize: 28, lineHeight: 1.25,
            color: T.ink, maxWidth: 380,
            fontVariationSettings: '"opsz" 48',
          }}>
            Set in <em style={{ color: T.accent }}>Fraunces</em> &amp; General Sans.
            Hand-built in Cairo. Updated when the work changes —
            <em> not on a schedule</em>.
          </div>
        </div>
        {[
          { t: 'Pages', l: ['home','about','services','work'] },
          { t: 'Writing', l: ['blog','ai','uses','policy'] },
          { t: 'Channels', l: ['email','linkedin','github','cv'] },
        ].map(col => (
          <div key={col.t}>
            <C_Caps>{col.t}</C_Caps>
            <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {col.l.map(x => (
                <span key={x} onClick={() => PAGES.find(p => p.id === x) && onNav(x)}
                  style={{
                    fontFamily: T.serif, fontSize: 20, color: T.ink,
                    textTransform: 'capitalize', cursor: 'pointer',
                    display: 'flex', justifyContent: 'space-between',
                    borderBottom: `1px solid ${T.lineSoft}`,
                    paddingBottom: 6,
                  }}>
                  <span>{x}</span>
                  <span style={{ color: T.mute, fontFamily: T.mono, fontSize: 11 }}>↗</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: 56, paddingTop: 20, borderTop: `1px solid ${T.line}`,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        position: 'relative', zIndex: 1,
      }}>
        <C_Caps>© 2026 Abanoub Khalil · Monograph edition</C_Caps>
        <C_Caps>Cairo ↦ Anywhere</C_Caps>
        <C_Caps>akstudio.me</C_Caps>
      </div>
    </div>
  );
}

Object.assign(window, { TOK_C, C_Caps, C_Display, C_Numeral, C_Rule, C_Nav, C_Footer });
