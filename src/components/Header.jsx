"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Menu,
  User,
  Home,
  Users,
  Heart,
  Phone,
  CreditCard,
  Info,
  BookOpen,
  UserPlus,
  Settings,
  LogOut,
  ExternalLink,
  Star,
  Activity,
  ChevronDown,
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { EditPhoneModal } from "./ChangeNumberModal";
import { ChangePasswordModal } from "./ChangePasswordModal"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPhoneModalOpen, setIsPhoneModalOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

  const menuItems = [
    {
      label: "صفحه اصلی",
      icon: Home,
      color: "text-blue-600",
      bg: "hover:bg-blue-50",
      link: "/",
    },
    {
      label: "هوش هلال ",
      icon: User,
      color: "text-purple-600",
      bg: "hover:bg-purple-50",
      link: "/hoosh-helal",
    },
    {
      label: "پروفایل",
      icon: User,
      color: "text-purple-600",
      bg: "hover:bg-purple-50",
      link: "/profile",
    },
    {
      label: "ثبت نام گروهی",
      icon: Users,
      color: "text-green-600",
      bg: "hover:bg-green-50",
      link: "/group-registeration"
    },
    {
      label: "شرکت در پویش",
      icon: Heart,
      color: "text-pink-600",
      bg: "hover:bg-pink-50",
    },
    {
      label: "ویرایش شماره همراه",
      icon: Phone,
      color: "text-orange-600",
      bg: "hover:bg-orange-50",
      action: () => setIsPhoneModalOpen(true),
    },
    {
      label: "پرداخت حق عضویت",
      icon: CreditCard,
      color: "text-emerald-600",
      bg: "hover:bg-emerald-50",
    },
    {
      label: "معرفی جمعیت",
      icon: Info,
      color: "text-cyan-600",
      bg: "hover:bg-cyan-50",
      link:"/intro"
    },
    {
      label: "قوانین و مقررات",
      icon: BookOpen,
      color: "text-indigo-600",
      bg: "hover:bg-indigo-50",
      link:"/rules"
    },
    {
      label: "معرفی به دوستان",
      icon: UserPlus,
      color: "text-teal-600",
      bg: "hover:bg-teal-50",
      link:"/introduction"
    },
    {
      label: "راهنمای سامانه",
      icon: Settings,
      color: "text-gray-600",
      bg: "hover:bg-gray-50",
      link:"/https://iracode.com/registration-guide-helaleman/"
    },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-white border-b border-red-100 shadow-sm sticky top-0 z-999"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-4 !z-999">
        <div className="flex justify-between items-center">
          {/* Menu - Right Side */}
          <div className="relative">
            <DropdownMenu open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <DropdownMenuTrigger asChild>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="outline"
                    size="lg"
                    className="h-10 lg:h-12 px-3 lg:px-6 rounded-xl bg-gradient-to-r from-red-50 to-red-100 border-red-200 hover:from-red-100 hover:to-red-150 hover:border-red-300 transition-all duration-300 shadow-sm hover:shadow-md"
                  >
                    <Menu className="w-4 lg:w-5 h-4 lg:h-5 text-red-600 ml-1 lg:ml-2" />
                    <span className="font-medium text-red-700 text-sm lg:text-base hidden sm:inline">
                      منو
                    </span>
                  </Button>
                </motion.div>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-72 p-3 bg-white border-red-100 shadow-xl rounded-xl"
                dir="rtl"
              >
                <div className="mb-3">
                  <h4 className="font-bold text-red-700 text-center py-2">
                    منوی اصلی
                  </h4>
                  <div className="h-0.5 bg-gradient-to-r from-red-200 via-red-400 to-red-200 rounded-full" />
                </div>

                <div className="space-y-1 max-h-96 overflow-y-auto overflow-x-hidden">
                  {menuItems.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <DropdownMenuItem
                        className={`p-4 rounded-lg ${item.bg} transition-all duration-200 cursor-pointer group border border-transparent hover:border-red-100`}
                        onClick={item.action}
                      >
                        <div className="flex items-center space-x-reverse space-x-3 w-full">
                          <div
                            className={`w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center group-hover:shadow-md transition-shadow`}
                          >
                            <item.icon className={`w-4 h-4 ${item.color}`} />
                          </div>
                          {item.link ? (
                            <Link href={item.link}>
                              {item.label}
                            </Link>
                          ) : (
                            <span>{item.label}</span>
                          )}
                        </div>
                      </DropdownMenuItem>
                    </motion.div>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Logo - Center */}
          <Link href='/'>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex-1 text-center px-4"
          >
            <div className="flex items-center justify-center space-x-reverse space-x-2 lg:space-x-4">
              <div className="w-12 lg:w-16 h-12 lg:h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-xl lg:rounded-2xl flex items-center justify-center shadow-lg">
                <Heart className="w-6 lg:w-9 h-6 lg:h-9 text-white fill-white" /> 
              </div>
              <div className="text-right hidden sm:block">
                <h1 className="text-lg lg:text-2xl font-bold text-red-700">
                  هلال من
                </h1>
                <p className="text-xs lg:text-sm text-gray-600">
                  درگاه یکپارچه عضویت  و خدمات جمعیت هلال احمر
                </p>
              </div>
            </div>
          </motion.div></Link>

          {/* Dashboard Select - Left Side */}
             <div className="relative">
      <DropdownMenu dir="rtl">
        <DropdownMenuTrigger asChild>
          <button className="group lg:w-45 flex justify-between items-center space-x-2 space-x-reverse px-3 py-1 h-12 rounded-xl border border-gray-200 bg-white hover:bg-gray-100 transition-colors duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-200">
            {/* آیکون فلش */}
            <ChevronDown className="w-4 h-4 text-gray-500 transition-transform duration-200 group-data-[state=open]:rotate-180" />
            <div className="flex items-center">
              {/* نام کاربر */}
              <span className="font-medium text-gray-800 text-sm">
                احمد رضایی
              </span>

              {/* دایره آیکون */}
              <div className="w-8 ms-2 h-8 bg-red-500 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
            </div>
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          className="w-64 p-3 bg-white border-gray-100 shadow-xl rounded-xl"
          align="end" // آیتم‌ها از سمت راست تراز شوند
        >
          <div className="p-4 bg-gradient-to-br from-red-50 to-red-100 rounded-lg mb-3">
            <div className="flex items-center space-x-reverse space-x-3 mb-3">
              <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div className="text-right">
                <h3 className="font-bold text-gray-800">احمد رضایی</h3>
                <p className="text-sm text-gray-600">عضو فعال</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              
              <div className="flex flex-col items-center justify-center p-2 bg-white rounded-lg shadow-sm">
                <span className="text-xs text-gray-500">وضعیت</span>
                <div className="flex items-center space-x-1  gap-1 space-x-reverse mt-1">
                  <span className="font-bold text-lg text-green-500">فعال</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-green-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    />
                  </svg>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center p-2 bg-white rounded-lg shadow-sm">
                <span className="text-xs text-gray-500">امتیاز</span>
                <div className="flex !items-center space-x-1 gap-1  space-x-reverse mt-1">
                  <span className="font-bold text-lg text-yellow-500">1,250</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 mb-1 text-yellow-500"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.176 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.381-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <Link href="/profile">
              <DropdownMenuItem className="p-3 rounded-lg hover:bg-blue-50 cursor-pointer flex items-center space-x-reverse space-x-3">
                <User className="w-4 h-4 text-blue-600" />
                <span className="font-medium">مشاهده پروفایل</span>
              </DropdownMenuItem>
            </Link>

            <DropdownMenuItem 
              onClick={() => setIsPasswordModalOpen(true)}
              className="p-3 rounded-lg hover:bg-purple-50 cursor-pointer flex items-center space-x-reverse space-x-3"
            >
              <Settings className="w-4 h-4 text-purple-600" />
              <span className="font-medium">تغییر رمزعبور</span>
            </DropdownMenuItem>

            <DropdownMenuSeparator className="my-2" />

            <DropdownMenuItem className="p-3 rounded-lg hover:bg-orange-50 cursor-pointer flex items-center space-x-reverse space-x-3">
              <ExternalLink className="w-4 h-4 text-orange-600" />
              <span className="font-medium">خروج از درگاه</span>
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={() => alert("خروج انجام شد!")}
              className="p-3 rounded-lg hover:bg-red-50 cursor-pointer flex items-center space-x-reverse space-x-3"
            >
              <LogOut className="w-4 h-4 text-red-600" />
              <span className="font-medium">خروج از سامانه</span>
            </DropdownMenuItem>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
        </div>
      </div>
      
      <EditPhoneModal 
        isOpen={isPhoneModalOpen} 
        onClose={() => setIsPhoneModalOpen(false)} 
      />
      
      <ChangePasswordModal 
        isOpen={isPasswordModalOpen} 
        onClose={() => setIsPasswordModalOpen(false)} 
      />
    </motion.header>
  );
}
