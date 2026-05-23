import Link from 'next/link'
import { Star, MapPin, Home, Coffee, Palette, Flame, Phone, Mail } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import SectionHeader from '@/components/SectionHeader'
import RoomCard from '@/components/RoomCard'
import CTABanner from '@/components/CTABanner'
import StarRating from '@/components/StarRating'
import { rooms, experiences, testimonials } from '@/lib/data'

const experienceIcons: Record<string, React.ReactNode> = {
  coffee: <Coffee size={26} />,
  palette: <Palette size={26} />,
  'map-pin': <MapPin size={26} />,
  flame: <Flame size={26} />,
}

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* ─── HERO ─────────────────────────────────────── */}
      <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1920&q=80&auto=format&fit=crop"
            alt="Tà Thông Đồng Homestay – Rừng thông xanh ngát"
            className="w-full h-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70" />
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-5 pt-20 pb-16">
          <p className="text-[10px] sm:text-xs tracking-[0.4em] font-light mb-4 opacity-75 uppercase">
            Tà Thông Đồng Homestay
          </p>
          {/* Responsive heading: 3xl on mobile → 5xl → 7xl */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-medium leading-tight mb-5">
            Chạm vào vẻ đẹp<br />
            <em className="not-italic text-cream-300">bình yên</em> của<br className="hidden sm:block" />
            <span className="sm:hidden"> </span>homestay Việt
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-white/75 max-w-lg mx-auto mb-8 leading-relaxed">
            Không gian nghỉ dưỡng ấm cúng, gần gũi thiên nhiên và đậm chất bản địa giữa rừng thông xanh ngát.
          </p>
          {/* On mobile: full-width stacked; sm+: side by side */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="#phong-nghi"
              className="bg-terracotta hover:bg-terracotta-dark text-white px-8 py-4 font-medium transition-colors duration-200 min-h-[52px] flex items-center justify-center"
            >
              Khám phá ngay
            </Link>
            <Link
              href="#trai-nghiem"
              className="border border-white/60 hover:bg-white hover:text-earth-900 text-white px-8 py-4 font-medium transition-all duration-200 min-h-[52px] flex items-center justify-center"
            >
              Xem trải nghiệm
            </Link>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>
      </section>

      {/* ─── ABOUT ────────────────────────────────────── */}
      <section className="section-padding bg-cream-100">
        <div className="container-main">
          <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center">
            {/* Text */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-10 bg-earth-300" />
                <span className="text-xs tracking-[0.3em] text-terracotta uppercase font-medium">Về chúng tôi</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-medium text-earth-900 mb-4 leading-snug">
                Về Tà Thông Đồng
              </h2>
              <p className="text-earth-600 leading-relaxed mb-4 text-sm sm:text-base">
                Tà Thông Đồng là homestay nằm giữa rừng thông xanh mát — không gian nghỉ dưỡng ấm cúng, hòa mình vào thiên nhiên và văn hóa bản địa, để mỗi chuyến đi đều trở thành kỷ niệm nhớ.
              </p>
              <p className="text-earth-600 leading-relaxed mb-8 text-sm sm:text-base">
                Chúng tôi mang đến không gian nghỉ ngơi chân thực, nơi bạn có thể lắng nghe tiếng thông reo, thưởng thức bữa sáng trong lành và thoát khỏi nhịp sống đô thị ồn ào.
              </p>
              {/* Stats — 3 columns, always */}
              <div className="grid grid-cols-3 gap-4 sm:gap-6">
                {[
                  { icon: <MapPin size={18} />, value: '1', label: 'Điểm đến' },
                  { icon: <Home size={18} />, value: '3+', label: 'Không gian' },
                  { icon: <Star size={18} fill="#D4A017" stroke="none" />, value: '4.9/5', label: 'Đánh giá' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center p-3 bg-white border border-cream-300">
                    <div className="flex justify-center text-terracotta mb-1.5">{stat.icon}</div>
                    <div className="font-serif text-xl sm:text-2xl font-semibold text-earth-900">{stat.value}</div>
                    <div className="text-xs text-earth-500 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Image — show below text on mobile, right column on md+ */}
            <div className="relative mt-4 md:mt-0">
              <img
                src="https://images.unsplash.com/photo-1506461883276-594a12b11cf3?w=800&q=80&auto=format&fit=crop"
                alt="Cảnh quan Tà Thông Đồng"
                className="w-full aspect-[4/3] sm:aspect-[4/4] md:aspect-[4/5] object-cover shadow-xl"
                loading="lazy"
              />
              {/* Decorative mini-image — only on desktop to avoid overflow */}
              <div className="absolute -bottom-4 -left-4 w-28 h-28 bg-cream-200 border-4 border-cream-100 overflow-hidden hidden lg:block">
                <img
                  src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=200&q=80&auto=format&fit=crop"
                  alt="Cabin rừng thông"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── ROOMS ────────────────────────────────────── */}
      <section id="phong-nghi" className="section-padding bg-cream-200">
        <div className="container-main">
          <SectionHeader
            title="Không gian lưu trú"
            subtitle="Mỗi phòng là một thế giới riêng — nơi sự ấm cúng của gỗ hòa cùng vẻ đẹp hoang sơ của rừng thông."
          />
          {/* 1 col → 2 col tablet → 3 col desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-8">
            {rooms.map((room) => (
              <RoomCard key={room.slug} room={room} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── EXPERIENCES ──────────────────────────────── */}
      <section id="trai-nghiem" className="section-padding bg-cream-100">
        <div className="container-main">
          <SectionHeader
            title="Trải nghiệm bản địa"
            subtitle="Hơn cả nơi lưu trú — Tà Thông Đồng mang đến những khoảnh khắc sống chậm thật sự đáng nhớ."
          />
          {/* 2 col mobile → 4 col desktop */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mt-8">
            {experiences.map((exp) => (
              <div
                key={exp.title}
                className="text-center p-4 sm:p-5 md:p-6 bg-white hover:bg-cream-50 transition-colors duration-200 group"
              >
                <div className="text-terracotta flex justify-center mb-3 group-hover:scale-110 transition-transform duration-200">
                  {experienceIcons[exp.icon]}
                </div>
                <h3 className="font-serif text-base sm:text-lg font-medium text-earth-900 mb-1.5 leading-snug">
                  {exp.title}
                </h3>
                <p className="text-xs sm:text-sm text-earth-600 leading-relaxed hidden sm:block">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─────────────────────────────── */}
      <section className="section-padding bg-cream-200">
        <div className="container-main">
          <SectionHeader
            title="Khách hàng nói gì"
            subtitle="Những cảm nhận chân thực từ khách đã trải nghiệm tại Tà Thông Đồng."
          />
          {/* 1 col → 2 col tablet → 3 col desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 mt-8">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white p-5 sm:p-6 shadow-sm">
                <span className="text-4xl sm:text-5xl font-serif text-cream-400 leading-none block mb-1">
                  &ldquo;
                </span>
                <p className="text-earth-700 text-sm leading-relaxed mb-4 -mt-3">{t.text}</p>
                <StarRating rating={t.rating} />
                <div className="flex items-center gap-3 mt-4 pt-4 border-t border-cream-300">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover shrink-0"
                    loading="lazy"
                  />
                  <div>
                    <div className="text-sm font-medium text-earth-900">{t.name}</div>
                    <div className="text-xs text-earth-500">{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BOOKING CONTACT ──────────────────────────── */}
      <section id="dat-phong" className="section-padding bg-cream-100">
        <div id="uu-dai" className="container-main">
          <SectionHeader
            title="Đặt phòng ngay"
            subtitle="Liên hệ với chúng tôi để được tư vấn và đặt phòng nhanh chóng."
          />
          <div className="max-w-lg mx-auto mt-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href="tel:19008688"
                className="flex items-center justify-center gap-3 bg-terracotta hover:bg-terracotta-dark text-white min-h-[52px] px-6 font-medium transition-colors duration-200"
              >
                <Phone size={18} />
                <span>Gọi 1900 8688</span>
              </a>
              <a
                href="mailto:hello@tathongdonghomestay.com"
                className="flex items-center justify-center gap-3 border-2 border-earth-800 text-earth-800 hover:bg-earth-800 hover:text-white min-h-[52px] px-6 font-medium transition-all duration-200"
              >
                <Mail size={18} />
                <span>Gửi email</span>
              </a>
            </div>
            <p className="text-center text-sm text-earth-500 mt-4">
              Nhắn tin qua{' '}
              <a
                href="https://m.me/tathongdonghomestay"
                className="text-terracotta hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook Messenger
              </a>
              {' '}· Hỗ trợ 24/7
            </p>
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </>
  )
}
