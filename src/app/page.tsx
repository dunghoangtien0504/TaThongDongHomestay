import Link from 'next/link'
import { Star, MapPin, Home, Coffee, Palette, Flame, ArrowRight, Phone, Mail } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import SectionHeader from '@/components/SectionHeader'
import RoomCard from '@/components/RoomCard'
import CTABanner from '@/components/CTABanner'
import StarRating from '@/components/StarRating'
import { rooms, experiences, testimonials } from '@/lib/data'

const experienceIcons: Record<string, React.ReactNode> = {
  coffee: <Coffee size={28} />,
  palette: <Palette size={28} />,
  'map-pin': <MapPin size={28} />,
  flame: <Flame size={28} />,
}

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1920&q=80&auto=format&fit=crop"
            alt="Tà Thông Đồng Homestay – Rừng thông xanh ngát"
            className="w-full h-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/65" />
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 pt-20">
          <p className="text-xs md:text-sm tracking-[0.4em] font-light mb-5 opacity-80 uppercase">
            Tà Thông Đồng Homestay
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium leading-tight mb-6">
            Chạm vào vẻ đẹp<br />
            <em className="not-italic text-cream-300">bình yên</em> của<br />
            homestay Việt
          </h1>
          <p className="text-base md:text-lg text-white/75 max-w-xl mx-auto mb-10 leading-relaxed">
            Không gian nghỉ dưỡng ấm cúng, gần gũi thiên nhiên và đậm chất bản địa giữa rừng thông xanh ngát.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#phong-nghi"
              className="bg-terracotta hover:bg-terracotta-dark text-white px-8 py-4 font-medium transition-colors duration-200"
            >
              Khám phá ngay
            </Link>
            <Link
              href="#trai-nghiem"
              className="border border-white/60 hover:bg-white hover:text-earth-900 text-white px-8 py-4 font-medium transition-all duration-200"
            >
              Xem trải nghiệm
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>
      </section>

      {/* About */}
      <section className="section-padding bg-cream-100">
        <div className="container-main">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-10 bg-earth-300" />
                <span className="text-xs tracking-[0.3em] text-terracotta uppercase font-medium">Về chúng tôi</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-medium text-earth-900 mb-5 leading-snug">
                Về Tà Thông Đồng
              </h2>
              <p className="text-earth-600 leading-relaxed mb-4">
                Tà Thông Đồng là homestay tuyển chọn nằm giữa rừng thông xanh mát — không gian nghỉ dưỡng ấm cúng, hòa mình vào thiên nhiên và văn hóa bản địa, để mỗi chuyến đi đều trở thành kỷ niệm nhớ.
              </p>
              <p className="text-earth-600 leading-relaxed mb-8">
                Chúng tôi mang đến không gian nghỉ ngơi chân thực, nơi bạn có thể lắng nghe tiếng thông reo, thưởng thức bữa sáng trong lành và thoát khỏi nhịp sống đô thị ồn ào.
              </p>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { icon: <MapPin size={18} />, value: '1', label: 'Điểm đến' },
                  { icon: <Home size={18} />, value: '3+', label: 'Không gian' },
                  { icon: <Star size={18} fill="#D4A017" stroke="none" />, value: '4.9/5', label: 'Đánh giá' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="flex justify-center text-terracotta mb-1.5">{stat.icon}</div>
                    <div className="font-serif text-2xl font-semibold text-earth-900">{stat.value}</div>
                    <div className="text-xs text-earth-500 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1506461883276-594a12b11cf3?w=800&q=80&auto=format&fit=crop"
                alt="Cảnh quan Tà Thông Đồng"
                className="w-full aspect-[4/5] object-cover shadow-xl"
                loading="lazy"
              />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-cream-200 border-4 border-cream-100 overflow-hidden hidden md:block">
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

      {/* Rooms */}
      <section id="phong-nghi" className="section-padding bg-cream-200">
        <div className="container-main">
          <SectionHeader
            title="Không gian lưu trú"
            subtitle="Mỗi phòng là một thế giới riêng — nơi sự ấm cúng của gỗ hòa cùng vẻ đẹp hoang sơ của rừng thông."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {rooms.map((room) => (
              <RoomCard key={room.slug} room={room} />
            ))}
          </div>
        </div>
      </section>

      {/* Experiences */}
      <section id="trai-nghiem" className="section-padding bg-cream-100">
        <div className="container-main">
          <SectionHeader
            title="Trải nghiệm bản địa"
            subtitle="Hơn cả nơi lưu trú — Tà Thông Đồng mang đến những khoảnh khắc sống chậm thật sự đáng nhớ."
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
            {experiences.map((exp) => (
              <div
                key={exp.title}
                className="text-center p-6 bg-white hover:bg-cream-50 transition-colors duration-200 group"
              >
                <div className="text-terracotta flex justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                  {experienceIcons[exp.icon]}
                </div>
                <h3 className="font-serif text-lg font-medium text-earth-900 mb-2">{exp.title}</h3>
                <p className="text-sm text-earth-600 leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-cream-200">
        <div className="container-main">
          <SectionHeader
            title="Khách hàng nói gì"
            subtitle="Những cảm nhận chân thực từ khách đã trải nghiệm tại Tà Thông Đồng."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white p-6 shadow-sm">
                <div className="mb-4">
                  <span className="text-5xl font-serif text-cream-400 leading-none">&ldquo;</span>
                </div>
                <p className="text-earth-700 text-sm leading-relaxed mb-5 -mt-4">{t.text}</p>
                <StarRating rating={t.rating} />
                <div className="flex items-center gap-3 mt-4 pt-4 border-t border-cream-300">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover"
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

      {/* Booking contact section */}
      <section id="dat-phong" className="section-padding bg-cream-100">
        <div id="uu-dai" className="container-main">
          <SectionHeader
            title="Đặt phòng ngay"
            subtitle="Liên hệ với chúng tôi để được tư vấn và đặt phòng nhanh chóng."
          />
          <div className="max-w-2xl mx-auto mt-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="tel:19008688"
                className="flex items-center justify-center gap-3 bg-terracotta hover:bg-terracotta-dark text-white py-4 px-6 font-medium transition-colors duration-200"
              >
                <Phone size={18} />
                <span>Gọi 1900 8688</span>
              </a>
              <a
                href="mailto:hello@tathongdonghomestay.com"
                className="flex items-center justify-center gap-3 border-2 border-earth-800 text-earth-800 hover:bg-earth-800 hover:text-white py-4 px-6 font-medium transition-all duration-200"
              >
                <Mail size={18} />
                <span>Gửi email</span>
              </a>
            </div>
            <p className="text-center text-sm text-earth-500 mt-4">
              Hoặc nhắn tin qua{' '}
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
