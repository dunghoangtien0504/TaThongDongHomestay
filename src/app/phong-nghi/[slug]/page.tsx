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
  coffee: <CoffeeIcon size={26} />,
  palette: <Palette size={26} />,
  'map-pin': <MapPin size={26} />,
  flame: <Flame size={26} />,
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

      <main className="pt-16 md:pt-20">
        {/* Breadcrumb */}
        <div className="bg-cream-100 border-b border-cream-300">
          <div className="container-main py-3">
            <nav className="flex items-center gap-2 text-sm text-earth-500">
              <Link href="/" className="hover:text-earth-800 transition-colors">Trang chủ</Link>
              <ChevronRight size={14} className="text-earth-400" />
              <Link href="/#phong-nghi" className="hover:text-earth-800 transition-colors">Phòng nghỉ</Link>
              <ChevronRight size={14} className="text-earth-400" />
              <span className="text-earth-800 font-medium">{room.name}</span>
            </nav>
          </div>
        </div>

        <div className="container-main py-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
            {/* Left / main content */}
            <div className="lg:col-span-2">
              {/* Room header */}
              <div className="mb-5">
                <h1 className="font-serif text-3xl md:text-4xl font-medium text-earth-900 mb-2">
                  {room.name}
                </h1>
                <p className="text-earth-600 mb-3">{room.shortDesc}</p>

                {/* Specs */}
                <div className="flex flex-wrap gap-4 text-sm text-earth-700 border-y border-cream-300 py-3">
                  <span className="flex items-center gap-1.5">
                    <Ruler size={14} className="text-terracotta" />
                    {room.size}m²
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users size={14} className="text-terracotta" />
                    {room.capacity} người lớn
                  </span>
                  <span className="flex items-center gap-1.5">
                    <BedDouble size={14} className="text-terracotta" />
                    {room.beds} giường đôi
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Eye size={14} className="text-terracotta" />
                    {room.view}
                  </span>
                  {room.breakfast && (
                    <span className="flex items-center gap-1.5">
                      <Coffee size={14} className="text-terracotta" />
                      Bữa sáng included
                    </span>
                  )}
                </div>

                {/* Rating + price */}
                <div className="flex flex-wrap items-center justify-between gap-4 mt-3">
                  <div className="flex items-center gap-2">
                    <StarRating rating={Math.round(room.rating)} size={16} />
                    <span className="font-semibold text-earth-900">{room.rating}</span>
                    <span className="text-earth-500 text-sm">({room.reviewCount} đánh giá)</span>
                  </div>
                  <div className="text-right">
                    <span className="font-serif text-2xl font-semibold text-earth-900">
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
              <div className="mt-8">
                <h2 className="font-serif text-2xl font-medium text-earth-900 mb-4">Giới thiệu</h2>
                <div className="space-y-3">
                  {room.description.map((para, i) => (
                    <p key={i} className="text-earth-700 leading-relaxed">{para}</p>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div className="mt-8">
                <h2 className="font-serif text-2xl font-medium text-earth-900 mb-5">Tiện nghi nổi bật</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {room.amenities.map((am) => (
                    <div
                      key={am.label}
                      className="flex items-center gap-3 p-3 bg-cream-100 border border-cream-300"
                    >
                      <span className="text-terracotta shrink-0">{amenityIcons[am.icon]}</span>
                      <span className="text-sm text-earth-700">{am.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suitable for */}
              <div className="mt-8">
                <h2 className="font-serif text-2xl font-medium text-earth-900 mb-4">Không gian phù hợp</h2>
                <div className="flex flex-wrap gap-2">
                  {room.suitableFor.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 bg-cream-100 border border-cream-300 text-sm text-earth-700 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Experiences */}
              <div className="mt-10">
                <SectionHeader title="Trải nghiệm phù hợp" centered={false} />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {experiences.slice(0, 3).map((exp) => (
                    <div key={exp.title} className="bg-cream-100 p-5 border border-cream-300">
                      <div className="text-terracotta mb-3">{experienceIcons[exp.icon]}</div>
                      <h3 className="font-serif text-base font-medium text-earth-900 mb-1.5">{exp.title}</h3>
                      <p className="text-xs text-earth-600 leading-relaxed">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reviews */}
              <div className="mt-10">
                <SectionHeader title="Đánh giá từ khách lưu trú" centered={false} />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {testimonials.map((t) => (
                    <div key={t.name} className="bg-white p-5 border border-cream-300 shadow-sm">
                      <div className="text-4xl font-serif text-cream-400 leading-none mb-2">&ldquo;</div>
                      <p className="text-earth-700 text-sm leading-relaxed mb-4 -mt-2 line-clamp-4">{t.text}</p>
                      <StarRating rating={t.rating} size={13} />
                      <div className="flex items-center gap-2.5 mt-3 pt-3 border-t border-cream-200">
                        <img
                          src={t.avatar}
                          alt={t.name}
                          className="w-9 h-9 rounded-full object-cover"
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
            </div>

            {/* Right sidebar */}
            <div className="lg:col-span-1">
              {/* Booking widget */}
              <BookingWidget price={room.price} roomName={room.name} />

              {/* Quick info */}
              <div className="mt-5 bg-cream-100 border border-cream-300 p-5">
                <h3 className="font-serif text-lg font-medium text-earth-900 mb-4">Thông tin nhanh</h3>
                <ul className="flex flex-col gap-3.5 text-sm">
                  <li className="flex items-start gap-3">
                    <Clock size={16} className="text-terracotta mt-0.5 shrink-0" />
                    <div>
                      <span className="font-medium text-earth-800">Giờ check-in:</span>
                      <span className="text-earth-600 ml-1">{room.checkIn}</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock size={16} className="text-terracotta mt-0.5 shrink-0" />
                    <div>
                      <span className="font-medium text-earth-800">Giờ check-out:</span>
                      <span className="text-earth-600 ml-1">{room.checkOut}</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Baby size={16} className="text-terracotta mt-0.5 shrink-0" />
                    <div>
                      <span className="font-medium text-earth-800">Chính sách trẻ em:</span>
                      <p className="text-earth-600 mt-0.5">{room.childPolicy}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <UserPlus size={16} className="text-terracotta mt-0.5 shrink-0" />
                    <div>
                      <span className="font-medium text-earth-800">Phụ thu người lớn:</span>
                      <p className="text-earth-600 mt-0.5">
                        {formatPrice(room.extraPersonFee)}đ / người / đêm (từ người thứ 3)
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <XCircle size={16} className="text-terracotta mt-0.5 shrink-0" />
                    <div>
                      <span className="font-medium text-earth-800">Hủy phòng:</span>
                      <p className="text-earth-600 mt-0.5">{room.cancellationPolicy}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 border-t border-cream-300 pt-3.5">
                    <Phone size={16} className="text-terracotta mt-0.5 shrink-0" />
                    <div>
                      <span className="font-medium text-earth-800">Hotline hỗ trợ:</span>
                      <a
                        href="tel:19008688"
                        className="block text-terracotta hover:text-terracotta-dark font-medium mt-0.5"
                      >
                        1900 8688
                      </a>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Related rooms */}
          {relatedRooms.length > 0 && (
            <div className="mt-16">
              <SectionHeader title="Các phòng liên quan" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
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
