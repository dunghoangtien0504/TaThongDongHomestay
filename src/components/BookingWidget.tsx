'use client'
import { useState } from 'react'
import { Calendar, Users, CheckCircle } from 'lucide-react'

interface BookingWidgetProps {
  price: number
  roomName: string
}

function formatPrice(price: number) {
  return new Intl.NumberFormat('vi-VN').format(price)
}

function getTodayStr() {
  return new Date().toISOString().split('T')[0]
}

function getTomorrowStr() {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d.toISOString().split('T')[0]
}

export default function BookingWidget({ price, roomName }: BookingWidgetProps) {
  const [checkin, setCheckin] = useState(getTodayStr())
  const [checkout, setCheckout] = useState(getTomorrowStr())
  const [guests, setGuests] = useState('2 người lớn')

  const handleBook = () => {
    const msg = encodeURIComponent(
      `Xin chào! Tôi muốn đặt phòng ${roomName}.\nNgày nhận: ${checkin}\nNgày trả: ${checkout}\nSố khách: ${guests}`
    )
    window.open(`https://wa.me/1900868800?text=${msg}`, '_blank')
  }

  return (
    <div className="bg-white border border-cream-300 shadow-md p-5 lg:sticky lg:top-24" id="booking-widget">
      {/* Price header */}
      <div className="mb-4 pb-4 border-b border-cream-200">
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-semibold font-serif text-earth-900">
            {formatPrice(price)}đ
          </span>
          <span className="text-earth-500 text-sm">/đêm</span>
        </div>
        <p className="text-xs text-earth-400 mt-0.5">Giá đã bao gồm VAT</p>
      </div>

      {/* Date inputs — full height 44px for mobile */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div>
          <label className="flex items-center gap-1.5 text-xs font-medium text-earth-600 mb-1.5">
            <Calendar size={12} />
            Nhận phòng
          </label>
          <input
            type="date"
            value={checkin}
            min={getTodayStr()}
            onChange={(e) => setCheckin(e.target.value)}
            className="w-full text-sm border border-cream-300 px-2.5 py-3 min-h-[44px] text-earth-800 bg-cream-50 focus:outline-none focus:border-terracotta transition-colors"
          />
        </div>
        <div>
          <label className="flex items-center gap-1.5 text-xs font-medium text-earth-600 mb-1.5">
            <Calendar size={12} />
            Trả phòng
          </label>
          <input
            type="date"
            value={checkout}
            min={checkin}
            onChange={(e) => setCheckout(e.target.value)}
            className="w-full text-sm border border-cream-300 px-2.5 py-3 min-h-[44px] text-earth-800 bg-cream-50 focus:outline-none focus:border-terracotta transition-colors"
          />
        </div>
      </div>

      {/* Guests — 44px height */}
      <div className="mb-4">
        <label className="flex items-center gap-1.5 text-xs font-medium text-earth-600 mb-1.5">
          <Users size={12} />
          Số khách
        </label>
        <select
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="w-full text-sm border border-cream-300 px-3 min-h-[44px] text-earth-800 bg-cream-50 focus:outline-none focus:border-terracotta transition-colors cursor-pointer"
        >
          <option>1 người lớn</option>
          <option>2 người lớn</option>
          <option>2 người lớn, 1 trẻ em</option>
          <option>2 người lớn, 2 trẻ em</option>
          <option>3 người lớn</option>
          <option>4 người lớn</option>
        </select>
      </div>

      {/* CTA button — 52px height for comfortable tap */}
      <button
        onClick={handleBook}
        className="w-full bg-terracotta hover:bg-terracotta-dark active:bg-terracotta-dark text-white min-h-[52px] font-medium transition-colors duration-200 cursor-pointer text-base"
      >
        Đặt ngay
      </button>

      <p className="text-center text-xs text-earth-500 mt-3 flex items-center justify-center gap-1.5">
        <CheckCircle size={12} className="text-green-600 shrink-0" />
        Xác nhận tức thì · Hỗ trợ 24/7
      </p>
    </div>
  )
}
