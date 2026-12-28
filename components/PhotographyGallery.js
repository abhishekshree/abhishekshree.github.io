'use client'

/* eslint-env es6 */

import { useCallback, useEffect, useRef, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures'

function buildColumns(photos) {
  const columns = []
  const wide = (photo) => photo && photo.width > photo.height
  for (let i = 0; i < photos.length; i++) {
    const indices = [i]
    if (wide(photos[i]) && wide(photos[i + 1])) indices.push(++i)
    const ratio = 1 / indices.reduce((sum, j) => sum + photos[j].height / photos[j].width, 0)
    columns.push({ indices, ratio })
  }
  return columns
}

// Let the compositor move the strip even while the main thread is busy.
function startDrift(carousel, previousProgress) {
  const engine = carousel.internalEngine()
  const { length } = engine.limit
  const speed = 16
  const duration = (length / speed) * 1000
  const delay = -(previousProgress ?? carousel.scrollProgress()) * duration
  const timing = { duration, delay, iterations: Infinity }
  engine.animation.stop()

  const strip = carousel
    .containerNode()
    .animate([{ transform: 'translateX(0)' }, { transform: `translateX(-${length}px)` }], timing)

  // Move the leading columns to the far end while they are offscreen.
  // Their clocks match the strip so the loop needs no JavaScript reset.
  const leading = carousel
    .slideNodes()
    .filter((slide) => slide.offsetLeft < carousel.rootNode().clientWidth)
  const wraps = leading.map((slide) =>
    slide.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${length}px)` }], {
      ...timing,
      easing: 'steps(2, jump-none)',
    })
  )

  return () => {
    const progress = strip.effect.getComputedTiming().progress
    strip.cancel()
    wraps.forEach((animation) => animation.cancel())
    if (progress === null || engine !== carousel.internalEngine()) return progress
    // Hand the exact visible position back to Embla for dragging and navigation.
    engine.scrollBody.useDuration(0)
    engine.scrollTo.distance(-progress * length - engine.target.get(), false)
  }
}

export default function PhotographyGallery({ photos }) {
  const [gallery, carousel] = useEmblaCarousel({ align: 'start', loop: true, dragFree: true }, [
    WheelGesturesPlugin(),
  ])
  const dialog = useRef(null)
  const opener = useRef(null)
  const [selected, setSelected] = useState(null)
  const [loaded, setLoaded] = useState(() => new Set([0, 1, 2]))
  const [playing, setPlaying] = useState(false)
  const stopDrift = useRef(null)
  const photo = photos[selected]
  const columns = buildColumns(photos)

  useEffect(() => {
    if (!carousel) return
    const track = carousel.rootNode()
    const observer = new IntersectionObserver(
      (entries) => {
        const nearby = entries.filter((entry) => entry.isIntersecting)
        if (!nearby.length) return
        setLoaded((previous) => {
          const next = new Set(previous)
          for (const { target } of nearby) next.add(Number(target.dataset.index))
          return next
        })
        for (const { target } of nearby) observer.unobserve(target)
      },
      { root: track, rootMargin: '0px 480px' }
    )
    track.querySelectorAll('[data-index]').forEach((tile) => observer.observe(tile))
    return () => observer.disconnect()
  }, [carousel])

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    function updateMotion() {
      setPlaying(!media.matches)
    }
    updateMotion()
    media.addEventListener('change', updateMotion)
    return () => media.removeEventListener('change', updateMotion)
  }, [])

  useEffect(() => {
    if (!carousel || !playing || selected !== null) return
    function start() {
      const previousProgress = stopDrift.current?.()
      stopDrift.current = startDrift(carousel, previousProgress)
    }
    function stop() {
      stopDrift.current?.()
      stopDrift.current = null
    }
    start()
    carousel.on('reInit', start).on('pointerDown', stop).on('slideFocusStart', stop)
    return () => {
      carousel.off('reInit', start).off('pointerDown', stop).off('slideFocusStart', stop)
      stop()
    }
  }, [carousel, playing, selected])

  const step = useCallback(
    (direction) => {
      if (!carousel) return
      setPlaying(false)
      stopDrift.current?.()
      stopDrift.current = null
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (direction > 0) carousel.scrollNext(reduced)
      else carousel.scrollPrev(reduced)
    },
    [carousel]
  )

  useEffect(() => {
    function navigate(event) {
      if (dialog.current.open || event.altKey || event.metaKey || event.ctrlKey) return
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      step(event.key === 'ArrowLeft' ? -1 : 1)
    }
    window.addEventListener('keydown', navigate)
    return () => window.removeEventListener('keydown', navigate)
  }, [step])

  useEffect(() => {
    if (selected !== null && !dialog.current.open) {
      dialog.current.closedBy = 'any'
      dialog.current.showModal()
    }
  }, [selected])

  function open(index, event) {
    opener.current = event.currentTarget
    setSelected(index)
  }

  function move(direction) {
    setSelected((index) => (index + direction + photos.length) % photos.length)
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      move(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }

  function renderTile(index, ratio) {
    const item = photos[index]
    const image = (
      <img
        src={item.src}
        srcSet={
          item.smallWidth < item.previewWidth
            ? `${item.small} ${item.smallWidth}w, ${item.src} ${item.previewWidth}w`
            : undefined
        }
        sizes={`auto, min(100vw, calc(${ratio} * clamp(240px, 100svh - 350px, 710px)))`}
        width={item.width}
        height={item.height}
        alt={item.alt}
        loading={index >= 3 ? 'lazy' : 'eager'}
        decoding="async"
      />
    )
    return (
      <button
        key={item.id}
        type="button"
        data-index={index}
        className="photography-tile"
        style={{ aspectRatio: item.width / item.height }}
        aria-label={`View ${item.alt.toLowerCase()}`}
        onClick={(event) => open(index, event)}
      >
        {loaded.has(index) ? image : <noscript>{image}</noscript>}
      </button>
    )
  }

  return (
    <>
      <section aria-label="Photography gallery" aria-roledescription="carousel">
        <div
          ref={gallery}
          className="photography-track"
          onPointerDown={() => setPlaying(false)}
          onFocus={() => setPlaying(false)}
          onWheel={(event) => {
            if (event.deltaX) setPlaying(false)
          }}
        >
          <div className="photography-strip">
            {columns.map(({ indices, ratio }) => (
              <div
                className="photography-column"
                key={indices[0]}
                style={{ '--column': ratio, '--gap': indices.length > 1 ? '4px' : '0px' }}
              >
                {indices.map((index) => renderTile(index, ratio))}
              </div>
            ))}
          </div>
        </div>
        <div className="photography-controls">
          <button type="button" aria-label="Previous column" onClick={() => step(-1)}>
            ←
          </button>
          <button type="button" onClick={() => setPlaying(!playing)}>
            {playing ? 'Pause' : 'Play'}
          </button>
          <button type="button" aria-label="Next column" onClick={() => step(1)}>
            →
          </button>
        </div>
      </section>
      <dialog
        ref={dialog}
        aria-label="Photograph viewer"
        className="photography-viewer"
        onKeyDown={handleKeyDown}
        onClose={() => {
          setSelected(null)
          opener.current?.focus({ preventScroll: true })
        }}
      >
        {photo && (
          <div className="photography-viewer-inner">
            <div className="photography-viewer-bar">
              <span className="text-xs tabular-nums">
                {selected + 1} / {photos.length}
              </span>
              <button
                type="button"
                aria-label="Close viewer"
                onClick={() => dialog.current.close()}
              >
                Close <span aria-hidden="true">×</span>
              </button>
            </div>
            <div className="photography-viewer-photo">
              <img src={photo.full} alt={photo.alt} />
            </div>
            <div className="photography-viewer-bar">
              <button type="button" onClick={() => move(-1)} aria-label="Previous photograph">
                ← Previous
              </button>
              <a href={photo.full} target="_blank" rel="noreferrer" className="text-xs">
                Full resolution ↗
              </a>
              <button type="button" onClick={() => move(1)} aria-label="Next photograph">
                Next →
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
