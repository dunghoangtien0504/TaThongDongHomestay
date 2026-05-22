import Link from 'next/link'
import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-earth-900 text-cream-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex flex-col leading-tight mb-4">
              <span className="font-serif text-lg font-semibold text-cream-100 tracking-widest">
                TÀ THÔNG ĐỒNG
              </span>
              <span className="text-[10px] tracking-[0.35em] text-cream-400 font-light">
                HOMESTAY
              </span>
            </div>
            <p className="text-sm text-cream-400 leading-relaxed max-w-xs">
              Không gian nghỉ dưỡng ấm cúng, hòa mình vào thiên nhiên và văn hóa bản địa, để mỗi chuyến đi đều trở thành kỷ niệm nhớ.
            </p>
            <div className="flex items-center gap-4 mt-5">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-cream-500 hover:text-cream-200 transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-cream-500 hover:text-cream-200 transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="text-cream-500 hover:text-cream-200 transition-colors text-sm font-bold"
              >
                TK
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-serif text-cream-100 text-lg mb-5">Khám phá</h4>
            <ul className="flex flex-col gap-3 text-sm">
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
                    className="text-cream-400 hover:text-cream-100 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div id="lien-he">
            <h4 className="font-serif text-cream-100 text-lg mb-5">Liên hệ</h4>
            <ul className="flex flex-col gap-4 text-sm">
              <li>
                <a
                  href="tel:19008688"
                  className="flex items-start gap-3 text-cream-400 hover:text-cream-100 transition-colors"
                >
                  <Phone size={16} className="mt-0.5 shrink-0" />
                  <span>Hotline: 1900 8688</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@tathongdonghomestay.com"
                  className="flex items-start gap-3 text-cream-400 hover:text-cream-100 transition-colors"
                >
                  <Mail size={16} className="mt-0.5 shrink-0" />
                  <span>hello@tathongdonghomestay.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-cream-400">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span>Đà Lạt, Lâm Đồng, Việt Nam</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-earth-700 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-cream-500">
          <p>© 2025 Tà Thông Đồng Homestay. All rights reserved.</p>
          <p>Thiết kế với ♥ bởi nhóm Tà Thông Đồng</p>
        </div>
      </div>
    </footer>
  )
}
