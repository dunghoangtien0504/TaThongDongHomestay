import type { Metadata } from 'next'
import { Playfair_Display, Be_Vietnam_Pro } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['vietnamese', 'latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
})

const beVietnam = Be_Vietnam_Pro({
  subsets: ['vietnamese', 'latin'],
  variable: '--font-be-vietnam',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Tà Thông Đồng Homestay – Nghỉ dưỡng giữa rừng thông',
  description:
    'Không gian nghỉ dưỡng ấm cúng, gần gũi thiên nhiên và đậm chất bản địa giữa rừng thông xanh ngát. Đặt phòng ngay hôm nay.',
  keywords: 'homestay, tà thông đồng, nghỉ dưỡng, rừng thông, đà lạt, bungalow',
  openGraph: {
    title: 'Tà Thông Đồng Homestay',
    description: 'Nghỉ dưỡng ấm cúng giữa rừng thông xanh ngát',
    type: 'website',
    locale: 'vi_VN',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${playfair.variable} ${beVietnam.variable}`}>
      <body>{children}</body>
    </html>
  )
}
