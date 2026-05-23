'use client'

interface MobileBookingBarProps {
  price: number
}

function formatPrice(price: number) {
  return new Intl.NumberFormat('vi-VN').format(price)
}

export default function MobileBookingBar({ price }: MobileBookingBarProps) {
  const scrollToWidget = () => {
    const el = document.getElementById('booking-widget')
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    /* Sticky bottom bar — only visible on mobile/tablet (hidden on lg+) */
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-cream-300 shadow-[0_-4px_12px_rgba(0,0,0,0.08)]">
      <div className="flex items-center justify-between px-4 py-3 max-w-7xl mx-auto">
        <div>
          <div className="flex items-baseline gap-1">
            <span className="font-serif text-xl font-semibold text-earth-900">
              {formatPrice(price)}đ
            </span>
            <span className="text-xs text-earth-500">/đêm</span>
          </div>
          <p className="text-xs text-earth-400">Giá đã bao gồm VAT</p>
        </div>
        <button
          onClick={scrollToWidget}
          className="bg-terracotta hover:bg-terracotta-dark active:bg-terracotta-dark text-white px-7 min-h-[48px] font-medium transition-colors duration-200"
        >
          Đặt ngay
        </button>
      </div>
    </div>
  )
}
