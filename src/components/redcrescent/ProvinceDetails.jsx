import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Building2, X, Users, Phone } from "lucide-react";
import { motion, AnimatePresence } from 'framer-motion';
import BranchCard from "./BranchCard";

export default function ProvinceDetails({ province, stats, branches, onClearSelection }) {
  return (
    <Card className="border-gray-200 shadow-xl rounded-2xl bg-white">
      <CardHeader className="bg-gray-50 border-b border-gray-200 rounded-t-2xl p-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2.5 text-xl font-extrabold text-red-800">
            <MapPin className="w-6 h-6" />
            {province}
          </CardTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClearSelection}
            className="text-gray-500 hover:bg-red-100 hover:text-red-600 rounded-full"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        <div className="flex gap-3 mt-3">
          <Badge variant="secondary" className="bg-red-100 text-red-800 text-sm font-bold flex items-center gap-1.5">
            <Building2 className="w-4 h-4" />
            {stats.count} مرکز
          </Badge>
          <Badge variant="outline" className="border-red-300 bg-white text-red-700 text-sm font-bold flex items-center gap-1.5">
            <Users className="w-4 h-4" />
            {stats.cities} شهر
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="p-2 sm:p-4">
        {branches.length > 0 ? (
          <div className="space-y-3 max-h-80 overflow-y-auto">
            <AnimatePresence>
              {branches.map((branch, i) => (
                <motion.div
                  key={branch.id}
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0, transition: { delay: i * 0.07 } }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <BranchCard branch={branch} compact />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-3">
              <Building2 className="w-6 h-6 text-red-400" />
            </div>
            <p className="text-gray-500 text-sm font-semibold">
              مرکزی در این استان یافت نشد.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}