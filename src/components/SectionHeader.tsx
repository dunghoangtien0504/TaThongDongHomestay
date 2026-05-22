interface SectionHeaderProps {
  title: string
  subtitle?: string
  centered?: boolean
  light?: boolean
}

export default function SectionHeader({ title, subtitle, centered = true, light = false }: SectionHeaderProps) {
  return (
    <div className={`mb-10 ${centered ? 'text-center' : ''}`}>
      <div className={`flex items-center gap-4 mb-4 ${centered ? 'justify-center' : ''}`}>
        <div className={`h-px w-12 ${light ? 'bg-cream-400' : 'bg-earth-300'}`} />
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" className="text-terracotta shrink-0">
          <path
            d="M11 1C11 1 7 5.5 7 9C7 11.2 8.8 13 11 13C13.2 13 15 11.2 15 9C15 5.5 11 1 11 1Z"
            fill="currentColor"
            opacity="0.6"
          />
          <path
            d="M5 13C5 13 3 16 3 18.5C3 20 4 21 5.5 21C7 21 8 20 8 18.5C8 16 5 13 5 13Z"
            fill="currentColor"
            opacity="0.3"
          />
          <path
            d="M17 13C17 13 19 16 19 18.5C19 20 18 21 16.5 21C15 21 14 20 14 18.5C14 16 17 13 17 13Z"
            fill="currentColor"
            opacity="0.3"
          />
        </svg>
        <div className={`h-px w-12 ${light ? 'bg-cream-400' : 'bg-earth-300'}`} />
      </div>
      <h2 className={`text-3xl md:text-4xl font-serif font-medium ${light ? 'text-cream-100' : 'text-earth-900'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-base max-w-2xl leading-relaxed ${centered ? 'mx-auto' : ''} ${light ? 'text-cream-400' : 'text-earth-600'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
