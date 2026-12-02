import React, { useState, useEffect } from 'react'
import { ArrowRight, Users, BookOpen, TrendingUp } from 'lucide-react'
import carousel1 from '../assets/hero1.jpg'
import heroimage2 from '../assets/hero2.jpeg'
import hero3 from '../assets/hero3.jpg'
import hero4 from '../assets/hero6.jpg'
import { useLanguage } from '../Context/LanguageContext'

const featureIcons = [Users, BookOpen, TrendingUp]

const Hero = () => {
  const { t, language } = useLanguage()
  const [activeSlide, setActiveSlide] = useState(0)

  const handleJoinVedacraft = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleExploreCommunity = () => {
    document.getElementById('community')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const slides = [
    {
      background: carousel1,
      heading: t.hero.slide1.heading.map((line, index) => (
        <React.Fragment key={index}>
          {index > 0 && <br />}
          {line}
        </React.Fragment>
      )),
      description: t.hero.slide1.description,
      buttonText: t.hero.slide1.button,
      onButtonClick: handleJoinVedacraft,
    },
    {
      background: heroimage2,
      heading: t.hero.slide2.heading,
      description: t.hero.slide2.description,
      buttonText: t.hero.slide2.button,
      features: t.hero.slide2.features.map((f, i) => ({ ...f, icon: featureIcons[i] })),
      onButtonClick: handleExploreCommunity,
    },
    {
      background: hero3,
      heading: t.hero.slide3.heading,
      description: t.hero.slide3.description,
      buttonText: t.hero.slide3.button,
      onButtonClick: handleJoinVedacraft,
    },
    {
      background: hero4,
      heading: t.hero.slide4.heading,
      description: t.hero.slide4.description,
      buttonText: t.hero.slide4.button,
      onButtonClick: handleExploreCommunity,
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="home"
      className={`relative w-full overflow-hidden border border-gray-200 ${
        language === 'ta' ? 'min-h-[560px] md:min-h-[500px]' : 'min-h-[520px] md:min-h-[560px]'
      }`}
    >
      {slides.map((slide, index) => (
        <div
          key={index}
          aria-hidden={index !== activeSlide}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            index === activeSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          style={{
            backgroundImage: `url(${slide.background})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Directional scrim: solid enough over the text column to guarantee
              contrast, fading out so the photo still reads on the right. */}
          <div
            className="absolute inset-0 hidden md:block"
            style={{
              background:
                'linear-gradient(90deg, rgba(21, 122, 12, 0.92) 0%, rgba(21, 122, 12, 0.69) 10%, rgba(21, 122, 12, 0.51) 20%, rgba(25, 160, 25, 0.18) 30%)',
            }}
          />
          {/* Mobile: text spans full width, so use a flat scrim instead of a directional one */}
          <div className="absolute inset-0 md:hidden bg-[#0B1730]/75" />

          <div
            className={`relative z-10 h-full flex flex-col justify-center ${
              language === 'ta' ? 'px-6 sm:px-8 md:px-14 py-8 md:py-0' : 'px-8 md:px-14 py-12 md:py-0'
            }`}
          >
            <div className={language === 'ta' ? 'max-w-md md:max-w-lg' : 'max-w-md'}>
              <h1
                className={`font-bold leading-tight text-white mb-4 ${
                  language === 'ta' ? 'text-xl sm:text-2xl md:text-3xl' : 'text-2xl md:text-4xl'
                }`}
              >
                {slide.heading}
              </h1>
              <p
                className={`leading-relaxed text-white/85 mb-6 ${
                  language === 'ta' ? 'text-xs sm:text-sm md:text-sm' : 'text-sm md:text-base'
                }`}
              >
                {slide.description}
              </p>

              {slide.features && (
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {slide.features.map((feature, i) => {
                    const Icon = feature.icon
                    return (
                      <div key={i} className="flex flex-col items-start">
                        <span className="flex items-center justify-center w-10 h-10 rounded-full bg-white/15 text-white mb-2">
                          <Icon size={18} />
                        </span>
                        <p className="font-semibold text-white text-sm">{feature.title}</p>
                        <p className="text-white/70 text-xs leading-snug">{feature.text}</p>
                      </div>
                    )
                  })}
                </div>
              )}

              <button
                onClick={slide.onButtonClick}
                className="flex items-center gap-2 bg-[#F2B705] hover:bg-[#d9a400] text-gray-900 font-medium px-6 py-3 rounded-md w-fit transition-colors"
              >
                {slide.buttonText}
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      ))}

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === activeSlide ? 'w-6 bg-[#F2B705]' : 'w-2 bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}

export default Hero