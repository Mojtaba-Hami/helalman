"use client"
import React, { useState, useEffect, useMemo } from "react";
import Branch from "@/Entities/Branch";
import { MapPin, Phone, Clock, Search, Filter, Heart } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion, AnimatePresence } from 'framer-motion';

import ProvinceDetails from "../../components/redcrescent/ProvinceDetails";
import BranchCard from "../../components/redcrescent/BranchCard";   
import dynamic from "next/dynamic";



const PROVINCES = [
    "تهران", "اصفهان", "خراسان رضوی", "فارس", "خوزستان", "مازندران", 
    "کرمان", "آذربایجان شرقی", "هرمزگان", "سیستان و بلوچستان", 
    "گیلان", "مرکزی", "قزوین", "گلستان", "کردستان", "همدان",
    "یزد", "لرستان", "کرمانشاه", "آذربایجان غربی", "بوشهر",
    "زنجان", "سمنان", "ایلام", "کهگیلویه و بویراحمد", "چهارمحال و بختیاری",
    "اردبیل", "البرز", "خراسان شمالی", "خراسان جنوبی"
];

export default function RedCrescent() {

       const InteractiveMap = useMemo(() => dynamic(
        () => import('../../components/redcrescent/InteractiveMap'),
        { 
            // یک لودینگ زیبا تا نقشه بارگذاری شود
            loading: () => (
                <div className="flex items-center justify-center h-full bg-red-50/20">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
                </div>
            ),
            ssr: false // این خط مهمترین بخش است
        }
    ), []);

    const [branches, setBranches] = useState([]);
    const [selectedProvince, setSelectedProvince] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [filterProvince, setFilterProvince] = useState("all");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadBranches();
    }, []);

    const loadBranches = async () => {
        setIsLoading(true);
        try {
            const data = await Branch.list();
            setBranches(data);
        } catch (error) {
            console.error("خطا در بارگذاری شعب:", error);
        }
        setIsLoading(false);
    };

    const handleProvinceClick = (provinceName) => {
        setSelectedProvince(provinceName);
        setFilterProvince(provinceName);
        // Scroll to the top of the details section on mobile
        const detailsElement = document.getElementById('details-section');
        if (detailsElement) {
            detailsElement.scrollIntoView({ behavior: 'smooth' });
        }
    };
    
    const filteredBranches = branches.filter(branch => {
        const matchesSearch = branch.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            branch.city.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesProvince = filterProvince === "all" || branch.province === filterProvince;
        
        return matchesSearch && matchesProvince;
    });

    const getProvinceStats = (provinceName) => {
        const provinceBranches = branches.filter(b => b.province === provinceName);
        return {
            count: provinceBranches.length,
            cities: [...new Set(provinceBranches.map(b => b.city))].length
        };
    };

    return (
        <div className="min-h-screen bg-gray-50" dir="rtl">
            {/* Header Section */}
            <header className="sticky top-0 !z-999 bg-white backdrop-blur-lg border-b border-gray-200 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center justify-between flex-wrap gap-4">
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-700 rounded-xl flex items-center justify-center shadow-lg">
                                <Heart className="w-7 h-7 text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-extrabold text-gray-900">مراکز هلال احمر</h1>
                                <p className="text-gray-500 text-sm mt-1">نقشه و اطلاعات شعب خدماتی سراسر کشور</p>
                            </div>
                        </motion.div>
                        
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="flex items-center gap-3 text-sm font-semibold text-red-600 bg-red-50 px-4 py-2 rounded-full border border-red-200">
                            <Phone className="w-4 h-4" />
                            <span>اورژانس: ۱۱۵</span>
                        </motion.div>
                    </div>

                    {/* Search and Filter Bar */}
                    <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-5 flex flex-col md:flex-row gap-3">
                        <div className="flex-1 relative">
                            <Search className="absolute right-3.5 top-3 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <Input
                                placeholder="جستجو در نام مرکز یا شهر..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pr-11 h-11 rounded-lg border-gray-300 focus:border-red-400 focus:ring-red-400"
                            />
                        </div>
                        
                        <div className="flex gap-3">
                            <Select value={filterProvince} onValueChange={(val) => handleProvinceClick(val === "all" ? null : val)}>
                                <SelectTrigger className="w-full md:w-48 h-11 rounded-lg border-gray-300">
                                    <Filter className="w-4 h-4 ml-2 text-gray-500" />
                                    <SelectValue placeholder="انتخاب استان" />
                                </SelectTrigger>
                                <SelectContent className="z-[9999] bg-white shadow-2xl border-gray-300">
                                    <SelectItem value="all">همه استان‌ها</SelectItem>
                                    {PROVINCES.map(province => (
                                        <SelectItem key={province} value={province}>
                                            {province}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            {selectedProvince && (
                                <Button 
                                    variant="outline" 
                                    onClick={() => {
                                        setSelectedProvince(null);
                                        setFilterProvince("all");
                                    }}
                                    className="h-11 rounded-lg"
                                >
                                    نمایش همه
                                </Button>
                            )}
                        </div>
                    </motion.div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Map Section */}
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }} className="lg:col-span-2">
                        <Card className="overflow-hidden shadow-xl border-gray-200 rounded-2xl">
                            <CardHeader className="bg-gray-50 p-4 border-b">
                                <CardTitle className="flex items-center gap-2 text-lg font-bold text-gray-800">
                                    <MapPin className="w-5 h-5 text-red-600" />
                                    نقشه تعاملی ایران
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-0">
                                <div className="h-96 lg:h-[600px] bg-red-50/20">
                                    <InteractiveMap 
                                    
                                        branches={branches}
                                        selectedProvince={selectedProvince}
                                        onProvinceClick={handleProvinceClick}
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Province Info and Branches */}
                    <div id="details-section" className="space-y-6">
                        <AnimatePresence mode="wait">
                            {selectedProvince ? (
                                <motion.div key={selectedProvince} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                                    <ProvinceDetails 
                                        province={selectedProvince}
                                        stats={getProvinceStats(selectedProvince)}
                                        branches={filteredBranches}
                                        onClearSelection={() => {setSelectedProvince(null); setFilterProvince("all");}}
                                    />
                                </motion.div>
                            ) : (
                                <motion.div key="placeholder" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                    <Card className="border-2 border-dashed border-gray-200 bg-white rounded-2xl">
                                        <CardContent className="p-8 text-center">
                                            <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                                <MapPin className="w-8 h-8 text-red-500" />
                                            </div>
                                            <h3 className="text-lg font-bold text-gray-900 mb-2">
                                                استان مورد نظر را انتخاب کنید
                                            </h3>
                                            <p className="text-gray-500 text-sm">
                                                برای مشاهده جزئیات، روی نقشه یا از منوی فیلتر استان را انتخاب کنید.
                                            </p>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* All Branches List */}
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                            <Card className="rounded-2xl shadow-lg border-gray-200">
                                <CardHeader>
                                    <CardTitle className="flex items-center justify-between font-bold">
                                        <span>لیست مراکز</span>
                                        <Badge variant="secondary" className="bg-red-100 text-red-800 font-semibold">
                                            {filteredBranches.length} مرکز
                                        </Badge>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3 max-h-[450px] overflow-y-auto p-2 sm:p-4">
                                    {isLoading ? (
                                        <div className="text-center py-8">
                                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600 mx-auto"></div>
                                            <p className="text-gray-500 mt-2 font-semibold">در حال بارگذاری مراکز...</p>
                                        </div>
                                    ) : filteredBranches.length > 0 ? (
                                        <AnimatePresence>
                                            {filteredBranches.map((branch, i) => (
                                                <motion.div
                                                    key={branch.id}
                                                    layout
                                                    initial={{ opacity: 0, y: 20 }}
                                                    animate={{ opacity: 1, y: 0, transition: { delay: i * 0.05 } }}
                                                    exit={{ opacity: 0 }}
                                                >
                                                    <BranchCard branch={branch} />
                                                </motion.div>
                                            ))}
                                        </AnimatePresence>
                                    ) : (
                                        <div className="text-center py-8 text-gray-500 font-semibold">
                                            <p>مرکزی با این مشخصات یافت نشد.</p>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </main>
        </div>
    );
}
