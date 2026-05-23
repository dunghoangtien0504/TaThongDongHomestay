'use client'
import { useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

interface ImageGalleryProps {
  images: string[]
  roomName: string
}

export default function ImageGallery({ images, roomName }: ImageGalleryProps) {
  const [current, setCurrent] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const prev = () => setCurrent((c) => (c === 0 ? images.length - 1 : c - 1))
  const next = () => setCurrent((c) => (c === images.length - 1 ? 0 : c + 1))

  return (
    <>
      {/* Main image */}
      <div className="relative aspect-[4/3] sm:aspect-[16/9] overflow-hidden bg-earth-100 rounded-none">
        <img
          src={images[current]}
          alt={`${roomName} – ảnh ${current + 1}`}
          className="w-full h-full object-cover cursor-pointer"
          onClick={() => setLightboxOpen(true)}
          loading="eager"
        />

        {/* Nav arrows — 44×44px minimum */}
        <button
          onClick={prev}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 active:bg-black/70 text-white rounded-full w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center transition-colors"
          aria-label="Ảnh trước"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={next}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 active:bg-black/70 text-white rounded-full w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center transition-colors"
          aria-label="Ảnh tiếp theo"
        >
          <ChevronRight size={20} />
        </button>

        {/* Counter */}
        <div className="absolute bottom-3 right-3 bg-black/50 text-white text-xs px-2.5 py-1 rounded-full">
          {current + 1}/{images.length}
        </div>

        {/* Tap to expand hint — only on mobile */}
        <div className="absolute bottom-3 left-3 bg-black/40 text-white text-xs px-2.5 py-1 rounded-full sm:hidden">
          Nhấn để xem lớn
        </div>
      </div>

      {/* Thumbnail strip — scrollable on mobile */}
      <div className="flex gap-2 mt-2 overflow-x-auto pb-1 snap-x snap-mandatory">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`shrink-0 w-20 h-14 sm:w-24 sm:h-16 overflow-hidden border-2 transition-all duration-200 snap-start ${
              i === current
                ? 'border-terracotta opacity-100'
                : 'border-transparent opacity-60 hover:opacity-90'
            }`}
            aria-label={`Xem ảnh ${i + 1}`}
          >
            <img
              src={img}
              alt={`Thumbnail ${i + 1}`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={() => setLightboxOpen(false)}
        >
          {/* Close button — top right, 44px */}
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 text-white bg-white/10 hover:bg-white/25 rounded-full w-11 h-11 flex items-center justify-center transition-colors"
            aria-label="Đóng"
          >
            <X size={22} />
          </button>

          {/* Prev / Next */}
          <button
            onClick={(e) => { e.stopPropagation(); prev() }}
            className="absolute left-3 sm:left-6 text-white bg-white/10 hover:bg-white/25 rounded-full w-11 h-11 flex items-center justify-center transition-colors"
            aria-label="Ảnh trước"
          >
            <ChevronLeft size={26} />
          </button>

          <img
            src={images[current]}
            alt={`${roomName} – ảnh ${current + 1}`}
            className="max-w-[90vw] max-h-[82vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            onClick={(e) => { e.stopPropagation(); next() }}
            className="absolute right-3 sm:right-6 text-white bg-white/10 hover:bg-white/25 rounded-full w-11 h-11 flex items-center justify-center transition-colors"
            aria-label="Ảnh tiếp theo"
          >
            <ChevronRight size={26} />
          </button>

          {/* Counter */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-black/50 text-white text-sm px-4 py-1.5 rounded-full">
            {current + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  )
}
