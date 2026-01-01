"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SlideShow from './SlideShow';
import ServiceBoxes from './ServiceBoxes';
import EmergencyNumbersModal from '@/components/EmergencyNumbersModal';

export default function HomeClient() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="container mx-auto px-4 lg:px-4 py-6 lg:py-8">
      {/* Slide Shows */}
      <SlideShow />

      {/* Services Section */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="bg-white rounded-2xl lg:rounded-3xl shadow-xl border border-red-100"
      >
        <div className="p-4 lg:p-8">
          <div className="text-center mb-6 lg:mb-8">
            <h3 className="text-xl lg:text-2xl font-bold text-gray-800 mb-2">خدمات ما</h3>
            <div className="w-24 h-1 bg-gradient-to-r from-red-500 to-red-600 rounded-full mx-auto" />
          </div>
          
          <ServiceBoxes onEmergencyClick={openModal} />
        </div>
      </motion.div>
      
      <EmergencyNumbersModal 
        isOpen={isModalOpen}
        onClose={closeModal} 
      />

      {/* Footer Section */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="text-center mt-8 lg:mt-12 p-4 lg:p-6 bg-white/50 rounded-2xl"
      >
        <p className="text-gray-600 text-sm lg:text-base">
          هلال احمر جمهوری اسلامی ایران | در خدمت انسانیت
        </p>
        <p className="text-xs lg:text-sm text-gray-500 mt-2">
          تماس: ۱۱۲ | اورژانس: ۱۱۵
        </p>
      </motion.div>
    </div>
  );
}
