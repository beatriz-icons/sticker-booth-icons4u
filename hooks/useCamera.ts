'use client'

import { useState, useRef, useCallback, useEffect } from 'react'

export function useCamera() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [isActive, setIsActive] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const isSupported =
    typeof window !== 'undefined' && !!navigator?.mediaDevices?.getUserMedia

  // Assign stream to video element whenever either changes
  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream
    }
  }, [stream])

  // Stop all tracks on unmount
  useEffect(() => {
    return () => {
      stream?.getTracks().forEach((t) => t.stop())
    }
  }, [stream])

  const start = useCallback(async (): Promise<boolean> => {
    setError(null)
    try {
      const s = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 1280 } },
        audio: false,
      })
      setStream(s)
      setIsActive(true)
      return true
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.name === 'NotAllowedError'
            ? 'Permissão negada. Permita o acesso à câmera nas configurações do navegador.'
            : err.name === 'NotFoundError'
            ? 'Nenhuma câmera encontrada neste dispositivo.'
            : err.message
          : 'Câmera indisponível.'
      setError(msg)
      setIsActive(false)
      return false
    }
  }, [])

  const stop = useCallback(() => {
    stream?.getTracks().forEach((t) => t.stop())
    setStream(null)
    setIsActive(false)
    if (videoRef.current) videoRef.current.srcObject = null
  }, [stream])

  /** Captures current video frame and returns a JPEG data URL, or null on failure. */
  const capture = useCallback((): string | null => {
    const video = videoRef.current
    if (!video || !video.videoWidth) return null
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    canvas.getContext('2d')?.drawImage(video, 0, 0)
    return canvas.toDataURL('image/jpeg', 0.92)
  }, [])

  return { videoRef, isSupported, isActive, error, start, stop, capture }
}
