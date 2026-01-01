
import React from 'react';
import { motion } from 'framer-motion';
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
  Shield
} from 'lucide-react';
import Link from 'next/link';
import EmergencyNumbersModal from './EmergencyNumbersModal';

export default function ServiceBoxes({onEmergencyClick}) {
  const services = [
    { 
      title: 'آموزش', 
      icon: BookOpen, 
      description: 'دوره‌های آموزشی تخصصی و کاربردی',
      gradient: 'from-blue-500 to-indigo-600',
      lightGradient: 'from-blue-50 to-indigo-50',
      iconColor: 'text-blue-600',
      textColor: 'group-hover:text-blue-700',
      link: "/education"
    },
    { 
      title: 'دوره‌ها', 
      icon: GraduationCap, 
      description: 'دوره‌های کمک‌های اولیه و امداد',
      gradient: 'from-green-500 to-emerald-600',
      lightGradient: 'from-green-50 to-emerald-50',
      iconColor: 'text-green-600',
      textColor: 'group-hover:text-green-700',
      link:"/courses"
    },
    { 
      title: 'مشارکت', 
      icon: Handshake, 
      description: 'همکاری در فعالیت‌های انسان‌دوستانه',
      gradient: 'from-purple-500 to-violet-600',
      lightGradient: 'from-purple-50 to-violet-50',
      iconColor: 'text-purple-600',
      textColor: 'group-hover:text-purple-700',
      link:"/activity-report-youth"
    },
    { 
      title: 'مراکز جمعیت', 
      icon: MapPin, 
      description: 'مراکز خدماتی در سراسر کشور',
      gradient: 'from-orange-500 to-red-500',
      lightGradient: 'from-orange-50 to-red-50',
      iconColor: 'text-orange-600',
      textColor: 'group-hover:text-orange-700',
      link:"/marakez"
    },
    { 
      title: 'عملیات', 
      icon: Activity, 
      description: 'عملیات امداد و نجات اضطراری',
      gradient: 'from-red-500 to-pink-600',
      lightGradient: 'from-red-50 to-pink-50',
      iconColor: 'text-red-600',
      textColor: 'group-hover:text-red-700'
    },
    { 
      title: 'پویش', 
      icon: Heart, 
      description: 'پویش‌های مردمی و خیریه',
      gradient: 'from-pink-500 to-rose-600',
      lightGradient: 'from-pink-50 to-rose-50',
      iconColor: 'text-pink-600',
      textColor: 'group-hover:text-pink-700',
      link:"/pooyesh"
    },
    { 
      title: '112', 
      icon: Phone, 
      description: 'خط فوریت‌های کشوری',
      gradient: 'from-yellow-500 to-amber-600',
      lightGradient: 'from-yellow-50 to-amber-50',
      iconColor: 'text-yellow-600',
      textColor: 'group-hover:text-yellow-700'
    },
    { 
      title: 'اخبار جمعیت', 
      icon: Newspaper, 
      description: 'آخرین اخبار و رویدادها',
      gradient: 'from-indigo-500 to-blue-600',
      lightGradient: 'from-indigo-50 to-blue-50',
      iconColor: 'text-indigo-600',
      textColor: 'group-hover:text-indigo-700',
      link:"/news"
    },
    { 
      title: 'معرفی جمعیت', 
      icon: Info, 
      description: 'آشنایی کامل با هلال احمر',
      gradient: 'from-teal-500 to-cyan-600',
      lightGradient: 'from-teal-50 to-cyan-50',
      iconColor: 'text-teal-600',
      textColor: 'group-hover:text-teal-700',
      link:"/intro"
    },
    { 
      title: 'سازماندهی', 
      icon: Users, 
      description: 'ساختار و سلسله مراتب سازمان',
      gradient: 'from-cyan-500 to-teal-600',
      lightGradient: 'from-cyan-50 to-teal-50',
      iconColor: 'text-cyan-600',
      textColor: 'group-hover:text-cyan-700'
    },
    { 
      title: 'تماس با ما', 
      icon: PhoneCall, 
      description: 'راه‌های ارتباط و پشتیبانی',
      gradient: 'from-emerald-500 to-green-600',
      lightGradient: 'from-emerald-50 to-green-50',
      iconColor: 'text-emerald-600',
      textColor: 'group-hover:text-emerald-700',
      link:"/contact"
    },
    { 
      title: 'سلامت یار', 
      icon: Shield, 
      description: 'خدمات سلامت و پزشکی',
      gradient: 'from-violet-500 to-purple-600',
      lightGradient: 'from-violet-50 to-purple-50',
      iconColor: 'text-violet-600',
      textColor: 'group-hover:text-violet-700'
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6 p-4 lg:p-6"
    >
      {services.map((service, index) => (
        <motion.div
          key={service.title}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          whileHover={{ 
            y: -12,
            transition: { duration: 0.3 }
          }}
          className="group relative cursor-pointer"
        >
          <Link onClick={service.title == '112' ? onEmergencyClick :null} href={service.link?service.link : "/"}>
           <div className="relative bg-white rounded-2xl lg:rounded-3xl p-4 lg:p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-transparent overflow-hidden h-full">
            
            {/* Background Elements */}
            <div className={`absolute inset-0 bg-gradient-to-br ${service.lightGradient} opacity-0 group-hover:opacity-100 transition-all duration-500`} />
            <div className={`absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br ${service.gradient} rounded-full opacity-10 group-hover:opacity-20 transition-all duration-500`} />
            <div className={`absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-tr ${service.gradient} rounded-full opacity-5 group-hover:opacity-15 transition-all duration-500`} />
            
            {/* Icon */}
            <div className="relative z-10 mb-4 lg:mb-6">
              <div className="w-16 lg:w-20 h-16 lg:h-20 bg-white rounded-xl lg:rounded-2xl flex items-center justify-center mx-auto shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:scale-110 border border-gray-100">
                <service.icon className={`w-8 lg:w-10 h-8 lg:h-10 ${service.iconColor} transition-all duration-300 group-hover:scale-110`} />
              </div>
            </div>
            
            {/* Content */}
            <div className="text-center relative z-10">
              {/* <h3 >
                {service.title}
              </h3> */}
              <span className={`font-bold text-gray-800 text-base lg:text-lg mb-2 lg:mb-3 ${service.textColor} transition-all duration-300`}>{service.title}</span>
              <p className="text-xs lg:text-sm text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300 line-clamp-2">
                {service.description}
              </p>
            </div>

            {/* Bottom accent */}
            <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center`} />
          </div>
          </Link>
         
        </motion.div>
      ))}
    </motion.div>
  );
}
