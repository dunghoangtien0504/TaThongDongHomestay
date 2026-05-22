'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Phone } from 'lucide-react'

const navLinks = [
  { label: 'Trang chủ', href: '/' },
  { label: 'Phòng nghỉ', href: '/#phong-nghi' },
  { label: 'Trải nghiệm', href: '/#trai-nghiem' },
  { label: 'Ưu đãi', href: '/#uu-dai' },
  { label: 'Liên hệ', href: '/#lien-he' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-white/90 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-tight group">
            <span className="font-serif text-base md:text-lg font-semibold text-earth-900 tracking-widest group-hover:text-terracotta transition-colors">
              TÀ THÔNG ĐỒNG
            </span>
            <span className="text-[10px] tracking-[0.35em] text-earth-500 font-light">
              HOMESTAY
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-earth-700 hover:text-earth-900 transition-colors font-medium"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:19008688"
              className="flex items-center gap-2 text-sm text-earth-600 hover:text-earth-900 transition-colors"
            >
              <Phone size={14} />
              <span>1900 8688</span>
            </a>
            <Link
              href="/#dat-phong"
              className="bg-terracotta hover:bg-terracotta-dark text-white text-sm px-5 py-2.5 font-medium transition-colors duration-200"
            >
              Đặt phòng
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 text-earth-700 hover:text-earth-900"
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-cream-300 py-4 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 text-earth-700 font-medium border-b border-cream-200 hover:text-earth-900 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-3">
              <a
                href="tel:19008688"
                className="flex items-center justify-center gap-2 py-3 text-earth-600 border border-earth-300"
              >
                <Phone size={14} />
                <span className="text-sm font-medium">1900 8688</span>
              </a>
              <Link
                href="/#dat-phong"
                onClick={() => setOpen(false)}
                className="bg-terracotta text-white text-center py-3 font-medium hover:bg-terracotta-dark transition-colors"
              >
                Đặt phòng ngay
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
