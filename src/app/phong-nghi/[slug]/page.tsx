import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  ChevronRight, Ruler, Users, BedDouble, Eye, Coffee, Wifi,
  Wind, Bath, Car, Zap, Package, Utensils, Sofa, Trees,
  ShowerHead, Clock, Phone, Baby, UserPlus, XCircle,
  Coffee as CoffeeIcon, Palette, MapPin, Flame,
} from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CTABanner from '@/components/CTABanner'
import SectionHeader from '@/components/SectionHeader'
import StarRating from '@/components/StarRating'
import ImageGallery from '@/components/ImageGallery'
import BookingWidget from '@/components/BookingWidget'
import MobileBookingBar from '@/components/MobileBookingBar'
import RoomCard from '@/components/RoomCard'
import { rooms, experiences, testimonials } from '@/lib/data'

export async function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }))
}

const amenityIcons: Record<string, React.ReactNode> = {
  wifi: <Wifi size={18} />,
  wind: <Wind size={18} />,
  bath: <Bath size={18} />,
  shower: <ShowerHead size={18} />,
  tree: <Trees size={18} />,
  package: <Package size={18} />,
  zap: <Zap size={18} />,
  coffee: <Coffee size={18} />,
  car: <Car size={18} />,
  utensils: <Utensils size={18} />,
  sofa: <Sofa size={18} />,
}

const experienceIcons: Record<string, React.ReactNode> = {
  coffee: <CoffeeIcon size={24} />,
  palette: <Palette size={24} />,
  'map-pin': <MapPin size={24} />,
  flame: <Flame size={24} />,
}

function formatPrice(price: number) {
  return new Intl.NumberFormat('vi-VN').format(price)
}

export default function RoomDetailPage({ params }: { params: { slug: string } }) {
  const room = rooms.find((r) => r.slug === params.slug)
  if (!room) notFound()

  const relatedRooms = rooms.filter((r) => r.slug !== room.slug)

  return (
    <>
      <Navbar />

      {/* Mobile sticky bottom bar */}
      <MobileBookingBar price={room.price} />

      <main className="pt-16 md:pt-20 pb-20 lg:pb-0">
        {/* Breadcrumb */}
        <div className="bg-cream-100 border-b border-cream-300">
          <div className="container-main py-3">
            <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-earth-500 overflow-x-auto whitespace-nowrap">
              <Link href="/" className="hover:text-earth-800 transition-colors shrink-0">Trang chủ</Link>
              <ChevronRight size={13} className="text-earth-400 shrink-0" />
              <Link href="/#phong-nghi" className="hover:text-earth-800 transition-colors shrink-0">Phòng nghỉ</Link>
              <ChevronRight size={13} className="text-earth-400 shrink-0" />
              <span className="text-earth-800 font-medium truncate">{room.name}</span>
            </nav>
          </div>
        </div>

        <div className="container-main py-6 md:py-10">
          {/*
            Grid layout:
            - Mobile/tablet: single column, sidebar first (order trick)
            - Desktop (lg+): 2/3 main + 1/3 sidebar side by side
          */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10">

            {/* ── SIDEBAR (booking widget) ─────────────────
                On mobile: shown first via order-first
                On desktop: right column, sticky         */}
            <div className="lg:col-span-1 order-first lg:order-none">
              <BookingWidget price={room.price} roomName={room.name} />

              {/* Quick info card */}
              <div className="mt-4 bg-cream-100 border border-cream-300 p-4 sm:p-5">
                <h3 className="font-serif text-base sm:text-lg font-medium text-earth-900 mb-4">
                  Thông tin nhanh
                </h3>
                <ul className="flex flex-col gap-3 text-sm">
                  {[
                    { Icon: Clock, label: 'Giờ check-in', value: room.checkIn },
                    { Icon: Clock, label: 'Giờ check-out', value: room.checkOut },
                  ].map(({ Icon, label, value }) => (
                    <li key={label} className="flex items-center gap-3">
                      <Icon size={15} className="text-terracotta shrink-0" />
                      <span className="text-earth-500">{label}:</span>
                      <span className="font-medium text-earth-800 ml-auto">{value}</span>
                    </li>
                  ))}
                  <li className="flex items-start gap-3 pt-2 border-t border-cream-200">
                    <Baby size={15} className="text-terracotta shrink-0 mt-0.5" />
                    <div>
                      <span className="font-medium text-earth-800 block">Trẻ em</span>
                      <span className="text-earth-500 text-xs">{room.childPolicy}</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <UserPlus size={15} className="text-terracotta shrink-0 mt-0.5" />
                    <div>
                      <span className="font-medium text-earth-800 block">Phụ thu người lớn</span>
                      <span className="text-earth-500 text-xs">
                        {formatPrice(room.extraPersonFee)}đ/người/đêm (từ người thứ 3)
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <XCircle size={15} className="text-terracotta shrink-0 mt-0.5" />
                    <div>
                      <span className="font-medium text-earth-800 block">Hủy phòng</span>
                      <span className="text-earth-500 text-xs">{room.cancellationPolicy}</span>
                    </div>
                  </li>
                  <li className="flex items-center gap-3 pt-2 border-t border-cream-200">
                    <Phone size={15} className="text-terracotta shrink-0" />
                    <div>
                      <span className="text-earth-500 block text-xs">Hotline hỗ trợ</span>
                      <a
                        href="tel:19008688"
                        className="text-terracotta hover:text-terracotta-dark font-semibold"
                      >
                        1900 8688
                      </a>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* ── MAIN CONTENT ─────────────────────────── */}
            <div className="lg:col-span-2 order-last lg:order-none">

              {/* Room header */}
              <div className="mb-5">
                <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-medium text-earth-900 mb-2 leading-snug">
                  {room.name}
                </h1>
                <p className="text-earth-600 text-sm sm:text-base mb-4">{room.shortDesc}</p>

                {/* Specs — wraps naturally on mobile */}
                <div className="flex flex-wrap gap-3 text-sm text-earth-700 border-y border-cream-300 py-3">
                  <span className="flex items-center gap-1.5 whitespace-nowrap">
                    <Ruler size={14} className="text-terracotta" />{room.size}m²
                  </span>
                  <span className="flex items-center gap-1.5 whitespace-nowrap">
                    <Users size={14} className="text-terracotta" />{room.capacity} người lớn
                  </span>
                  <span className="flex items-center gap-1.5 whitespace-nowrap">
                    <BedDouble size={14} className="text-terracotta" />{room.beds} giường đôi
                  </span>
                  <span className="flex items-center gap-1.5 whitespace-nowrap">
                    <Eye size={14} className="text-terracotta" />{room.view}
                  </span>
                  {room.breakfast && (
                    <span className="flex items-center gap-1.5 whitespace-nowrap">
                      <Coffee size={14} className="text-terracotta" />Bữa sáng included
                    </span>
                  )}
                </div>

                {/* Rating + price */}
                <div className="flex flex-wrap items-center justify-between gap-3 mt-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <StarRating rating={Math.round(room.rating)} size={15} />
                    <span className="font-semibold text-earth-900 text-sm">{room.rating}</span>
                    <span className="text-earth-500 text-sm">({room.reviewCount} đánh giá)</span>
                  </div>
                  <div className="text-right">
                    <span className="font-serif text-xl sm:text-2xl font-semibold text-earth-900">
                      {formatPrice(room.price)}đ
                    </span>
                    <span className="text-earth-500 text-sm"> /đêm</span>
                    <p className="text-xs text-earth-400">Giá đã bao gồm VAT</p>
                  </div>
                </div>
              </div>

              {/* Image gallery */}
              <ImageGallery images={room.gallery} roomName={room.name} />

              {/* Description */}
              <div className="mt-7 sm:mt-8">
                <h2 className="font-serif text-xl sm:text-2xl font-medium text-earth-900 mb-3">Giới thiệu</h2>
                <div className="space-y-3">
                  {room.description.map((para, i) => (
                    <p key={i} className="text-earth-700 leading-relaxed text-sm sm:text-base">{para}</p>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div className="mt-7 sm:mt-8">
                <h2 className="font-serif text-xl sm:text-2xl font-medium text-earth-900 mb-4">Tiện nghi nổi bật</h2>
                {/* 2 col mobile → 4 col sm+ */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                  {room.amenities.map((am) => (
                    <div
                      key={am.label}
                      className="flex items-center gap-2.5 p-3 bg-cream-100 border border-cream-300 min-h-[44px]"
                    >
                      <span className="text-terracotta shrink-0">{amenityIcons[am.icon]}</span>
                      <span className="text-xs sm:text-sm text-earth-700 leading-tight">{am.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suitable for */}
              <div className="mt-7 sm:mt-8">
                <h2 className="font-serif text-xl sm:text-2xl font-medium text-earth-900 mb-3">Không gian phù hợp</h2>
                <div className="flex flex-wrap gap-2">
                  {room.suitableFor.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 sm:px-4 py-2 bg-cream-100 border border-cream-300 text-sm text-earth-700 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Experiences */}
              <div className="mt-8 sm:mt-10">
                <SectionHeader title="Trải nghiệm phù hợp" centered={false} />
                {/* 1 col mobile → 3 col sm+ */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  {experiences.slice(0, 3).map((exp) => (
                    <div key={exp.title} className="bg-cream-100 p-4 sm:p-5 border border-cream-300">
                      <div className="text-terracotta mb-3">{experienceIcons[exp.icon]}</div>
                      <h3 className="font-serif text-sm sm:text-base font-medium text-earth-900 mb-1.5">
                        {exp.title}
                      </h3>
                      <p className="text-xs text-earth-600 leading-relaxed">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reviews */}
              <div className="mt-8 sm:mt-10">
                <SectionHeader title="Đánh giá từ khách lưu trú" centered={false} />
                {/* 1 col → 2 col sm → 3 col lg */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  {testimonials.map((t) => (
                    <div key={t.name} className="bg-white p-4 sm:p-5 border border-cream-300 shadow-sm">
                      <div className="text-3xl sm:text-4xl font-serif text-cream-400 leading-none mb-1">&ldquo;</div>
                      <p className="text-earth-700 text-xs sm:text-sm leading-relaxed mb-3 -mt-1 line-clamp-4">
                        {t.text}
                      </p>
                      <StarRating rating={t.rating} size={13} />
                      <div className="flex items-center gap-2.5 mt-3 pt-3 border-t border-cream-200">
                        <img
                          src={t.avatar}
                          alt={t.name}
                          className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover shrink-0"
                          loading="lazy"
                        />
                        <div>
                          <div className="text-xs sm:text-sm font-medium text-earth-900">{t.name}</div>
                          <div className="text-xs text-earth-500">{t.location}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Related rooms */}
          {relatedRooms.length > 0 && (
            <div className="mt-12 sm:mt-16">
              <SectionHeader title="Các bungalow liên quan" />
              {/* 1 col → 2 col → 3 col */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-6 sm:mt-8">
                {relatedRooms.map((r) => (
                  <RoomCard key={r.slug} room={r} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <CTABanner />
      <Footer />
    </>
  )
}
