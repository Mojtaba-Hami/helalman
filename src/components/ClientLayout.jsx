"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import QuickAccess from "./QuickAccess";

export default function ClientLayout({ children }) {
  const [isQuickAccessOpen, setIsQuickAccessOpen] = useState(true);

  return (
    <div className={`transition-all duration-300 ${isQuickAccessOpen ? 'md:ml-16' : 'md:ml-0'}`}>
      <motion.main 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative"
      >
        {children} 
      </motion.main>
      
      <QuickAccess isOpen={isQuickAccessOpen} setIsOpen={setIsQuickAccessOpen} />
    </div>
  );
}
