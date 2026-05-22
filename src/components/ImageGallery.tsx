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
      {/* Main gallery */}
      <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-earth-100">
        <img
          src={images[current]}
          alt={`${roomName} – ảnh ${current + 1}`}
          className="w-full h-full object-cover cursor-pointer"
          onClick={() => setLightboxOpen(true)}
        />
        {/* Navigation arrows */}
        <button
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full p-2 transition-colors"
          aria-label="Ảnh trước"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full p-2 transition-colors"
          aria-label="Ảnh tiếp theo"
        >
          <ChevronRight size={22} />
        </button>
        {/* Counter */}
        <div className="absolute bottom-4 right-4 bg-black/50 text-white text-xs px-3 py-1.5 rounded-full">
          Ảnh {current + 1}/{images.length}
        </div>
      </div>

      {/* Thumbnail strip */}
      <div className="flex gap-2 mt-2 overflow-x-auto pb-1">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`shrink-0 w-24 h-16 overflow-hidden border-2 transition-all duration-200 ${
              i === current ? 'border-terracotta' : 'border-transparent opacity-70 hover:opacity-100'
            }`}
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
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 text-white bg-black/40 hover:bg-black/70 rounded-full p-2 transition-colors"
            aria-label="Đóng"
          >
            <X size={24} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); prev() }}
            className="absolute left-4 text-white bg-black/40 hover:bg-black/70 rounded-full p-3 transition-colors"
          >
            <ChevronLeft size={28} />
          </button>
          <img
            src={images[current]}
            alt={`${roomName} – ảnh ${current + 1}`}
            className="max-w-[90vw] max-h-[85vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            onClick={(e) => { e.stopPropagation(); next() }}
            className="absolute right-4 text-white bg-black/40 hover:bg-black/70 rounded-full p-3 transition-colors"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </>
  )
}
