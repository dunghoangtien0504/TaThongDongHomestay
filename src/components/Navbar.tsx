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
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      // Auto-close menu on scroll
      if (open) setOpen(false)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [open])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* Logo */}
            <Link href="/" className="flex flex-col leading-tight group shrink-0">
              <span className="font-serif text-sm sm:text-base md:text-lg font-semibold text-earth-900 tracking-widest group-hover:text-terracotta transition-colors">
                TÀ THÔNG ĐỒNG
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.35em] text-earth-500 font-light">
                HOMESTAY
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-earth-700 hover:text-terracotta transition-colors font-medium py-1"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3 lg:gap-4 shrink-0">
              <a
                href="tel:19008688"
                className="flex items-center gap-1.5 text-sm text-earth-600 hover:text-terracotta transition-colors min-h-[44px] px-2"
              >
                <Phone size={14} />
                <span>1900 8688</span>
              </a>
              <Link
                href="/#dat-phong"
                className="bg-terracotta hover:bg-terracotta-dark text-white text-sm px-5 py-2.5 font-medium transition-colors duration-200 min-h-[44px] flex items-center"
              >
                Đặt phòng
              </Link>
            </div>

            {/* Mobile hamburger — 44×44px touch target */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden w-11 h-11 flex items-center justify-center text-earth-700 hover:text-earth-900 -mr-1.5"
              aria-label={open ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {open && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/20"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile menu drawer */}
      <div
        className={`md:hidden fixed top-16 left-0 right-0 z-40 bg-white shadow-xl transition-all duration-300 ease-out ${
          open ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-4 pt-2 pb-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex items-center min-h-[52px] text-base text-earth-700 font-medium border-b border-cream-200 hover:text-terracotta transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-5 flex flex-col gap-3">
            <a
              href="tel:19008688"
              className="flex items-center justify-center gap-2 min-h-[48px] text-earth-700 border border-earth-300 font-medium hover:border-terracotta hover:text-terracotta transition-colors"
            >
              <Phone size={16} />
              <span>Gọi 1900 8688</span>
            </a>
            <Link
              href="/#dat-phong"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center min-h-[48px] bg-terracotta text-white font-medium hover:bg-terracotta-dark transition-colors"
            >
              Đặt phòng ngay
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
