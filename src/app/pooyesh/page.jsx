'use client';

import React, { useState, useEffect, useRef } from 'react';

// --- Mock Data ---
// In a real application, this data would come from an API
const campaignsData = [
  {
    id: 1,
    category: 'خانواده های نیازمند',
    title: 'حمایت از خانواده‌های کم‌برخوردار',
    imageUrl: 'https://images.unsplash.com/photo-1593113598332-cd288d649414?q=80&w=2070&auto=format&fit=crop',
    startDate: '۱۴۰۳/۰۷/۰۱',
    endDate: '۱۴۰۳/۰۸/۳۰',
    accountHolder: 'جمعیت هلال احمر جمهوری اسلامی ایران',
    accountNumber: '۱۲۳۴-۵۶۷۸-۹۰۱۲-۳۴۵۶',
    cardNumber: '۶۰۳۷-۹۹۷۵-۹۹۹۹-۹۹۹۹',
    iban: 'IR۹۰۰۰۰۰۰۰۰۰۱۲۳۴۵۶۷۸۹۰۱۲',
    ussd: '*۷۸۰*۱۱۲#',
    qrCodeUrl: 'https://placehold.co/150x150/e8e8e8/333?text=QR+Code'
  },
  {
    id: 2,
    category: 'ایتام',
    title: 'پویش لبخند برای ایتام',
    imageUrl: 'https://images.unsplash.com/photo-1505242721323-9a3a2075a439?q=80&w=2070&auto=format&fit=crop',
    startDate: '۱۴۰۳/۰۶/۱۵',
    endDate: '۱۴۰۳/۰۹/۱۵',
    accountHolder: 'جمعیت هلال احمر جمهوری اسلامی ایران',
    accountNumber: '۲۳۴۵-۶۷۸۹-۰۱۲۳-۴۵۶۷',
    cardNumber: '۶۰۳۷-۹۹۷۵-۸۸۸۸-۸۸۸۸',
    iban: 'IR۸۰۰۰۰۰۰۰۰۰۲۳۴۵۶۷۸۹۰۱۲۳',
    ussd: '*۷۸۰*۱۱۳#',
    qrCodeUrl: 'https://placehold.co/150x150/e8e8e8/333?text=QR+Code'
  },
   {
    id: 3,
    category: 'دانش آموزان محروم',
    title: 'مهر در دستان تو',
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2132&auto=format&fit=crop',
    startDate: '۱۴۰۳/۰۵/۰۱',
    endDate: '۱۴۰۳/۰۶/۳۱',
    accountHolder: 'جمعیت هلال احمر جمهوری اسلامی ایران',
    accountNumber: '۳۴۵۶-۷۸۹۰-۱۲۳۴-۵۶۷۸',
    cardNumber: '۶۰۳۷-۹۹۷۵-۷۷۷۷-۷۷۷۷',
    iban: 'IR۷۰۰۰۰۰۰۰۰۰۳۴۵۶۷۸۹۰۱۲۳۴',
    ussd: '*۷۸۰*۱۱۴#',
    qrCodeUrl: 'https://placehold.co/150x150/e8e8e8/333?text=QR+Code'
  },
  {
    id: 4,
    category: 'بیمار نیازمند',
    title: 'شفای مهر',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop',
    startDate: '۱۴۰۳/۰۷/۱۰',
    endDate: '۱۴۰۳/۱۰/۱۰',
    accountHolder: 'جمعیت هلال احمر جمهوری اسلامی ایران',
    accountNumber: '۴۵۶۷-۸۹۰۱-۲۳۴۵-۶۷۸۹',
    cardNumber: '۶۰۳۷-۹۹۷۵-۶۶۶۶-۶۶۶۶',
    iban: 'IR۶۰۰۰۰۰۰۰۰۰۴۵۶۷۸۹۰۱۲۳۴۵',
    ussd: '*۷۸۰*۱۱۵#',
    qrCodeUrl: 'https://placehold.co/150x150/e8e8e8/333?text=QR+Code'
  },
  {
    id: 5,
    category: 'معلولین',
    title: 'توانمندسازی عزیزان معلول',
    imageUrl: 'https://images.unsplash.com/photo-1508625339369-01f68a8a4369?q=80&w=1964&auto=format&fit=crop',
    startDate: '۱۴۰۳/۰۷/۰۱',
    endDate: '۱۴۰۳/۱۲/۲۹',
    accountHolder: 'جمعیت هلال احمر جمهوری اسلامی ایران',
    accountNumber: '۵۶۷۸-۹۰۱۲-۳۴۵۶-۷۸۹۰',
    cardNumber: '۶۰۳۷-۹۹۷۵-۵۵۵۵-۵۵۵۵',
    iban: 'IR۵۰۰۰۰۰۰۰۰۰۵۶۷۸۹۰۱۲۳۴۵۶',
    ussd: '*۷۸۰*۱۱۶#',
    qrCodeUrl: 'https://placehold.co/150x150/e8e8e8/333?text=QR+Code'
  },
  {
    id: 6,
    category: 'زیارت و فرهنگی',
    title: 'سفر معنوی برای سالمندان',
    imageUrl: 'https://images.unsplash.com/photo-1604514256738-d4a464a8549b?q=80&w=2070&auto=format&fit=crop',
    startDate: '۱۴۰۳/۰۸/۰۱',
    endDate: '۱۴۰۳/۰۹/۰۱',
    accountHolder: 'جمعیت هلال احمر جمهوری اسلامی ایران',
    accountNumber: '۶۷۸۹-۰۱۲۳-۴۵۶۷-۸۹۰۱',
    cardNumber: '۶۰۳۷-۹۹۷۵-۴۴۴۴-۴۴۴۴',
    iban: 'IR۴۰۰۰۰۰۰۰۰۰۶۷۸۹۰۱۲۳۴۵۶۷',
    ussd: '*۷۸۰*۱۱۷#',
    qrCodeUrl: 'https://placehold.co/150x150/e8e8e8/333?text=QR+Code'
  },
  {
    id: 7,
    category: 'اشتغال و آبادانی',
    title: 'حمایت از کارآفرینان روستایی',
    imageUrl: 'https://images.unsplash.com/photo-1620912189879-c73229a43a75?q=80&w=2070&auto=format&fit=crop',
    startDate: '۱۴۰۳/۰۶/۰۱',
    endDate: '۱۴۰۳/۱۱/۳۰',
    accountHolder: 'جمعیت هلال احمر جمهوری اسلامی ایران',
    accountNumber: '۷۸۹۰-۱۲۳۴-۵۶۷۸-۹۰۱۲',
    cardNumber: '۶۰۳۷-۹۹۷۵-۳۳۳۳-۳۳۳۳',
    iban: 'IR۳۰۰۰۰۰۰۰۰۰۷۸۹۰۱۲۳۴۵۶۷۸',
    ussd: '*۷۸۰*۱۱۸#',
    qrCodeUrl: 'https://placehold.co/150x150/e8e8e8/333?text=QR+Code'
  },
];

const sliderImages = [
    { src: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?q=80&w=2070&auto=format&fit=crop', alt: 'کمک به نیازمندان' },
    { src: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop', alt: 'حمایت از کودکان' },
    { src: 'https://images.unsplash.com/photo-1616078028302-536af2d9f481?q=80&w=1932&auto=format&fit=crop', alt: 'امدادرسانی در حوادث' },
];

const filterCategories = [
    { name: 'خانواده های نیازمند', icon: 'family' },
    { name: 'ایتام', icon: 'child' },
    { name: 'معلولین', icon: 'accessible' },
    { name: 'بیمار نیازمند', icon: 'heartPulse' },
    { name: 'زیارت و فرهنگی', icon: 'mosque' },
    { name: 'دانش آموزان محروم', icon: 'school' },
    { name: 'اشتغال و آبادانی', icon: 'briefcase' }
];


// --- Helper Components ---

// SVG Icon Component
const Icon = ({ path, className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d={path} />
    </svg>
);

const icons = {
    calendar: "M19.5 3.75h-15A2.25 2.25 0 002.25 6v12A2.25 2.25 0 004.5 20.25h15a2.25 2.25 0 002.25-2.25V6A2.25 2.25 0 0019.5 3.75zm-1.5 3a.75.75 0 01.75.75v.75a.75.75 0 01-1.5 0v-.75a.75.75 0 01.75-.75zm-3.75 0a.75.75 0 01.75.75v.75a.75.75 0 01-1.5 0v-.75a.75.75 0 01.75-.75zm-3.75 0a.75.75 0 01.75.75v.75a.75.75 0 01-1.5 0v-.75A.75.75 0 0110.5 6.75zm-3.75 0a.75.75 0 01.75.75v.75a.75.75 0 01-1.5 0v-.75a.75.75 0 01.75-.75zM4.5 12h15v6a.75.75 0 01-.75.75h-13.5a.75.75 0 01-.75-.75v-6z",
    card: "M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h6m3-3.75l-1.5-1.5 1.5-1.5m-1.5 4.5l1.5-1.5-1.5-1.5M16.5 12a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM3 5.25a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 5.25v13.5A2.25 2.25 0 0118.75 21H5.25A2.25 2.25 0 013 18.75V5.25z",
    bank: "M10.5 3.75a2.25 2.25 0 00-2.25 2.25v12a2.25 2.25 0 002.25 2.25h3a2.25 2.25 0 002.25-2.25V6a2.25 2.25 0 00-2.25-2.25h-3zM10.5 15a.75.75 0 000 1.5h3a.75.75 0 000-1.5h-3zM3 5.25a2.25 2.25 0 00-2.25 2.25v10.5a2.25 2.25 0 002.25 2.25h.75v-15H3zM19.5 5.25h-.75v15h.75a2.25 2.25 0 002.25-2.25V7.5a2.25 2.25 0 00-2.25-2.25z",
    user: "M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z",
    info: "M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z",
    family: "M15 9.75a3 3 0 01-3 3h-1.5a3 3 0 01-3-3h-1.5a5.25 5.25 0 005.25 5.25 5.25 5.25 0 005.25-5.25H15zM12 6a3.75 3.75 0 100 7.5 3.75 3.75 0 000-7.5zM3.75 13.5a3 3 0 013-3h1.5a3 3 0 013 3H6a3 3 0 00-2.25 5.25A5.23 5.23 0 013.75 15V13.5zM18.75 13.5a3 3 0 00-3-3h-1.5a3 3 0 00-3 3H18a3 3 0 012.25 5.25c.34.02.674.04.994.06A5.23 5.23 0 0020.25 15V13.5z",
    child: "M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.125 8.328a7.5 7.5 0 0015.75 0 17.91 17.91 0 01-7.875 1.693 17.91 17.91 0 01-7.875-1.693zM5.625 13.5a4.5 4.5 0 019.75 0 16.42 16.42 0 01-4.875 1.125 16.42 16.42 0 01-4.875-1.125z",
    accessible: "M10.5 1.5a.75.75 0 01.75.75V3h1.5a2.25 2.25 0 012.25 2.25v2.25a.75.75 0 01-1.5 0V5.25a.75.75 0 00-.75-.75H12V15a4.5 4.5 0 004.5 4.5h.75a.75.75 0 010 1.5H9.75a.75.75 0 010-1.5H10.5a3 3 0 013-3V3.75a.75.75 0 01-.75-.75V2.25a.75.75 0 01.75-.75zm1.5 3a1.5 1.5 0 100-3 1.5 1.5 0 000 3z",
    heartPulse: "M11.645 20.91l-4.25-4.52a6 6 0 018.109-8.618l.732.654.732-.654a6 6 0 018.109 8.618l-4.25 4.52a1.5 1.5 0 01-2.122 0zM12 6.5a1.5 1.5 0 00-1.4.832L9 9.5l-1.6-2.133a1.5 1.5 0 00-2.8 1.6l2.4 3.2a1.5 1.5 0 002.4 0l1.6-2.133a1.5 1.5 0 00-1.2-2.334z",
    mosque: "M12 1.5a2.25 2.25 0 00-2.25 2.25V6h4.5V3.75A2.25 2.25 0 0012 1.5zM6 6v14.25c0 .69.56 1.25 1.25 1.25H9v-7.5h6v7.5h1.75c.69 0 1.25-.56 1.25-1.25V6H6z",
    school: "M12 21l-8.25-6.188V9.313L12 3.125l8.25 6.188v5.5L12 21zM9 13.5v-3l6 4.5v3l-6-4.5z",
    briefcase: "M10.5 4.5a3.75 3.75 0 00-3.75 3.75v1.5H3.75A2.25 2.25 0 001.5 12v6a2.25 2.25 0 002.25 2.25h16.5A2.25 2.25 0 0022.5 18v-6a2.25 2.25 0 00-2.25-2.25h-2.25v-1.5A3.75 3.75 0 0013.5 4.5h-3zm-1.5 3.75a2.25 2.25 0 012.25-2.25h.75a2.25 2.25 0 012.25 2.25v1.5H9v-1.5z"
};

// --- New Helper Function ---
const convertPersianToEnglish = (s) => {
    if (!s) return '';
    const persian = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    const english = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
    let result = String(s);
    for (let i = 0; i < 10; i++) {
        result = result.replace(new RegExp(persian[i], 'g'), english[i]);
    }
    return result;
};


// Main Page Component
export default function PouyeshPage() {
    const [activeCategory, setActiveCategory] = useState(filterCategories[0].name);
    const [selectedCampaign, setSelectedCampaign] = useState(campaignsData[0]);
    const [donationAmount, setDonationAmount] = useState('');
    const [isPaid, setIsPaid] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);

    const sliderRef = useRef(null);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide(prev => (prev + 1) % sliderImages.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (sliderRef.current) {
            sliderRef.current.style.transform = `translateX(-${currentSlide * 100}%)`;
        }
    }, [currentSlide]);

    const handleFilterClick = (category) => {
        setActiveCategory(category);
        const campaign = campaignsData.find(c => c.category === category);
        setSelectedCampaign(campaign);
        setDonationAmount('');
    };
    
    const handlePayment = (e) => {
        e.preventDefault();
        const englishAmount = convertPersianToEnglish(donationAmount);
        const numericValue = englishAmount.replace(/,/g, '');

        if (numericValue && parseInt(numericValue, 10) > 0) {
            setIsPaid(true);
        } else {
            // In a real app, use a toast notification instead of alert
            alert('لطفاً مبلغ معتبری را وارد کنید.');
        }
    };

    const handleAmountChange = (e) => {
        const englishValue = convertPersianToEnglish(e.target.value);
        const value = englishValue.replace(/,/g, '');
        
        if (!isNaN(value) && value.trim() !== '') {
            setDonationAmount(parseInt(value, 10).toLocaleString('fa-IR'));
        } else {
            setDonationAmount('');
        }
    };
    
    // --- Render ---
    return (
        <div dir="rtl" className="bg-gray-50 min-h-screen font-sans text-gray-800">
            <style jsx global>{`
                @import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;700&display=swap');
                body {
                    font-family: 'Vazirmatn', sans-serif;
                }
                .payment-receipt {
                    background: white;
                    padding: 2rem;
                    border-radius: 1rem;
                }
                @media print {
                    body * {
                        visibility: hidden;
                    }
                    .printable-area, .printable-area * {
                        visibility: visible;
                    }
                    .printable-area {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                        height: 100%;
                    }
                    .no-print {
                        display: none;
                    }
                }
            `}</style>
            
            <header className="bg-white shadow-sm sticky top-0 z-40">
                <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <img src="https://www.rcs.ir/includes/portal/images/logo-fa.png" alt="لوگو هلال احمر" className="h-12"/>
                        <h1 className="text-xl md:text-2xl font-bold text-gray-700">پویش‌های مهربانی</h1>
                    </div>
                </div>
            </header>

            <main className="container mx-auto p-4 md:p-8">
                {/* Slider */}
                <section className="mb-12 rounded-2xl shadow-lg overflow-hidden relative h-56 md:h-80">
                   <div className="flex transition-transform duration-700 ease-in-out h-full" ref={sliderRef}>
                        {sliderImages.map((img, index) => (
                            <div key={index} className="w-full flex-shrink-0 h-full">
                                <img src={img.src} alt={img.alt} className="w-full h-full object-cover"/>
                                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4">
                                    <h2 className="text-white text-2xl md:text-4xl font-bold text-center">{img.alt}</h2>
                                </div>
                            </div>
                        ))}
                    </div>
                     <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                        {sliderImages.map((_, index) => (
                            <button key={index} onClick={() => setCurrentSlide(index)} className={`w-3 h-3 rounded-full transition-all ${currentSlide === index ? 'bg-white scale-125' : 'bg-white/50'}`}></button>
                        ))}
                    </div>
                </section>

                {/* Filters */}
                <section className="mb-10 bg-white p-4 rounded-xl shadow-md">
                    <h3 className="text-xl font-bold mb-5 text-center text-gray-700">انتخاب کنید در کدام پویش سهیم می‌شوید:</h3>
                    <nav className="flex gap-3 md:gap-4 justify-center flex-wrap" aria-label="Tabs">
                        {filterCategories.map(category => (
                            <button
                                key={category.name}
                                onClick={() => handleFilterClick(category.name)}
                                className={`
                                    whitespace-nowrap py-2 px-5 rounded-md text-sm md:text-base font-bold transition-all duration-300
                                    ${activeCategory === category.name 
                                        ? 'bg-red-600 text-white shadow-md' 
                                        : 'bg-gray-100 text-gray-600 hover:bg-red-100 hover:text-red-700'}
                                `}
                            >
                                <span>{category.name}</span>
                            </button>
                        ))}
                    </nav>
                </section>
                
                {/* Campaign Details */}
                {selectedCampaign && (
                    <section className="bg-white p-4 md:p-8 rounded-2xl shadow-xl transition-all duration-500 animate-fade-in">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Image and Info */}
                            <div className="lg:col-span-1 flex flex-col items-center">
                                <img src={selectedCampaign.imageUrl} alt={selectedCampaign.title} className="w-full h-48 object-cover rounded-xl mb-4 shadow-md"/>
                                <h2 className="text-2xl font-bold text-red-700 mb-2 text-center">{selectedCampaign.title}</h2>
                                <div className="flex items-center gap-2 text-gray-500 mb-6">
                                    <Icon path={icons.calendar} className="w-5 h-5"/>
                                    <span>{selectedCampaign.startDate} تا {selectedCampaign.endDate}</span>
                                </div>
                                <div className="text-center">
                                     <p className="font-semibold mb-2">پرداخت از طریق QR Code</p>
                                     <img src={selectedCampaign.qrCodeUrl} alt="QR Code" className="w-36 h-36 mx-auto rounded-lg border-4 border-white shadow-lg"/>
                                </div>
                            </div>

                            {/* Payment Form */}
                            <form onSubmit={handlePayment} className="lg:col-span-2 space-y-4">
                                <h3 className="text-lg font-bold border-b pb-2 mb-4">اطلاعات پرداخت</h3>
                                <InfoRow icon={icons.user} label="نام دارنده حساب" value={selectedCampaign.accountHolder} />
                                <InfoRow icon={icons.bank} label="شماره حساب" value={selectedCampaign.accountNumber} copyable />
                                <InfoRow icon={icons.card} label="شماره کارت" value={selectedCampaign.cardNumber} copyable />
                                <InfoRow icon={icons.bank} label="شماره شبا (IBAN)" value={selectedCampaign.iban} copyable />
                                <InfoRow icon={icons.info} label="کد دستوری (USSD)" value={selectedCampaign.ussd} copyable />
                                
                                <div className="pt-4">
                                    <label htmlFor="amount" className="block text-md font-semibold text-gray-700 mb-2">مبلغ کمک (تومان)</label>
                                    <div className="relative">
                                         <input
                                            type="text"
                                            id="amount"
                                            value={donationAmount}
                                            onChange={handleAmountChange}
                                            placeholder="مبلغ دلخواه خود را وارد کنید"
                                            className="w-full px-4 py-3 bg-gray-100 border-2 border-gray-200 rounded-lg text-lg text-center font-bold focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
                                        />
                                    </div>
                                    <div className="flex justify-center gap-2 mt-2 text-sm">
                                        {[20000, 50000, 100000, 200000].map(amount => (
                                            <button type="button" key={amount} onClick={() => setDonationAmount(amount.toLocaleString('fa-IR'))} className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full hover:bg-gray-300 transition">
                                                {amount.toLocaleString('fa-IR')}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <button type="submit" className="w-full bg-red-600 text-white font-bold py-4 rounded-xl hover:bg-red-700 transition-all duration-300 shadow-lg focus:outline-none focus:ring-4 focus:ring-red-300 text-xl mt-6">
                                    پرداخت آنلاین
                                </button>
                            </form>
                        </div>
                    </section>
                )}

            </main>

            {/* Payment Receipt Modal */}
            {isPaid && selectedCampaign && (
                <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
                    <div className="payment-receipt w-full max-w-2xl mx-auto printable-area relative">
                        <div className="text-center mb-6">
                            <img src="https://www.rcs.ir/includes/portal/images/logo-fa.png" alt="لوگو هلال احمر" className="h-16 mx-auto mb-2"/>
                            <h2 className="text-2xl font-bold">رسید پرداخت موفق</h2>
                            <p className="text-gray-500">از مشارکت شما در پویش "{selectedCampaign.title}" سپاسگزاریم.</p>
                        </div>
                        <div className="border-t border-b border-dashed py-4 space-y-3">
                            <ReceiptRow label="نام و نام خانوادگی" value="محمد امین رضایی (نمونه)" />
                            <ReceiptRow label="کد ملی" value="۰۰۱۲۳۴۵۶۷۸" />
                            <ReceiptRow label="تاریخ تولد" value="۱۳۷۰/۰۱/۰۱" />
                            <ReceiptRow label="مبلغ پرداختی" value={`${donationAmount} تومان`} isAmount />
                            <ReceiptRow label="کد رهگیری تراکنش" value={`IRH-${new Date().getTime()}`} />
                            <ReceiptRow label="پویش مورد حمایت" value={selectedCampaign.title} />
                        </div>
                        <div className="mt-6 text-center text-sm text-gray-500">
                             تاریخ پرداخت: {new Date().toLocaleDateString('fa-IR')}
                        </div>
                         <div className="flex justify-center gap-4 mt-8 no-print">
                            <button onClick={() => window.print()} className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
                                چاپ رسید
                            </button>
                            <button onClick={() => setIsPaid(false)} className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg font-semibold hover:bg-gray-300 transition">
                                بستن
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}


// --- Sub-components for better organization ---

function InfoRow({ icon, label, value, copyable = false }) {
    const [copied, setCopied] = useState(false);
    
    const handleCopy = () => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3">
                <Icon path={icon} className="w-6 h-6 text-red-500" />
                <span className="text-gray-600 font-medium">{label}:</span>
                <span className="font-bold text-gray-800 tracking-wider">{value}</span>
            </div>
            {copyable && (
                <button type="button" onClick={handleCopy} className="text-sm text-blue-600 font-semibold hover:text-blue-800 transition">
                    {copied ? 'کپی شد!' : 'کپی'}
                </button>
            )}
        </div>
    );
}

function ReceiptRow({ label, value, isAmount = false }) {
    return (
        <div className="flex justify-between items-center">
            <p className="text-gray-600">{label}:</p>
            <p className={`font-bold ${isAmount ? 'text-xl text-green-600' : 'text-gray-800'}`}>{value}</p>
        </div>
    );
}



    