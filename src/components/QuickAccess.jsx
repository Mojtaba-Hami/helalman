"use client"
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  GraduationCap, 
  Handshake, 
  MapPin, 
  Activity, 
  Heart, 
  Phone, 
  Newspaper,
  Info,
  Users,
  PhoneCall,
  Shield,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Link from 'next/link';

export default function QuickAccess({ isOpen, setIsOpen }) {
  const services = [
    { title: 'آموزش', icon: BookOpen, color: 'text-blue-600' , link:"education"},
    { title: 'دوره‌ها', icon: GraduationCap, color: 'text-green-600' , link:"courses"},
    { title: 'مشارکت', icon: Handshake, color: 'text-purple-600' },
    { title: 'مراکز جمعیت', icon: MapPin, color: 'text-orange-600', link:"marakez" },
    { title: 'عملیات', icon: Activity, color: 'text-red-600' },
    { title: 'پویش', icon: Heart, color: 'text-pink-600' },
    { title: '112', icon: Phone, color: 'text-yellow-600' },
    { title: 'اخبار جمعیت', icon: Newspaper, color: 'text-indigo-600', link:"/news" },
    { title: 'معرفی جمعیت', icon: Info, color: 'text-teal-600' },
    { title: 'سازماندهی', icon: Users, color: 'text-cyan-600' },
    { title: 'تماس با ما', icon: PhoneCall, color: 'text-emerald-600', link:"/contact" },
    { title: 'سلامت یار', icon: Shield, color: 'text-violet-600' }
  ];

  return (
    <TooltipProvider>
      <div className="fixed top-11 left-0 h-full z-40 hidden md:flex items-center">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="sidebar-panel"
              initial={{ x: -64 }}
              animate={{ x: 0 }}
              exit={{ x: -64 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="w-16 h-full bg-white border-r border-gray-200 shadow-lg"
            >
              <div className="flex flex-col items-center justify-center h-full gap-2 py-4 overflow-y-auto">
                {services.map((service, index) => (
                  <Tooltip key={service.title} delayDuration={100}>
                    <TooltipTrigger asChild>
                      <motion.button
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: 0.2 + index * 0.05 }}
                        whileHover={{ scale: 1.15, rotate: 5 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-1 group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-gray-100 group-hover:bg-red-50 flex items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-200 border group-hover:border-red-100">
                          
                        <Link href={service.link?service.link:'/'}><service.icon className={`w-4 h-4 ${service.color} transition-colors duration-200`} /></Link>
                        </div>
                      </motion.button>
                    </TooltipTrigger>
                    <TooltipContent side="right" className="bg-gray-800 text-white border-none shadow-xl rounded-lg">
                      <p className="font-medium">{service.title}</p>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="absolute top-1/2 -translate-y-1/2 bg-white shadow-lg border-y border-r border-gray-200 w-6 h-16 rounded-r-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
          animate={{ left: isOpen ? 64 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isOpen ? (
            <ChevronLeft className="w-4 h-4 text-gray-600" />
          ) : (
            <ChevronRight className="w-4 h-4 text-gray-600" />
          )}
        </motion.button>
      </div>
    </TooltipProvider>
  );
}