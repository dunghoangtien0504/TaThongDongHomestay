import Link from 'next/link'
import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-earth-900 text-cream-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-14">
        {/* 1 col mobile → 2 col tablet → 3 col desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">

          {/* Brand — full width on mobile */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex flex-col leading-tight mb-4">
              <span className="font-serif text-base md:text-lg font-semibold text-cream-100 tracking-widest">
                TÀ THÔNG ĐỒNG
              </span>
              <span className="text-[10px] tracking-[0.35em] text-cream-400 font-light">
                HOMESTAY
              </span>
            </div>
            <p className="text-sm text-cream-400 leading-relaxed max-w-xs mb-5">
              Không gian nghỉ dưỡng ấm cúng, hòa mình vào thiên nhiên và văn hóa bản địa, để mỗi chuyến đi đều trở thành kỷ niệm nhớ.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-cream-500 hover:text-cream-200 transition-colors min-w-[44px] min-h-[44px] flex items-center"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-cream-500 hover:text-cream-200 transition-colors min-w-[44px] min-h-[44px] flex items-center"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="text-cream-500 hover:text-cream-200 transition-colors text-xs font-bold min-w-[44px] min-h-[44px] flex items-center"
              >
                TikTok
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-serif text-cream-100 text-base md:text-lg mb-4">Khám phá</h4>
            <ul className="flex flex-col gap-0.5 text-sm">
              {[
                { label: 'Trang chủ', href: '/' },
                { label: 'Phòng nghỉ', href: '/#phong-nghi' },
                { label: 'Trải nghiệm', href: '/#trai-nghiem' },
                { label: 'Ưu đãi', href: '/#uu-dai' },
                { label: 'Liên hệ', href: '/#lien-he' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream-400 hover:text-cream-100 transition-colors min-h-[40px] flex items-center"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div id="lien-he">
            <h4 className="font-serif text-cream-100 text-base md:text-lg mb-4">Liên hệ</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li>
                <a
                  href="tel:19008688"
                  className="flex items-start gap-3 text-cream-400 hover:text-cream-100 transition-colors min-h-[44px] items-center"
                >
                  <Phone size={16} className="shrink-0 mt-0.5" />
                  <span>Hotline: 1900 8688</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@tathongdonghomestay.com"
                  className="flex items-start gap-3 text-cream-400 hover:text-cream-100 transition-colors"
                >
                  <Mail size={16} className="shrink-0 mt-0.5" />
                  <span>hello@tathongdonghomestay.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-cream-400">
                <MapPin size={16} className="shrink-0 mt-0.5" />
                <span>Đà Lạt, Lâm Đồng, Việt Nam</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-earth-700 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-cream-500">
          <p>© 2025 Tà Thông Đồng Homestay. All rights reserved.</p>
          <p>Thiết kế với ♥ bởi nhóm Tà Thông Đồng</p>
        </div>
      </div>
    </footer>
  )
}
