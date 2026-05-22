import Link from 'next/link'
import { Star, ArrowRight } from 'lucide-react'
import type { Room } from '@/lib/data'

interface RoomCardProps {
  room: Room
}

function formatPrice(price: number) {
  return new Intl.NumberFormat('vi-VN').format(price)
}

export default function RoomCard({ room }: RoomCardProps) {
  return (
    <div className="bg-white overflow-hidden group card-hover shadow-sm">
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={room.image}
          alt={room.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-5">
        <div className="flex items-center gap-1.5 mb-2">
          <Star size={14} fill="#D4A017" stroke="none" />
          <span className="text-sm font-medium text-earth-800">{room.rating}</span>
          <span className="text-sm text-earth-500">({room.reviewCount} đánh giá)</span>
        </div>
        <h3 className="font-serif text-xl font-medium text-earth-900 mb-2">{room.name}</h3>
        <p className="text-sm text-earth-600 leading-relaxed mb-4 line-clamp-2">{room.shortDesc}</p>
        <div className="flex items-center justify-between pt-3 border-t border-cream-300">
          <div>
            <span className="text-lg font-semibold text-earth-900">
              {formatPrice(room.price)}đ
            </span>
            <span className="text-xs text-earth-500"> /đêm</span>
          </div>
          <Link
            href={`/phong-nghi/${room.slug}/`}
            className="flex items-center gap-1.5 text-sm font-medium text-terracotta hover:text-terracotta-dark transition-colors group/link"
          >
            Xem chi tiết
            <ArrowRight
              size={14}
              className="transition-transform duration-200 group-hover/link:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </div>
  )
}
