'use client'

import { useState, useRef, useCallback } from 'react'
import { CameraCapture } from '@/components/camera/CameraCapture'

const COLORS = [
  { label: 'Ciano',    value: '#46ecff' },
  { label: 'Verde',    value: '#85ff00' },
  { label: 'Rosa',     value: '#ff0066' },
  { label: 'Amarelo',  value: '#e5ff00' },
  { label: 'Laranja',  value: '#ff9600' },
]

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: '#1a1a1a',
  border: '1.5px solid #333',
  borderRadius: 10,
  padding: '14px 16px',
  color: '#fff',
  fontSize: 15,
  marginBottom: 10,
  outline: 'none',
  fontFamily: "'Segma', sans-serif",
}

export default function PreviewPage() {
  const [step, setStep]         = useState(1)
  const [color, setColor]       = useState('#46ecff')
  const [photo, setPhoto]       = useState<string | null>(null)
  const [name, setName]         = useState('')
  const [position, setPosition] = useState('')

  const cardRef = useRef<HTMLDivElement>(null)

  const downloadCard = useCallback(async () => {
    if (!cardRef.current) return
    const { toPng } = await import('html-to-image')
    try {
      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 3,
        skipFonts: true,
      })
      const link = document.createElement('a')
      const slug = name.trim() ? `-${name.trim().toLowerCase().replace(/\s+/g, '-')}` : ''
      link.download = `icons4u-sticker${slug}.png`
      link.href = dataUrl
      link.click()
    } catch (err) {
      console.error('html-to-image error:', err)
      alert('Erro ao gerar imagem. Verifique o console para detalhes.')
    }
  }, [])

  const restart = useCallback(() => {
    setStep(1)
    setPhoto(null)
    setName('')
    setPosition('')
  }, [])

  return (
    <div style={{ background: '#111', minHeight: '100vh', color: '#fff', fontFamily: "'Segma', sans-serif" }}>
      <div style={{ maxWidth: 420, margin: '0 auto', padding: '20px 16px 40px' }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 24, paddingTop: 12 }}>
          <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: 2, color: '#fff' }}>icons4u</div>
          <div style={{ fontSize: 11, letterSpacing: 4, color: '#888', textTransform: 'uppercase', marginTop: 2 }}>
            Sticker Photobooth
          </div>
        </div>

        {/* Step dots */}
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 20 }}>
          {[1, 2, 3].map((i) => (
            <div key={i} style={{
              width: 8, height: 8, borderRadius: '50%',
              background: i <= step ? color : '#333',
              transition: 'background 0.3s',
            }} />
          ))}
        </div>

        {/* ── Step 1: Cor ── */}
        {step === 1 && (
          <div>
            <div style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: '#888', marginBottom: 10 }}>
              Escolha sua cor
            </div>
            <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
              {COLORS.map((c) => (
                <button
                  key={c.value}
                  onClick={() => setColor(c.value)}
                  title={c.label}
                  style={{
                    width: 44, height: 44, borderRadius: '50%',
                    background: c.value,
                    border: `3px solid ${color === c.value ? '#fff' : 'transparent'}`,
                    cursor: 'pointer',
                    transform: color === c.value ? 'scale(1.1)' : 'scale(1)',
                    transition: 'transform 0.15s',
                    flexShrink: 0,
                  }}
                />
              ))}
            </div>
            <button
              onClick={() => setStep(2)}
              style={{
                width: '100%', padding: 14, borderRadius: 12, fontSize: 14,
                fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase',
                cursor: 'pointer', border: 'none', background: color, color: '#111',
                fontFamily: "'Segma', sans-serif",
              }}
            >
              Próximo →
            </button>
          </div>
        )}

        {/* ── Step 2: Foto ── */}
        {step === 2 && (
          <div>
            <div style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: '#888', marginBottom: 10 }}>
              Sua foto
            </div>
            <CameraCapture
              color={color}
              onCapture={(dataUrl) => setPhoto(dataUrl)}
              onClear={() => setPhoto(null)}
            />
            <div style={{ marginTop: 12 }}>
              <button
                onClick={() => photo && setStep(3)}
                disabled={!photo}
                style={{
                  width: '100%', padding: 14, borderRadius: 12, fontSize: 14,
                  fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase',
                  cursor: photo ? 'pointer' : 'not-allowed', border: 'none',
                  background: color, color: '#111', opacity: photo ? 1 : 0.3,
                  fontFamily: "'Segma', sans-serif",
                }}
              >
                Próximo →
              </button>
            </div>
          </div>
        )}

        {/* ── Step 3: Dados + Card ── */}
        {step === 3 && (
          <div>
            <div style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: '#888', marginBottom: 10 }}>
              Seus dados
            </div>
            <input
              type="text"
              placeholder="Seu nome completo"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={inputStyle}
            />
            <input
              type="text"
              placeholder="Seu cargo / posição"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              style={inputStyle}
            />

            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: '#888', marginBottom: 10 }}>
                Seu sticker
              </div>

              {/* ── Sticker Card ── */}
              <div
                ref={cardRef}
                style={{
                  width: '100%',
                  aspectRatio: '3/4',
                  borderRadius: 16,
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  background: color,
                }}
              >
                {/* Header */}
                <div style={{ padding: '14px 16px 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ fontSize: 11, fontWeight: 900, letterSpacing: 3, color: '#111', textTransform: 'uppercase' }}>
                    icons4u
                  </div>
                  <img
                    src="/donuts.png"
                    alt="badge"
                    style={{ width: 36, height: 36, objectFit: 'contain' }}
                  />
                </div>

                {/* Photo area */}
                <div style={{ flex: 1, margin: '0 12px', borderRadius: 10, overflow: 'hidden', background: '#111', position: 'relative' }}>
                  {photo ? (
                    <img src={photo} alt="foto" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  ) : (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#333', fontSize: 48 }}>
                      👤
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div style={{ padding: '10px 16px 14px' }}>
                  <div style={{ fontSize: 28, fontWeight: 900, color: '#111', opacity: 0.18, lineHeight: 1 }}>#01</div>
                  <div style={{ fontSize: 16, fontWeight: 900, color: '#111', textTransform: 'uppercase', letterSpacing: 1, lineHeight: 1.1 }}>
                    {name || 'SEU NOME'}
                  </div>
                  <div style={{ fontSize: 10, fontWeight: 700, color: '#111', opacity: 0.7, letterSpacing: 2, textTransform: 'uppercase', marginTop: 2 }}>
                    {position || 'cargo'}
                  </div>
                  <div style={{ position: 'absolute', bottom: 14, right: 14, display: 'flex', gap: 4 }}>
                    {[0, 1, 2].map((i) => (
                      <div key={i} style={{ width: 5, height: 5, borderRadius: '50%', background: '#111', opacity: 0.25 }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
              <button
                onClick={downloadCard}
                style={{
                  flex: 2, padding: 14, borderRadius: 12, fontSize: 14,
                  fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase',
                  cursor: 'pointer', border: 'none', background: color, color: '#111',
                  fontFamily: "'Segma', sans-serif",
                }}
              >
                ⬇ Baixar PNG
              </button>
              <button
                onClick={restart}
                style={{
                  flex: 1, padding: 14, borderRadius: 12, fontSize: 14,
                  fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase',
                  cursor: 'pointer', background: '#222', color: '#fff', border: '1px solid #444',
                  fontFamily: "'Segma', sans-serif",
                }}
              >
                ← Reiniciar
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}
