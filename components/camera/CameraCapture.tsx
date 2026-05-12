'use client'

import { useState, useRef, useCallback } from 'react'
import { useCamera } from '@/hooks/useCamera'

interface CameraCaptureProps {
  color: string
  onCapture: (dataUrl: string) => void
  onClear: () => void
}

type Mode = 'camera' | 'upload'

const btnBase: React.CSSProperties = {
  padding: '14px', borderRadius: 12, fontSize: 14,
  fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase',
  cursor: 'pointer', border: 'none', fontFamily: "'Segma', sans-serif",
  transition: 'opacity 0.2s',
  width: '100%',
}

export function CameraCapture({ color, onCapture, onClear }: CameraCaptureProps) {
  const { videoRef, isSupported, isActive, error, start, stop, capture } = useCamera()

  const [mode, setMode]         = useState<Mode>(isSupported ? 'camera' : 'upload')
  const [captured, setCaptured] = useState<string | null>(null)
  const [uploaded, setUploaded] = useState<string | null>(null)

  const fileInputRef = useRef<HTMLInputElement>(null)

  // ── Camera actions ───────────────────────────────────────────────────────────

  const activateCamera = useCallback(async () => {
    setMode('camera')
    setCaptured(null)
    if (!isActive) await start()
  }, [isActive, start])

  const takePhoto = useCallback(() => {
    const dataUrl = capture()
    if (!dataUrl) return
    stop()
    setCaptured(dataUrl)
    onCapture(dataUrl)
  }, [capture, stop, onCapture])

  const retake = useCallback(async () => {
    setCaptured(null)
    onClear()
    await start()
  }, [start, onClear])

  // ── Upload actions ───────────────────────────────────────────────────────────

  const switchToUpload = useCallback(() => {
    stop()
    setMode('upload')
    setCaptured(null)
  }, [stop])

  const handleFile = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string
      setUploaded(dataUrl)
      onCapture(dataUrl)
    }
    reader.readAsDataURL(file)
  }, [onCapture])

  const clearUpload = useCallback(() => {
    setUploaded(null)
    onClear()
    if (fileInputRef.current) fileInputRef.current.value = ''
  }, [onClear])

  const photo = mode === 'camera' ? captured : uploaded

  return (
    <div>
      {/* ── Mode toggle (only if device has camera) ── */}
      {isSupported && (
        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          {(['camera', 'upload'] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={m === 'camera' ? activateCamera : switchToUpload}
              style={{
                flex: 1, padding: '10px', borderRadius: 10, fontSize: 13,
                fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase',
                cursor: 'pointer', fontFamily: "'Segma', sans-serif",
                background: mode === m ? color : '#222',
                color: mode === m ? '#111' : '#888',
                border: `1px solid ${mode === m ? color : '#333'}`,
                transition: 'all 0.2s',
              }}
            >
              {m === 'camera' ? '📷 Câmera' : '📁 Galeria'}
            </button>
          ))}
        </div>
      )}

      {/* ── Camera mode ── */}
      {mode === 'camera' && (
        <>
          <div style={{
            width: '100%', aspectRatio: '3/4', borderRadius: 16, overflow: 'hidden',
            position: 'relative', background: '#000',
            border: `3px solid ${captured ? color : '#333'}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {/* Live stream */}
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              style={{
                width: '100%', height: '100%', objectFit: 'cover',
                display: isActive && !captured ? 'block' : 'none',
                transform: 'scaleX(-1)', // mirror selfie
              }}
            />

            {/* Captured photo */}
            {captured && (
              <img src={captured} alt="foto tirada" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            )}

            {/* Loading / idle */}
            {!isActive && !error && !captured && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 40 }}>📷</span>
                <span style={{ fontSize: 13, color: '#555', textAlign: 'center', padding: '0 24px' }}>
                  Aguardando câmera…
                </span>
              </div>
            )}

            {/* Camera error */}
            {error && !captured && (
              <div style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
                padding: '0 24px', textAlign: 'center',
              }}>
                <span style={{ fontSize: 32 }}>🚫</span>
                <span style={{ fontSize: 12, color: '#ff6b6b', lineHeight: 1.5 }}>{error}</span>
                <button
                  onClick={switchToUpload}
                  style={{ ...btnBase, width: 'auto', padding: '10px 20px', background: '#222', color: '#fff', border: '1px solid #444', fontSize: 12 }}
                >
                  Usar galeria
                </button>
              </div>
            )}
          </div>

          <div style={{ marginTop: 12 }}>
            {isActive && !captured && (
              <button onClick={takePhoto} style={{ ...btnBase, background: color, color: '#111' }}>
                📷 Tirar foto
              </button>
            )}
            {captured && (
              <button onClick={retake} style={{ ...btnBase, background: '#222', color: '#fff', border: '1px solid #444' }}>
                ↺ Refazer
              </button>
            )}
          </div>
        </>
      )}

      {/* ── Upload mode ── */}
      {mode === 'upload' && (
        <>
          <div
            onClick={() => !uploaded && fileInputRef.current?.click()}
            style={{
              width: '100%', aspectRatio: '3/4', borderRadius: 16, overflow: 'hidden',
              position: 'relative', background: '#1a1a1a',
              border: `3px ${uploaded ? 'solid' : 'dashed'} ${uploaded ? color : '#333'}`,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: 12,
              cursor: uploaded ? 'default' : 'pointer',
              transition: 'border-color 0.3s',
            }}
          >
            {uploaded ? (
              <img
                src={uploaded}
                alt="preview"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <>
                <span style={{ fontSize: 40 }}>📁</span>
                <span style={{ fontSize: 13, color: '#777', letterSpacing: 1, textAlign: 'center', padding: '0 20px' }}>
                  Toque para escolher uma foto da galeria
                </span>
              </>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFile}
            style={{ display: 'none' }}
          />
          {uploaded && (
            <div style={{ marginTop: 12 }}>
              <button onClick={clearUpload} style={{ ...btnBase, background: '#222', color: '#fff', border: '1px solid #444' }}>
                Trocar foto
              </button>
            </div>
          )}
        </>
      )}

      {/* Hidden photo signal — consumed by parent via onCapture/onClear */}
      {/* photo is truthy when user has a ready image (captured or uploaded) */}
      <span data-photo={photo ? '1' : '0'} style={{ display: 'none' }} />
    </div>
  )
}
