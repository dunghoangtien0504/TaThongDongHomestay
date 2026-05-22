import Link from 'next/link'

export default function CTABanner() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1920&q=80&auto=format&fit=crop"
          alt="Phong cảnh thiên nhiên"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-earth-900/70" />
      </div>
      <div className="relative z-10 text-center max-w-2xl mx-auto px-4">
        <h2 className="font-serif text-3xl md:text-4xl font-medium text-cream-100 mb-4">
          Sẵn sàng cho<br />
          <em className="not-italic text-cream-300">kỳ nghỉ tiếp theo?</em>
        </h2>
        <p className="text-cream-400 mb-8 leading-relaxed">
          Tà Thông Đồng luôn sẵn sàng chào đón bạn với những trải nghiệm đáng nhớ giữa rừng thông xanh mát.
        </p>
        <Link
          href="/#dat-phong"
          className="bg-terracotta hover:bg-terracotta-dark text-white px-8 py-4 font-medium transition-colors duration-200 inline-block"
        >
          Đặt homestay ngay
        </Link>
      </div>
    </section>
  )
}
