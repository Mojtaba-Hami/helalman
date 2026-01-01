'use client';

import React, { useState, useEffect, useCallback, Fragment } from 'react';

// --- مجموعه آیکون‌های اختصاصی برای خوانایی و زیبایی بیشتر ---

const PhoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-red-600 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
);
const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);
const CallIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500 group-hover:text-green-600 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
);
const GenericIcon = ({ children }) => <div className="w-8 h-8 flex items-center justify-center text-gray-600">{children}</div>;
const HelalAhmarIcon = () => <GenericIcon><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v8m-4-4h8" /></svg></GenericIcon>;
const RoadIcon = () => <GenericIcon><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13v-6m0-6V4m0 6h6m-6 0H6" /></svg></GenericIcon>;
const AmbulanceIcon = () => <GenericIcon><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M8 4H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-2m-4-1v8m0 0l3-3m-3 3L9 8m-5 9h16" /></svg></GenericIcon>;
const PoliceIcon = () => <GenericIcon><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg></GenericIcon>;
const FireIcon = () => <GenericIcon><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.657 7.343A8 8 0 0117.657 18.657z" /><path strokeLinecap="round" strokeLinejoin="round" d="M9.879 16.121A3 3 0 1014.12 11.88a3 3 0 00-4.242 4.242z" /></svg></GenericIcon>;
const InfoIcon = () => <GenericIcon><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></GenericIcon>;
const TollIcon = () => <GenericIcon><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg></GenericIcon>;
const CarIcon = () => <GenericIcon><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M17 14v6m-3-3h6M6 10h2a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2v-6a2 2 0 012-2zM6 6h12a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2z" /></svg></GenericIcon>;
const PlaneIcon = () => <GenericIcon><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg></GenericIcon>;
const WeatherIcon = () => <GenericIcon><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg></GenericIcon>;
const TravelIcon = () => <GenericIcon><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v11.494m-9-5.494h18" /></svg></GenericIcon>;
const TrainIcon = () => <GenericIcon><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l2 2h8a1 1 0 001-1z" /><path strokeLinecap="round" strokeLinejoin="round" d="M1-1l5.657 5.657a8 8 0 1011.314 0L23 1" /></svg></GenericIcon>;


// --- لیست شماره‌ها به همراه آیکون‌ها ---
const emergencyNumbers = [
    { name: 'ندای امداد جمعیت هلال احمر', number: '112', highlight: true, icon: <HelalAhmarIcon /> },
    { name: 'سازمان اورژانس کشور', number: '115', icon: <AmbulanceIcon /> },
    { name: 'آتش نشانی', number: '125', icon: <FireIcon /> },
    { name: 'پلیس', number: '110', icon: <PoliceIcon /> },
    { name: 'اطلاع رسانی راه‌های کشور', number: '141', icon: <RoadIcon /> },
    { name: 'امداد خودرو ایران خودرو', number: '096440', icon: <CarIcon /> },
    { name: 'امداد خودرو سایپا', number: '096550', icon: <CarIcon /> },
    { name: 'اطلاعات پرواز های کشور', number: '096330', icon: <PlaneIcon /> },
    { name: 'اطلاعات راه آهن', number: '1539', icon: <TrainIcon /> },
    { name: 'سازمان هواشناسی', number: '134', icon: <WeatherIcon /> },
    { name: 'پرداخت عوارض آزادراهی', number: '1531', icon: <TollIcon /> },
    { name: 'ستاد خدمات سفر', number: '09629', icon: <TravelIcon /> },
];

/**
 * کامپوننت مودال شماره‌های ضروری برای سایت جمعیت هلال احمر
 * نکته: برای نمایش صحیح فونت، اطمینان حاصل کنید که فونت 'Yekan Bakh' در فایل global.css یا layout.js پروژه Next.js شما تنظیم شده باشد.
 */
export default function EmergencyNumbersModal({isOpen , onClose}) {
    

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') closeModal();
        };

        if (isOpen) {
            document.body.style.overflow = 'hidden';
            window.addEventListener('keydown', handleKeyDown);
        } else {
            document.body.style.overflow = 'auto';
        }

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'auto';
        };
    }, [isOpen, onClose]);

    return (
        <Fragment>
            <div style={{ fontFamily: "'Yekan Bakh', 'Vazirmatn', sans-serif" }}>
                

                {/* مودال */}
                {isOpen  && (
                    <div
                        className="fixed inset-0 bg-black/75 bg-opacity-60 backdrop-blur-sm flex justify-center items-center p-4 z-50 transition-opacity duration-300 animate-fadeIn"
                        onClick={onClose}
                        dir="rtl"
                    >
                        <div
                            className="bg-gray-50 rounded-2xl shadow-2xl w-full max-w-4xl transform transition-all duration-300 flex flex-col animate-scaleIn"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* هدر مودال */}
                            <div className="flex justify-between items-center p-5 border-b border-gray-200 bg-white rounded-t-2xl flex-shrink-0">
                                <h2 className="text-xl font-bold text-gray-800">لیست شماره‌های ضروری و امدادی</h2>
                                <button onClick={onClose} className="text-gray-400 hover:text-gray-800 transition-colors p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-gray-400">
                                    <CloseIcon />
                                </button>
                            </div>

                            {/* محتوای اصلی مودال */}
                            <div className="p-6">
                                {/* بخش ویژه شماره ۱۱۲ */}
                                <div className="bg-red-50 border-r-4 border-red-500 p-5 rounded-lg mb-6">
                                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                                        <div className="flex-grow">
                                            <h3 className="text-lg font-bold text-red-700">تماس با شماره اضطراری ۱۱۲</h3>
                                            <p className="text-gray-700 mt-2 text-justify leading-relaxed text-sm">
                                                این شماره اضطراری ملی است و با شماره‌گیری آن به مرکز فوریت‌های جمعیت هلال احمر متصل می‌شوید. این شماره بدون نیاز به سیم‌کارت نیز قابل شماره‌گیری است.
                                            </p>
                                        </div>
                                        <a href="tel:112" className="flex-shrink-0 w-full sm:w-auto mr-0 sm:mr-6 flex flex-col items-center justify-center bg-red-600 text-white rounded-lg px-6 py-3 hover:bg-red-700 transition-colors duration-300 shadow-md hover:shadow-lg">
                                            <span className="font-bold text-3xl tracking-widest">۱۱۲</span>
                                            <span className="text-xs mt-1">تماس فوری</span>
                                        </a>
                                    </div>
                                </div>

                                {/* لیست سایر شماره‌ها */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {emergencyNumbers.map((item) => (
                                        <div key={item.number + item.name} className="flex items-center justify-between bg-white p-3 rounded-lg border border-gray-200 hover:border-red-500 hover:shadow-md transition-all duration-200 group">
                                            <div className="flex items-center gap-3">
                                                {item.icon}
                                                <span className="font-semibold text-gray-700 text-sm">{item.name}</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <span className={`font-bold text-lg tracking-wider ${item.highlight ? 'text-red-600' : 'text-gray-800'}`}>{item.number}</span>
                                                <a href={`tel:${item.number}`} title="تماس" className="p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-red-400">
                                                    <CallIcon />
                                                </a>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* فوتر مودال */}
                            <div className="p-4 bg-white text-center text-xs text-gray-500 border-t border-gray-200 rounded-b-2xl flex-shrink-0">
                                کلیه حقوق و امتیازات این وبسایت متعلق به جمعیت هلال احمر بوده و هرگونه استفاده از مطالب، پیگرد قانونی دارد.
                            </div>
                        </div>
                    </div>
                )}
            </div>
            
            <style jsx global>{`
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes scaleIn { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
                .animate-fadeIn { animation: fadeIn 0.3s ease-out forwards; }
                .animate-scaleIn { animation: scaleIn 0.3s ease-out forwards; }
            `}</style>
        </Fragment>
    );
}


