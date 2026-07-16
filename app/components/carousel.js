'use client'

import { useEffect, useState } from 'react'

const slides = [
  {
    image: 'https://linktr.ee/_marketing/lottie/posters/05-Zay-Lottie.webp',
  },
  {
    image: 'https://linktr.ee/_marketing/lottie/posters/03-Miles-Lottie.webp',
  },
  {
    image: 'http://linktr.ee/_marketing/lottie/posters/01-Kelsey-updated.webp',
  },
  {
    image: 'https://linktr.ee/_marketing/lottie/posters/04-Pistakio-Lottie.webp',
  },
  {
    image: 'https://linktr.ee/_marketing/lottie/posters/02-Koy-updated-Lottie.webp',
  },
]

export default function ImageCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [transitionEnabled, setTransitionEnabled] = useState(true)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => current + 1)
    }, 5000)

    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    if (!transitionEnabled) {
      const frame = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransitionEnabled(true)
        })
      })
      return () => cancelAnimationFrame(frame)
    }
  }, [transitionEnabled])

  const slidesWithClone = [...slides, slides[0]]

  const handleTransitionEnd = () => {
    if (activeIndex === slides.length) {
      setTransitionEnabled(false)
      setActiveIndex(0)
    }
  }

  return (
    <div className="relative overflow-hidden">
      <div className="h-[800px] w-full overflow-hidden">
        <div
          className={`flex h-full flex-col ${transitionEnabled ? 'transition-transform duration-[3000ms] ease-in-out' : ''}`}
          style={{ transform: `translateY(-${activeIndex * 100}%)` }}
          onTransitionEnd={handleTransitionEnd}
        >
          {slidesWithClone.map((slide, index) => (
            <div key={index} className="h-full w-full flex-shrink-0">
              <div className="relative w-full pt-30">
                <img
                  src={slide.image}
                  alt={`slide ${index + 1}`}
                  className="h-[600px] w-full object-cover rounded-[3rem]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}