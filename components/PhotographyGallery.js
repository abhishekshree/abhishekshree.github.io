'use client'

/* eslint-env es6 */

import { useEffect, useRef, useState } from 'react'

function buildRows(photos) {
  const rows = []
  let row = []
  for (let index = 0; index < photos.length; index++) {
    const indices = [index]
    if (photos[index].stackWithNext && index + 1 < photos.length) {
      index++
      indices.push(index)
    }

    // A stack shares one width, so its scaled heights add together.
    const height = indices.reduce((sum, i) => sum + photos[i].height / photos[i].width, 0)
    row.push({ indices, ratio: 1 / height })
    if (photos[index].rowEnd || row.length === 4) {
      rows.push(row)
      row = []
    }
  }
  if (row.length) rows.push(row)
  return rows
}

function mobileWidths(photos) {
  const ratios = photos.map(({ width, height }) => width / height)
  const widths = []
  for (let i = 0; i < ratios.length; i++) {
    if (photos[i].stackWithNext || (ratios[i] <= 1 && ratios[i + 1] <= 1)) {
      const sum = ratios[i] + ratios[i + 1]
      widths.push(ratios[i] / sum, ratios[i + 1] / sum)
      i++
    } else {
      widths.push(1)
    }
  }
  return widths
}

export default function PhotographyGallery({ photos }) {
  const gallery = useRef(null)
  const dialog = useRef(null)
  const opener = useRef(null)
  const [selected, setSelected] = useState(null)
  const [visiblePhotos, setVisiblePhotos] = useState(
    () => new Set(photos.slice(0, 3).map((photo) => photo.id))
  )
  const photo = photos[selected]
  const rows = buildRows(photos)
  const mobile = mobileWidths(photos)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const nearby = entries.filter((entry) => entry.isIntersecting)
        if (!nearby.length) return
        setVisiblePhotos(
          (current) => new Set([...current, ...nearby.map(({ target }) => target.dataset.photoId)])
        )
        nearby.forEach(({ target }) => observer.unobserve(target))
      },
      { rootMargin: '320px 0px' }
    )
    gallery.current.querySelectorAll('[data-photo-id]').forEach((tile) => observer.observe(tile))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (selected !== null && !dialog.current.open) {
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

  function renderTile(index, fraction) {
    const item = photos[index]
    const image = (
      <img
        src={item.src}
        srcSet={
          item.smallWidth < item.previewWidth
            ? `${item.small} ${item.smallWidth}w, ${item.src} ${item.previewWidth}w`
            : undefined
        }
        sizes={`(max-width: 640px) calc(${mobile[index]} * (100vw - 24px)), calc(${fraction} * min(100vw - 48px, 1032px))`}
        width={item.width}
        height={item.height}
        alt={item.alt}
        decoding="async"
      />
    )
    return (
      <button
        key={item.id}
        type="button"
        data-photo-id={item.id}
        className="photography-tile"
        style={{
          '--ratio': item.width / item.height,
          '--mobile-width': mobile[index] === 1 ? '100%' : `calc(${mobile[index]} * (100% - 3px))`,
        }}
        aria-label={`View ${item.alt.toLowerCase()}`}
        onClick={(event) => open(index, event)}
      >
        {visiblePhotos.has(item.id) ? image : <noscript>{image}</noscript>}
      </button>
    )
  }

  return (
    <>
      <div ref={gallery} className="photography-grid" aria-label="Photography gallery">
        {rows.map((row) => {
          const total = row.reduce((sum, column) => sum + column.ratio, 0)
          return (
            <div className="photography-row" key={row[0].indices[0]}>
              {row.map(({ indices, ratio }) => (
                <div
                  className="photography-column"
                  key={indices[0]}
                  style={{ '--column-ratio': ratio, '--fraction': ratio / total }}
                >
                  {indices.map((index) => renderTile(index, ratio / total))}
                </div>
              ))}
            </div>
          )
        })}
      </div>
      <dialog
        ref={dialog}
        aria-label="Photograph viewer"
        className="photography-viewer"
        onKeyDown={handleKeyDown}
        onClose={() => {
          setSelected(null)
          opener.current?.focus()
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
