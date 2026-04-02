"use client";

import { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Mousewheel, Pagination, Keyboard } from 'swiper/modules';
import { motion, AnimatePresence } from 'framer-motion';

import 'swiper/css';
import 'swiper/css/pagination';

interface SlideData {
  slug: string;
  title: string;
  md: string;
}

export function Slideshow({ slides, locale }: { slides: SlideData[], locale: 'zh'|'en' }) {
  const [mounted, setMounted] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="h-screen w-screen bg-black flex items-center justify-center text-white">Loading...</div>;

  return (
    <div className="h-screen w-screen bg-black text-white overflow-hidden font-sans">
      <Swiper
        direction={'vertical'}
        slidesPerView={1}
        spaceBetween={0}
        mousewheel={true}
        keyboard={{ enabled: true }}
        pagination={{ clickable: true }}
        modules={[Mousewheel, Pagination, Keyboard]}
        className="h-full w-full"
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={slide.slug}>
            <div className="h-full w-full flex flex-col items-center justify-center p-12 md:p-24 relative overflow-y-auto">
              {/* Background abstract element */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: activeIndex === index ? 0.3 : 0, scale: activeIndex === index ? 1 : 0.8 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full mix-blend-screen filter blur-3xl -z-10"
              />
              
              <div className="max-w-4xl w-full">
                <motion.h1 
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: activeIndex === index ? 0 : 50, opacity: activeIndex === index ? 1 : 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-4xl md:text-6xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400"
                >
                  {slide.title}
                </motion.h1>

                <motion.div 
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: activeIndex === index ? 0 : 30, opacity: activeIndex === index ? 1 : 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="prose prose-invert prose-lg md:prose-xl max-w-none"
                  dangerouslySetInnerHTML={{ __html: slide.md || '<p>Content rendering...</p>' }}
                />
              </div>

              <div className="absolute bottom-8 left-8 text-sm text-gray-500 font-mono tracking-widest uppercase">
                {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </div>
              <div className="absolute top-8 right-8 text-sm text-gray-500 font-mono">
                {locale.toUpperCase()} VER
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
