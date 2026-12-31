'use client'

import { getImageProps } from 'next/image'
import { useEffect, useImperativeHandle, useRef, type Ref } from 'react'
import { framePlayer, type FramePlayer } from '@/lib/frames'
import { asset } from '@/lib/site'

export type SceneHandle = {
  /** Glide to a frame. */
  to: (frame: number, jump?: boolean) => void
  /** Dissolve straight to a frame in another part of the set, and start loading that part. */
  swap: (frame: number, from: number, to: number) => void
}

type Props = {
  /** Folder under /public/scenes. It holds d/ (computers) and p/ (phones, every `phoneStep`th frame). */
  dir: string
  count: number
  phoneStep?: number
  /** The frame shown before anything runs. */
  first?: number
  width: number
  height: number
  className?: string
  glide?: number
  /** Only load these frames at first. */
  range?: [number, number]
  /** The set is a loop, so any frame number is fine. */
  wrap?: boolean
  /** When to use the phone set. */
  phone?: string
  handle: Ref<SceneHandle>
}

const two = (n: number) => String(n).padStart(2, '0')

/** A rendered scene that a page moves by hand. The first frame is a plain picture; the rest arrive after the page has loaded. */
export function SceneFrames({ dir, count, phoneStep = 2, first = 0, width, height, className = '', glide, range, wrap, phone = '(max-width: 767px)', handle }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const player = useRef<FramePlayer | null>(null)
  const last = useRef(first)
  const per = useRef(1)
  const part = useRef(range)

  useImperativeHandle(handle, () => ({
    to(frame, jump) {
      last.current = frame
      player.current?.to(frame / per.current, jump)
    },
    swap(frame, from, to) {
      last.current = frame
      part.current = [from, to]
      player.current?.swap(frame / per.current)
      player.current?.want(Math.ceil(from / per.current), Math.floor(to / per.current))
    },
  }), [])

  useEffect(() => {
    const small = window.matchMedia(phone)
    const start = () => {
      player.current?.stop()
      if (!canvas.current) return
      per.current = small.matches ? phoneStep : 1
      const set = small.matches ? 'p' : 'd'
      player.current = framePlayer(canvas.current, (n) => asset(`/scenes/${dir}/${set}/${two(n)}.avif`), Math.floor((count - 1) / per.current) + 1, glide,
        part.current && [Math.ceil(part.current[0] / per.current), Math.floor(part.current[1] / per.current)], wrap)
      player.current.to(last.current / per.current, true)
    }
    start()
    small.addEventListener('change', start)
    return () => { small.removeEventListener('change', start); player.current?.stop() }
  }, [dir, count, phoneStep, glide, wrap, phone])

  // next/image writes the tag; the picture element is there because phones get their own set.
  const { props: picture } = getImageProps({ src: asset(`/scenes/${dir}/d/${two(first)}.avif`), width, height, alt: '', unoptimized: true, fetchPriority: 'high', loading: 'eager' })

  return (
    <div className={`scene-frames ${className}`} aria-hidden="true">
      <picture>
        <source media={phone} srcSet={asset(`/scenes/${dir}/p/${two(Math.round(first / phoneStep))}.avif`)} />
        <img {...picture} alt="" />
      </picture>
      <canvas ref={canvas} width={width} height={height} />
    </div>
  )
}
