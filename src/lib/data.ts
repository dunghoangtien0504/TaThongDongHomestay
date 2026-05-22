export interface Room {
  slug: string
  name: string
  shortDesc: string
  description: string[]
  size: number
  capacity: number
  beds: number
  view: string
  breakfast: boolean
  price: number
  rating: number
  reviewCount: number
  image: string
  gallery: string[]
  amenities: { icon: string; label: string }[]
  suitableFor: string[]
  checkIn: string
  checkOut: string
  childPolicy: string
  extraPersonFee: number
  cancellationPolicy: string
}

export interface Experience {
  icon: string
  title: string
  description: string
}

export interface Testimonial {
  name: string
  location: string
  rating: number
  text: string
  avatar: string
}

export const rooms: Room[] = [
  {
    slug: 'phong-go-am-cung',
    name: 'Phòng Gỗ Ấm Cúng',
    shortDesc: 'Không gian riêng tư với nội thất gỗ thủ công, ấm áp và bình yên giữa rừng thông.',
    description: [
      'Phòng Gỗ Ấm Cúng được thiết kế từ những tấm ván gỗ thủ công, mang lại cảm giác gần gũi thiên nhiên ngay trong không gian nghỉ ngơi. Ánh sáng tự nhiên chan hòa qua cửa sổ lớn, chiếu rọi lên từng thớ gỗ ấm áp.',
      'Phòng có view nhìn ra khoảng xanh của rừng thông, lý tưởng để thư giãn, đọc sách hoặc ngắm sương mai buổi sớm trong không khí trong lành của núi rừng.',
    ],
    size: 28,
    capacity: 2,
    beds: 1,
    view: 'View rừng thông',
    breakfast: true,
    price: 890000,
    rating: 4.8,
    reviewCount: 96,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&q=80&auto=format&fit=crop',
    ],
    amenities: [
      { icon: 'wifi', label: 'WiFi miễn phí' },
      { icon: 'wind', label: 'Điều hòa' },
      { icon: 'shower', label: 'Vòi sen riêng' },
      { icon: 'tree', label: 'Ban công nhỏ' },
      { icon: 'package', label: 'Minibar' },
      { icon: 'zap', label: 'Máy sấy tóc' },
      { icon: 'coffee', label: 'Bữa sáng' },
      { icon: 'car', label: 'Chỗ đậu xe' },
    ],
    suitableFor: ['Cặp đôi', 'Nghỉ dưỡng yên tĩnh', 'Du lịch solo'],
    checkIn: '14:00',
    checkOut: '12:00',
    childPolicy: 'Trẻ em dưới 6 tuổi miễn phí (1 trẻ/phòng)',
    extraPersonFee: 200000,
    cancellationPolicy: 'Miễn phí hủy trước 7 ngày nhận phòng',
  },
  {
    slug: 'bungalow-san-vuon',
    name: 'Bungalow Sân Vườn',
    shortDesc: 'Không gian riêng tư giữa khu vườn xanh mát, phù hợp cho cặp đôi hoặc gia đình nhỏ tìm kiếm kỳ nghỉ yên bình.',
    description: [
      'Bungalow Sân Vườn được thiết kế để hài hòa giữa kiến trúc truyền thống và tiện nghi hiện đại, mang đến cảm giác ấm cúng và thư thái giữa thiên nhiên trong lành của rừng thông.',
      'Phòng có view nhìn ra khu vườn xanh mát, hiền niềng để thường trà, đọc sách hoặc ngắm hoàng hôn. Đây là nơi lý tưởng để thoát khỏi nhịp sống đô thị và tìm lại sự bình yên.',
    ],
    size: 35,
    capacity: 2,
    beds: 1,
    view: 'View vườn',
    breakfast: true,
    price: 1290000,
    rating: 4.9,
    reviewCount: 128,
    image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1200&q=80&auto=format&fit=crop',
    ],
    amenities: [
      { icon: 'wifi', label: 'WiFi miễn phí' },
      { icon: 'wind', label: 'Điều hòa' },
      { icon: 'bath', label: 'Bồn tắm' },
      { icon: 'tree', label: 'Ban công riêng' },
      { icon: 'package', label: 'Minibar' },
      { icon: 'zap', label: 'Máy sấy tóc' },
      { icon: 'coffee', label: 'Bữa sáng' },
      { icon: 'car', label: 'Chỗ đậu xe' },
    ],
    suitableFor: ['Cặp đôi', 'Gia đình nhỏ', 'Nghỉ dưỡng yên tĩnh'],
    checkIn: '14:00',
    checkOut: '12:00',
    childPolicy: 'Trẻ em dưới 6 tuổi miễn phí (1 trẻ/phòng)',
    extraPersonFee: 250000,
    cancellationPolicy: 'Miễn phí hủy trước 7 ngày nhận phòng',
  },
  {
    slug: 'nha-go-doi',
    name: 'Nhà Gỗ Đôi',
    shortDesc: 'Không gian rộng rãi, ấm cúng, phù hợp cho nhóm bạn và gia đình lớn.',
    description: [
      'Nhà Gỗ Đôi là lựa chọn hoàn hảo cho các nhóm bạn hoặc gia đình muốn tận hưởng kỳ nghỉ cùng nhau trong không gian riêng tư và thoáng đãng giữa thiên nhiên.',
      'Với 2 phòng ngủ độc lập, bếp nhỏ và khu vực sinh hoạt chung rộng rãi, Nhà Gỗ Đôi mang lại trải nghiệm như ở nhà riêng giữa rừng thông xanh ngát, thoáng đãng và thư thái.',
    ],
    size: 55,
    capacity: 4,
    beds: 2,
    view: 'View rừng & vườn',
    breakfast: true,
    price: 1590000,
    rating: 4.9,
    reviewCount: 84,
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1606402179428-a57976d71fa4?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1604014237800-1c9102c219da?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80&auto=format&fit=crop',
    ],
    amenities: [
      { icon: 'wifi', label: 'WiFi miễn phí' },
      { icon: 'wind', label: 'Điều hòa' },
      { icon: 'bath', label: 'Bồn tắm' },
      { icon: 'utensils', label: 'Bếp nhỏ' },
      { icon: 'sofa', label: 'Phòng khách' },
      { icon: 'zap', label: 'Máy sấy tóc' },
      { icon: 'coffee', label: 'Bữa sáng' },
      { icon: 'car', label: 'Chỗ đậu xe' },
    ],
    suitableFor: ['Nhóm bạn', 'Gia đình lớn', 'Kỳ nghỉ dài ngày'],
    checkIn: '14:00',
    checkOut: '12:00',
    childPolicy: 'Trẻ em dưới 6 tuổi miễn phí (2 trẻ/phòng)',
    extraPersonFee: 300000,
    cancellationPolicy: 'Miễn phí hủy trước 7 ngày nhận phòng',
  },
]

export const experiences: Experience[] = [
  {
    icon: 'coffee',
    title: 'Bữa sáng tại hiên rừng',
    description: 'Thưởng thức món ngon địa phương trong không gian rừng thông tĩnh lặng, thanh mát và đầy sinh khí.',
  },
  {
    icon: 'palette',
    title: 'Workshop thủ công',
    description: 'Tự tay làm thủ công mỹ nghệ gốm nhỏ xinh cùng với nghệ nhân địa phương tài năng.',
  },
  {
    icon: 'map-pin',
    title: 'Trekking rừng thông',
    description: 'Khám phá những con đường mòn trong rừng thông, hòa mình vào thiên nhiên hùng vĩ.',
  },
  {
    icon: 'flame',
    title: 'Đốt lửa & BBQ tối',
    description: 'Quây quần bên lửa trại, thưởng thức BBQ và ngắm bầu trời đêm đầy sao tuyệt đẹp.',
  },
]

export const testimonials: Testimonial[] = [
  {
    name: 'Ngọc Anh',
    location: 'Hà Nội',
    rating: 5,
    text: 'Không gian rất yên tĩnh, phòng sạch sẽ và ấm cúng. Bữa sáng ngon tuyệt, nhân viên dễ thương và nhiệt tình. Sẽ quay lại lần nữa!',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80&auto=format&fit=crop',
  },
  {
    name: 'Minh Tuấn',
    location: 'TP. Hồ Chí Minh',
    rating: 5,
    text: 'Bungalow xinh xắn, view vườn tuyệt đẹp. Rất phù hợp để nghỉ ngơi và recharge năng lượng sau những ngày làm việc căng thẳng.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80&auto=format&fit=crop',
  },
  {
    name: 'Thu Hằng',
    location: 'Đà Nẵng',
    rating: 5,
    text: 'Trải nghiệm tuyệt vời! Sẽ quay lại vào một ngày gần nhất để tận hưởng không gian bình yên và tiếng thông reo ở đây.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80&auto=format&fit=crop',
  },
]
