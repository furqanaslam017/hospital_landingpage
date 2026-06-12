import React from 'react'
import textline from '../assets/textline.svg'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center' | 'right'
  className?: string
  imageSrc?: string
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className,
  imageSrc,
}) => {
  const alignClass =
    align === 'left' ? 'items-start text-left' : align === 'right' ? 'items-end text-right' : 'items-center text-center'
  const alignSelf = align === 'left' ? 'self-start' : align === 'right' ? 'self-end' : 'self-center'

  return (
    <div className={`flex flex-col gap-2 mt-8 sm:mt-12 md:mt-16 px-4 ${alignClass} ${className ?? ''}`}>
      {eyebrow && (
        <div className="inline-flex items-center gap-2">
          <h4 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#9178A5]">{eyebrow}</h4>
        </div>
      )}
      <h2 className="font-poppins text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight text-[#6e2adb]">{title}</h2>
      {subtitle && (
        <div className="inline-block items-center gap-2">
          <img src={textline} alt="decorative line" className="h-1.5 sm:h-2 w-auto select-none" />
          <p className="max-w-3xl text-xs sm:text-sm md:text-base text-[#6B5A7B] leading-relaxed">{subtitle}</p>
        </div>
      )}
      {imageSrc && (
        <img src={imageSrc} alt="section visual" className={`mt-3 sm:mt-4 max-w-full h-auto ${alignSelf}`} />
      )}
    </div>
  )
}

export default SectionHeading
