import { useRef, useState } from 'react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import './ImageSlider.css'

const SWIPE_DISTANCE = 40

// photos: [{ src, caption }]. Move with the arrows, the keyboard arrow keys or a swipe.
export default function ImageSlider({ photos, title }) {
  const [index, setIndex] = useState(0)
  const touchStart = useRef(null)
  const { src, caption } = photos[index]
  const many = photos.length > 1

  // wraps around at both ends
  const move = (step) => setIndex((i) => (i + step + photos.length) % photos.length)

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') move(-1)
    if (e.key === 'ArrowRight') move(1)
  }

  const onTouchEnd = (e) => {
    if (touchStart.current === null) return
    const distance = e.changedTouches[0].clientX - touchStart.current
    touchStart.current = null
    if (many && Math.abs(distance) > SWIPE_DISTANCE) move(distance > 0 ? -1 : 1)
  }

  return (
    <div
      className="slider"
      role="group"
      aria-roledescription="carousel"
      aria-label={`${title} photos`}
      onKeyDown={onKeyDown}
      onTouchStart={(e) => { touchStart.current = e.touches[0].clientX }}
      onTouchEnd={onTouchEnd}
    >
      <a className="slider__image" href={src} target="_blank" rel="noopener noreferrer">
        <img src={src} alt={`${title} – ${caption}`} />
      </a>
      {many && (
        <>
          <button type="button" className="slider__arrow slider__arrow--prev" onClick={() => move(-1)} aria-label="Previous photo">
            <FaChevronLeft aria-hidden="true" />
          </button>
          <button type="button" className="slider__arrow slider__arrow--next" onClick={() => move(1)} aria-label="Next photo">
            <FaChevronRight aria-hidden="true" />
          </button>
        </>
      )}
      <p className="slider__caption" aria-live="polite">
        {caption}
        {many && <span>{index + 1} / {photos.length}</span>}
      </p>
    </div>
  )
}
