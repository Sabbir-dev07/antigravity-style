import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-image.jpg';

const slides = [
  {
    id: 1,
    badge: 'New Collection 2024',
    headline: 'DEFY THE',
    headlineAccent: 'ORDINARY',
    description: 'Premium streetwear crafted for those who dare to stand out. Experience the fusion of Bangladeshi heritage and urban culture.',
    image: heroImage,
    cta: { label: 'Shop Now', link: '/shop' },
    secondary: { label: 'New Arrivals', link: '/shop?category=new-arrivals' },
  },
  {
    id: 2,
    badge: 'Limited Edition',
    headline: 'URBAN',
    headlineAccent: 'LEGENDS',
    description: 'Discover exclusive designs that blend comfort with cutting-edge street style. Made for the bold.',
    image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=1920&h=1080&fit=crop',
    cta: { label: 'Explore', link: '/shop?category=hoodies' },
    secondary: { label: 'Best Sellers', link: '/shop?filter=bestseller' },
  },
  {
    id: 3,
    badge: 'Season Essentials',
    headline: 'REDEFINE',
    headlineAccent: 'YOUR STYLE',
    description: 'Elevate your wardrobe with premium basics and statement pieces designed for the modern lifestyle.',
    image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&h=1080&fit=crop',
    cta: { label: 'Shop Collection', link: '/shop' },
    secondary: { label: 'View Lookbook', link: '/shop?category=t-shirts' },
  },
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Images */}
      <AnimatePresence mode="wait">
        {slides.map((slide, index) =>
          index === currentSlide ? (
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 1, ease: 'easeInOut' }}
              className="absolute inset-0 z-0"
            >
              <img
                src={slide.image}
                alt={`${slide.headline} ${slide.headlineAccent}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/30" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-transparent to-transparent" />
            </motion.div>
          ) : null
        )}
      </AnimatePresence>

      {/* Content */}
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <motion.span 
                className="inline-block text-accent font-medium tracking-[0.3em] uppercase text-sm mb-6 border border-accent/30 px-4 py-2 rounded-full backdrop-blur-sm"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                {slides[currentSlide].badge}
              </motion.span>

              <h1 className="heading-display text-primary-foreground mb-6 leading-[0.9]">
                {slides[currentSlide].headline}
                <br />
                <span className="text-accent-gradient">{slides[currentSlide].headlineAccent}</span>
              </h1>

              <p className="body-large text-primary-foreground/80 mb-10 max-w-lg leading-relaxed">
                {slides[currentSlide].description}
              </p>

              <div className="flex flex-wrap gap-4">
                <Button variant="hero" size="xl" asChild className="group">
                  <Link to={slides[currentSlide].cta.link}>
                    {slides[currentSlide].cta.label}
                    <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button variant="heroOutline" size="xl" asChild>
                  <Link to={slides[currentSlide].secondary.link}>
                    {slides[currentSlide].secondary.label}
                  </Link>
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Pagination Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20">
        <div className="flex items-center gap-1 bg-foreground/20 backdrop-blur-md rounded-full px-2 py-2 border border-primary-foreground/10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`relative h-8 flex items-center justify-center transition-all duration-500 ${
                index === currentSlide ? 'w-12' : 'w-8'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            >
              <span
                className={`font-display text-sm tracking-wider transition-all duration-300 ${
                  index === currentSlide
                    ? 'text-accent scale-110'
                    : 'text-primary-foreground/50 hover:text-primary-foreground/80'
                }`}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              {index === currentSlide && (
                <motion.div
                  layoutId="activeSlide"
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-accent rounded-full"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-foreground/10 z-20">
        <motion.div
          key={currentSlide}
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 5, ease: 'linear' }}
          className="h-full bg-accent"
        />
      </div>
    </section>
  );
};

export default HeroSlider;
