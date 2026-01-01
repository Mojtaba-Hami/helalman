"use client"
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const slides1 = [
  {
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    title: "امدادرسانی در حوادث طبیعی",
    description: "آماده خدمت‌رسانی به هموطنان در تمامی شرایط"
  },
  {
    image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    title: "خدمات درمانی رایگان",
    description: "ارائه خدمات پزشکی و درمانی به نیازمندان"
  },
  {
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    title: "آموزش کمک‌های اولیه",
    description: "آموزش مهارت‌های حیاتی به شهروندان"
  }
];

const slides2 = [
  {
    image: "https://images.unsplash.com/photo-1594213291804-8d16bc3ecc0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    title: "اهدای خون نجات‌بخش",
    description: "کمک به نجات جان بیماران"
  },
  {
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    title: "کمک به محرومان",
    description: "حمایت از قشر آسیب‌پذیر جامعه"
  }
];

export default function SlideShow() {
  const [currentSlide1, setCurrentSlide1] = useState(0);
  const [currentSlide2, setCurrentSlide2] = useState(0);

  useEffect(() => {
    const interval1 = setInterval(() => {
      setCurrentSlide1((prev) => (prev + 1) % slides1.length);
    }, 4000);
    
    const interval2 = setInterval(() => {
      setCurrentSlide2((prev) => (prev + 1) % slides2.length);
    }, 3500);

    return () => {
      clearInterval(interval1);
      clearInterval(interval2);
    };
  }, []);

  const SliderComponent = ({ slides, currentSlide, setCurrentSlide, className }) => (
    <div className={`relative rounded-xl lg:rounded-2xl overflow-hidden shadow-2xl ${className}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6 }}
          className="relative h-full"
        >
          <img 
            src={slides[currentSlide].image} 
            alt={slides[currentSlide].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute bottom-0 right-0 p-4 lg:p-6 text-white text-right">
            <motion.h3 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-lg lg:text-xl font-bold mb-2"
            >
              {slides[currentSlide].title}
            </motion.h3>
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-xs lg:text-sm opacity-90"
            >
              {slides[currentSlide].description}
            </motion.p>
          </div>
        </motion.div>
      </AnimatePresence>
      
      <div className="absolute bottom-4 left-4 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-white shadow-lg' : 'bg-white/50 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="flex flex-col lg:flex-row gap-4 lg:gap-6 h-60 lg:h-80 mb-6 lg:mb-8"
    >
      <SliderComponent 
        slides={slides1}
        currentSlide={currentSlide1}
        setCurrentSlide={setCurrentSlide1}
        className="flex-1 lg:flex-[1.6]"
      />
      <SliderComponent 
        slides={slides2}
        currentSlide={currentSlide2}
        setCurrentSlide={setCurrentSlide2}
        className="flex-1"
      />
    </motion.div>
  );
}
