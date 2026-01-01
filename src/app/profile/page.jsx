'use client';

import React, { useState, useEffect, useRef } from 'react';

// --- Data for Provinces and Cities of Iran ---
const provincesAndCities = [
    { "name": "آذربایجان شرقی", "cities": ["تبریز", "مراغه", "مرند", "اهر", "میانه", "بناب", "سراب", "آذرشهر", "هادیشهر", "عجب‌شیر", "ملکان", "شبستر", "بستان‌آباد", "هشترود", "اسکو", "کلیبر", "ایلخچی", "جلفا", "ممقان", "صوفیان", "ورزقان", "گوگان", "کشکسرای", "شربیان", "خاروانا"] },
    { "name": "آذربایجان غربی", "cities": ["ارومیه", "خوی", "بوکان", "مهاباد", "میاندوآب", "سلماس", "پیرانشهر", "نقده", "تکاب", "ماکو", "سردشت", "شاهین‌دژ", "اشنویه", "قره‌ضیاءالدین", "شوط", "سیه‌چشمه", "ربط", "پلدشت", "بازرگان", "چایپاره"] },
    { "name": "اردبیل", "cities": ["اردبیل", "پارس‌آباد", "مشگین‌شهر", "خلخال", "گرمی", "بیله‌سوار", "نمین", "جعفرآباد", "گیوی", "اصلاندوز", "نیر", "سرعین", "کوثر", "انگوت", "تازه کند انگوت"] },
    { "name": "اصفهان", "cities": ["اصفهان", "کاشان", "خمینی‌شهر", "نجف‌آباد", "شاهین‌شهر", "شهرضا", "فولادشهر", "مبارکه", "آران و بیدگل", "گلپایگان", "زرین‌شهر", "درچه", "فلاورجان", "لنجان", "خورزوق", "نائین", "سمیرم", "خوانسار", "گزبرخوار", "تیران", "داران"] },
    { "name": "البرز", "cities": ["کرج", "فردیس", "کمال‌شهر", "نظرآباد", "محمدشهر", "ماهدشت", "مشکین‌دشت", "هشتگرد", "چهارباغ", "اشتهارد", "گرمدره", "طالقان", "آسارا"] },
    { "name": "ایلام", "cities": ["ایلام", "دهلران", "ایوان", "آبدانان", "دره‌شهر", "مهران", "سرابله", "ارکواز", "بدره", "لومار", "موسیان", "چوار"] },
    { "name": "بوشهر", "cities": ["بوشهر", "برازجان", "گناوه", "خورموج", "جم", "کنگان", "دیر", "عسلویه", "دلوار", "شبانکاره", "اهرم", "کاکی", "آب‌پخش", "بندر دیلم"] },
    { "name": "تهران", "cities": ["تهران", "اسلام‌شهر", "شهریار", "قدس", "ملارد", "صالحیه", "پاکدشت", "قرچک", "ورامین", "گلستان", "ری", "اندیشه", "رباط‌کریم", "پرند", "باقرشهر", "پیشوا", "کهریزک", "چهاردانگه", "دماوند", "بومهن", "پردیس", "لواسان", "فشم"] },
    { "name": "چهارمحال و بختیاری", "cities": ["شهرکرد", "بروجن", "فرخ‌شهر", "فارسان", "لردگان", "هفشجان", "جونقان", "سامان", "فرادنبه", "بن", "شهرکیان", "سودجان", "اردل", "کوهرنگ"] },
    { "name": "خراسان جنوبی", "cities": ["بیرجند", "قائن", "فردوس", "نهبندان", "طبس", "سربیشه", "سرایان", "بشرویه", "خوسف", "درمیان", "زیرکوه"] },
    { "name": "خراسان رضوی", "cities": ["مشهد", "سبزوار", "نیشابور", "تربت حیدریه", "کاشمر", "قوچان", "تربت جام", "تایباد", "چناران", "سرخس", "گناباد", "فریمان", "درگز", "بردسکن", "خواف", "طرقبه", "شاندیز", "کلات"] },
    { "name": "خراسان شمالی", "cities": ["بجنورد", "شیروان", "اسفراین", "آشخانه", "جاجرم", "فاروج", "گرمه", "راز", "شوقان"] },
    { "name": "خوزستان", "cities": ["اهواز", "دزفول", "آبادان", "بندر ماهشهر", "اندیمشک", "خرمشهر", "بهبهان", "ایذه", "شوشتر", "مسجدسلیمان", "بندر امام خمینی", "شوش", "رامهرمز", "شادگان", "سوسنگرد", "هویزه", "گتوند", "باغ‌ملک", "رامشیر"] },
    { "name": "زنجان", "cities": ["زنجان", "ابهر", "خرمدره", "قیدار", "هیدج", "صائین‌قلعه", "آب‌بر", "سلطانیه", "ماهنشان", "ایجرود"] },
    { "name": "سمنان", "cities": ["سمنان", "شاهرود", "دامغان", "گرمسار", "مهدی‌شهر", "ایوانکی", "شهمیرزاد", "بسطام", "آرادان"] },
    { "name": "سیستان و بلوچستان", "cities": ["زاهدان", "زابل", "ایرانشهر", "چابهار", "سراوان", "خاش", "کنارک", "جالق", "نیک‌شهر", "پیشین", "بمپور", "راسک", "میرجاوه", "قصرقند"] },
    { "name": "فارس", "cities": ["شیراز", "کازرون", "جهرم", "مرودشت", "فسا", "داراب", "لار", "آباده", "نورآباد", "اقلید", "گراش", "استهبان", "قائمیه", "زرقان", "کوار", "صفاشهر", "ارسنجان", "بوانات", "خرم‌بید"] },
    { "name": "قزوین", "cities": ["قزوین", "تاکستان", "الوند", "اقبالیه", "محمدیه", "آبیک", "بوئین‌زهرا", "شال", "اسفرورین", "محمودآباد نمونه"] },
    { "name": "قم", "cities": ["قم", "جعفریه", "کهک", "قنوات", "سلفچگان"] },
    { "name": "کردستان", "cities": ["سنندج", "سقز", "مریوان", "بانه", "قروه", "کامیاران", "بیجار", "دیواندره", "دهگلان", "سروآباد"] },
    { "name": "کرمان", "cities": ["کرمان", "سیرجان", "رفسنجان", "جیرفت", "بم", "زرند", "کهنوج", "شهر بابک", "بافت", "بردسیر", "راور", "عنبرآباد", "منوجان", "قلعه گنج", "رودبار جنوب"] },
    { "name": "کرمانشاه", "cities": ["کرمانشاه", "اسلام‌آباد غرب", "جوانرود", "کنگاور", "سرپل ذهاب", "سنقر", "هرسین", "صحنه", "پاوه", "روانسر", "گیلانغرب", "قصر شیرین", "ثلاث باباجانی"] },
    { "name": "کهگیلویه و بویراحمد", "cities": ["یاسوج", "دوگنبدان", "دهدشت", "لیکک", "چرام", "لنده", "باشت", "سی‌سخت", "مارگون"] },
    { "name": "گلستان", "cities": ["گرگان", "گنبد کاووس", "بندر ترکمن", "علی‌آباد کتول", "آق‌قلا", "کردکوی", "بندر گز", "مینودشت", "گالیکش", "کلاله", "آزادشهر", "رامیان", "مراوه‌تپه"] },
    { "name": "گیلان", "cities": ["رشت", "بندر انزلی", "لاهیجان", "لنگرود", "آستارا", "تالش", "صومعه‌سرا", "آستانه اشرفیه", "رودسر", "فومن", "خمام", "سیاهکل", "رضوانشهر", "ماسال", "رودبار", "املش"] },
    { "name": "لرستان", "cities": ["خرم‌آباد", "بروجرد", "دورود", "کوهدشت", "الیگودرز", "نورآباد", "ازنا", "الشتر", "پلدختر", "کونانی", "چقابل"] },
    { "name": "مازندران", "cities": ["ساری", "بابل", "آمل", "قائم‌شهر", "بهشهر", "چالوس", "نکا", "بابلسر", "نوشهر", "تنکابن", "جویبار", "محمودآباد", "فریدون‌کنار", "رامسر", "زیرآب", "عباس‌آباد", "کلاردشت"] },
    { "name": "مرکزی", "cities": ["اراک", "ساوه", "خمین", "محلات", "دلیجان", "تفرش", "آشتیان", "شازند", "مأمونیه", "زاویه", "خشکرود", "کمیجان", "خنداب", "فرمهین"] },
    { "name": "هرمزگان", "cities": ["بندرعباس", "میناب", "دهبارز", "بندر لنگه", "قشم", "کیش", "حاجی‌آباد", "بستک", "بندر جاسک", "پارسیان", "سیریک", "رودان"] },
    { "name": "همدان", "cities": ["همدان", "ملایر", "نهاوند", "اسدآباد", "تویسرکان", "بهار", "کبودرآهنگ", "رزن", "لالجین", "فامنین", "قهاوند"] },
    { "name": "یزد", "cities": ["یزد", "میبد", "اردکان", "بافق", "مهریز", "ابرکوه", "تفت", "هرات", "اشکذر", "زارچ", "ندوشن"] }
];

const provinceOptions = provincesAndCities.map(p => ({ value: p.name, label: p.name }));

// --- Icons (SVG Paths) ---
const icons = {
    userV3: (
        <svg width="24" height="24" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="userGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#6b21a8', stopOpacity: 1}} />
                    <stop offset="100%" style={{stopColor: '#4c1d95', stopOpacity: 1}} />
                </linearGradient>
            </defs>
            <path d="M32 34.6c-9.9 0-18 4.1-18 9.2V48h36v-4.2c0-5.1-8.1-9.2-18-9.2z" fill="url(#userGradient)" />
            <path d="M32 16c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10-4.5-10-10-10z" fill="url(#userGradient)" />
        </svg>
    ),
    briefcaseV3: (
         <svg width="24" height="24" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="briefcaseGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#5c4033', stopOpacity: 1}} />
                    <stop offset="100%" style={{stopColor: '#4a3229', stopOpacity: 1}} />
                </linearGradient>
            </defs>
            <path d="M52 18h-8V14c0-2.2-1.8-4-4-4H24c-2.2 0-4 1.8-4 4v4h-8c-2.2 0-4 1.8-4 4v26c0 2.2 1.8 4 4 4h40c2.2 0 4-1.8 4-4V22c0-2.2-1.8-4-4-4zM24 14h16v4H24v-4z" fill="url(#briefcaseGradient)" />
            <path d="M36 18h-8v-2c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2v2z" fill="#f97316"/>
        </svg>
    ),
    graduationCapV3: (
        <svg width="24" height="24" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
            <path d="M62 26L32 38L2 26l6-3.6v11L32 46l24-12.4V22.4L62 26z" fill="#312e81"/>
            <path d="M32 12L2 24l30 12 30-12L32 12z" fill="#4338ca"/>
            <path d="M52 34v10h4V32l-4 2z" fill="#f59e0b"/>
            <rect x="52" y="44" width="4" height="4" rx="2" fill="#f97316"/>
        </svg>
    ),
    documentV3: (
        <svg width="24" height="24" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
            <rect x="12" y="10" width="40" height="44" rx="4" fill="#e0e7ff"/>
            <path d="M20 26h24v4H20z" fill="#c7d2fe"/>
            <path d="M20 36h24v4H20z" fill="#c7d2fe"/>
            <path d="M20 46h12v4H20z" fill="#c7d2fe"/>
        </svg>
    ),
    organizationV3: (
        <svg width="24" height="24" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
            <rect x="12" y="10" width="40" height="44" rx="4" fill="#d8b4fe"/>
            <rect x="12" y="10" width="40" height="12" rx="4" fill="#c084fc"/>
            <path d="M35 13h-6v-4h6v4zM35 13h-6v6h-4v-6h-6v6h-4v-6h-2v10h22V13h-2v-2h-2v2z" opacity="0.1"/>
            <path d="M34 16h-4v-3h4v3z" fill="#f472b6" opacity="0.5"/>
            <path d="M32.5 11h-1v5h-5v1h5v5h1v-5h5v-1h-5v-5z" fill="#ef4444"/>
            <rect x="18" y="42" width="28" height="6" rx="2" fill="#e9d5ff"/>
            <rect x="18" y="32" width="28" height="6" rx="2" fill="#e9d5ff"/>
        </svg>
    ),
    user: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    briefcase: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>,
    graduationCap: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>,
    uploadCloud: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M12 12v9"/><path d="m16 16-4-4-4 4"/></svg>,
    check: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>,
    mapPin: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>,
    star: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    gift: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect width="20" height="5" x="2" y="7"/><line x1="12" x2="12" y1="22" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7Z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7Z"/></svg>,
    chevronLeft: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>,
    chevronRight: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>,
    chevronDown: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>,
    heart: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>,
    clock: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    trash: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>,
    calendar: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>,
};

// --- Helper Functions ---
const toPersianDigits = (n) => n.toString().replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);

// --- Helper Components ---
const CircularProgress = ({ percentage }) => {
    const radius = 50;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;

    return (
        <div className="relative flex items-center justify-center w-28 h-28">
            <svg className="w-full h-full" viewBox="0 0 120 120">
                <circle className="text-gray-200" strokeWidth="10" stroke="currentColor" fill="transparent" r={radius} cx="60" cy="60"/>
                <circle
                    className="text-green-500"
                    strokeWidth="10" stroke="currentColor" fill="transparent" r={radius} cx="60" cy="60"
                    strokeLinecap="round"
                    style={{ strokeDasharray: circumference, strokeDashoffset: offset, transform: 'rotate(-90deg)', transformOrigin: '50% 50%', transition: 'stroke-dashoffset 0.5s ease-in-out' }}
                />
            </svg>
            <div className="absolute flex flex-col items-center">
                <span className="text-2xl font-bold text-gray-800">{percentage}%</span>
            </div>
        </div>
    );
};


const CustomSelect = ({ name, options, value, onChange, placeholder, disabled = false }) => {
    const [isOpen, setIsOpen] = useState(false);
    const selectRef = useRef(null);
    const selectedOption = options.find(option => option.value === value);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (selectRef.current && !selectRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSelect = (optionValue) => {
        const event = {
            target: {
                name: name,
                value: optionValue
            }
        };
        onChange(event);
        setIsOpen(false);
    };

    return (
        <div ref={selectRef} className="relative w-full">
            <button
                type="button"
                disabled={disabled}
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full flex items-center justify-between text-right px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500 transition bg-white disabled:bg-gray-100 disabled:cursor-not-allowed`}
            >
                <span className={selectedOption ? 'text-gray-800' : 'text-gray-500'}>
                    {selectedOption ? selectedOption.label : placeholder}
                </span>
                <span className={`transform transition-transform duration-200 text-gray-500 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
                   {React.cloneElement(icons.chevronDown, { width: 20, height: 20 })}
                </span>
            </button>
            {isOpen && !disabled && (
                <ul className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-auto animate-fade-in-fast">
                    {options.map(option => (
                        <li
                            key={option.value}
                            onClick={() => handleSelect(option.value)}
                            className={`px-4 py-2 text-right cursor-pointer hover:bg-red-50 hover:text-red-600 transition-colors ${value === option.value ? 'bg-red-50 font-semibold' : ''}`}
                        >
                            {option.label}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

const JalaliCalendar = ({ selectedDate, onDateChange, name }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [viewDate, setViewDate] = useState(selectedDate ? new Date(selectedDate) : new Date());
    const calendarRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (calendarRef.current && !calendarRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const persianWeekdays = ["ش", "ی", "د", "س", "چ", "پ", "ج"];

    const toPersianDigits = (n) => n.toString().replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);
    
    const getPersianYear = (date) => new Intl.DateTimeFormat('fa-IR-u-nu-latn', { year: 'numeric' }).format(date);
    const getPersianMonth = (date) => new Date(date).toLocaleDateString('fa-IR', {month: 'long'});
    
    const handleMonthChange = (offset) => {
        setViewDate(prev => {
            const newDate = new Date(prev);
            newDate.setMonth(newDate.getMonth() + offset);
            return newDate;
        });
    };
    
    const handleDayClick = (day) => {
        const newDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
        onDateChange({ target: { name, value: newDate.toISOString().split('T')[0] } });
        setIsOpen(false);
    };

    const renderCalendarGrid = () => {
        const year = viewDate.getFullYear();
        const month = viewDate.getMonth();
        const firstDayOfMonth = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        const startOffset = (firstDayOfMonth + 1) % 7;

        let days = [];
        for (let i = 0; i < startOffset; i++) {
            days.push(<div key={`empty-${i}`} className="w-10 h-10"></div>);
        }
        for (let i = 1; i <= daysInMonth; i++) {
            const isSelected = selectedDate && new Date(selectedDate).toDateString() === new Date(year, month, i).toDateString();
            const isToday = new Date().toDateString() === new Date(year, month, i).toDateString();

            days.push(
                <button
                    key={i}
                    onClick={() => handleDayClick(i)}
                    className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${
                        isSelected ? 'bg-red-600 text-white font-bold' : isToday ? 'text-red-600 font-bold' : 'hover:bg-red-100'
                    }`}
                >
                    {toPersianDigits(i)}
                </button>
            );
        }
        return days;
    };
    
    const displayDate = selectedDate ? new Intl.DateTimeFormat('fa-IR-u-nu-latn', { dateStyle: 'long' }).format(new Date(selectedDate)) : '';
    
    return (
        <div className="relative" ref={calendarRef}>
             <div className="relative">
                <input
                    readOnly
                    onClick={() => setIsOpen(true)}
                    value={displayDate}
                    placeholder="تاریخ تولد *"
                    className="w-full cursor-pointer px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    {icons.calendar}
                </span>
            </div>
            
            {isOpen && (
                <div className="absolute z-20 top-full mt-2 w-full max-w-xs bg-white border border-gray-200 rounded-lg shadow-lg p-4 animate-fade-in-fast">
                    <div className="flex items-center justify-between mb-4">
                        <button onClick={() => handleMonthChange(-1)} className="p-2 rounded-full hover:bg-gray-100">{icons.chevronRight}</button>
                        <div className="font-bold text-gray-800">{getPersianMonth(viewDate)} {toPersianDigits(getPersianYear(viewDate))}</div>
                        <button onClick={() => handleMonthChange(1)} className="p-2 rounded-full hover:bg-gray-100">{icons.chevronLeft}</button>
                    </div>
                    <div className="grid grid-cols-7 text-center text-xs text-gray-500 mb-2">
                        {persianWeekdays.map(day => <div key={day} className="font-semibold">{day}</div>)}
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center text-sm">
                        {renderCalendarGrid()}
                    </div>
                </div>
            )}
        </div>
    );
};

// --- Profile Page Components ---

const ProfileHeader = () => (
    <header className="bg-white shadow-sm">
        <div className="container mx-auto px-6 py-3 flex justify-between items-center">
             <div className="flex items-center gap-3">
                 <img src="https://www.rcs.ir/includes/portal/images/logo-fa.png" alt="لوگوی هلال احمر" className="h-12"/>
                 <div>
                    <h1 className="text-lg font-bold text-gray-800">سازمان هلال احمر</h1>
                    <p className="text-sm text-gray-600">جمهوری اسلامی ایران</p>
                 </div>
             </div>
             <a href="#" className="text-sm font-semibold text-gray-700 hover:text-red-600">پروفایل کاربری</a>
        </div>
    </header>
);

const ProfileSidebar = ({ currentStep, goToStep, completedSteps, totalSteps, daysUntilBirthday, userData }) => {
    const navItems = [
        { id: 1, label: "اطلاعات فردی", icon: icons.userV3 },
        { id: 2, label: "اطلاعات شغلی", icon: icons.briefcaseV3 },
        { id: 3, label: "اطلاعات تحصیلی", icon: icons.graduationCapV3 },
        { id: 4, label: "بارگذاری مدارک", icon: icons.documentV3 },
        { id: 5, label: "اطلاعات سازماندهی", icon: icons.organizationV3 },
    ];
    
    const profileCompletion = Math.round((completedSteps.length / totalSteps) * 100);
    
    return (
        <aside className="w-full lg:w-80 flex-shrink-0 space-y-6">
            <div className="bg-red-600 rounded-lg p-4 text-white text-center shadow-lg">
                <div className="w-20 h-20 mx-auto bg-white rounded-full flex items-center justify-center text-red-600 text-3xl font-bold">
                    {userData.initials}
                </div>
                <h3 className="mt-3 font-semibold text-lg">{userData.name}</h3>
                <p className="text-sm opacity-80">{userData.phone}</p>
                 <div className="mt-4 text-sm space-y-2">
                    <div className="flex items-center justify-center gap-2">
                        {React.cloneElement(icons.mapPin, { className: 'opacity-80' })}
                        <span>{userData.location}</span>
                    </div>
                     <div className="flex items-center justify-center gap-2">
                        {React.cloneElement(icons.star, { className: 'opacity-80' })}
                        <span>{userData.rank}</span>
                    </div>
                </div>
            </div>
            
            <div className="bg-white rounded-lg p-4 flex flex-col items-center shadow-md">
                <CircularProgress percentage={profileCompletion} />
                <p className="mt-2 text-sm font-semibold text-gray-700">پیشرفت تکمیل پروفایل</p>
            </div>
            
             <div className="bg-yellow-100 border border-yellow-200 rounded-lg p-4 flex items-center gap-3 shadow-md">
                 <div className="text-yellow-600">{icons.gift}</div>
                <div>
                    <p className="font-bold text-yellow-800">{daysUntilBirthday} روز</p>
                    <p className="text-xs text-yellow-700">تا تولدتان</p>
                </div>
            </div>

            <div className="bg-white rounded-lg p-4 shadow-md">
                <h4 className="font-bold mb-4 text-gray-800">مراحل تکمیل</h4>
                <nav>
                    <ul className="space-y-2">
                        {navItems.map(item => {
                            const isActive = currentStep === item.id;
                            return (
                                <li key={item.id}>
                                    <button 
                                        onClick={() => goToStep(item.id)} 
                                        className={`w-full flex items-center justify-between p-3 rounded-lg text-sm transition-colors text-right ${isActive ? 'bg-red-50 border border-red-200' : 'hover:bg-gray-50'}`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${isActive ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                                                {item.id}
                                            </div>
                                            <span className={`font-semibold ${isActive ? 'text-red-600' : 'text-gray-700'}`}>{item.label}</span>
                                        </div>
                                        
                                        <div className="w-8 h-8 flex items-center justify-center opacity-80">
                                            {item.icon}
                                        </div>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </div>
        </aside>
    );
};

const MainContentStepper = ({ currentStep, totalSteps, title }) => (
    <div className="bg-red-600 rounded-t-lg p-6 text-white shadow-xl">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">{`مرحله ${toPersianDigits(currentStep)}: ${title}`}</h2>
            <span className="text-sm font-light tracking-wider">{toPersianDigits(`${totalSteps} از ${currentStep}`)}</span>
        </div>
        <div className="flex items-center">
            {Array.from({ length: totalSteps }).map((_, index) => {
                const stepNumber = index + 1;
                const isActive = stepNumber === currentStep;
                const isCompleted = stepNumber < currentStep;

                return (
                    <React.Fragment key={index}>
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                            isActive ? 'bg-white' : isCompleted ? 'bg-green-500' : 'bg-red-400'
                        }`}>
                            {isActive ? (
                                <div className="text-red-600">{React.cloneElement(icons.clock, {width: 20, height: 20})}</div>
                            ) : isCompleted ? (
                                <div className="text-white">{React.cloneElement(icons.check, {width: 20, height: 20, strokeWidth: '3'})}</div>
                            ) : (
                                <div className="w-3 h-3 bg-red-500 rounded-full border-2 border-red-300"></div>
                            )}
                        </div>
                        {index < totalSteps - 1 && (
                            <div className={`flex-grow h-1 mx-1 rounded-full transition-all duration-300 ${isCompleted ? 'bg-green-400' : 'bg-red-500'}`}></div>
                        )}
                    </React.Fragment>
                );
            })}
        </div>
    </div>
);


// --- Form Steps ---

const Step1Personal = ({ formData, setFormData }) => {
    
    const [cityOptions, setCityOptions] = useState([]);

    useEffect(() => {
        if (formData.province) {
            const provinceData = provincesAndCities.find(p => p.name === formData.province);
            const cities = provinceData ? provinceData.cities.map(c => ({ value: c, label: c })) : [];
            setCityOptions(cities);
        } else {
            setCityOptions([]);
        }
    }, [formData.province]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => {
            const newState = { ...prev, [name]: value };
            // Reset city if province changes
            if (name === 'province') {
                newState.city = '';
            }
            return newState;
        });
    };

    return (
        <div>
            <div className="text-center mb-6">
                <div className="w-16 h-16 mx-auto bg-red-50 rounded-full flex items-center justify-center text-red-500">{icons.user}</div>
                <h3 className="text-lg font-semibold mt-3">اطلاعات فردی و اولیه</h3>
                <p className="text-sm text-gray-500">لطفا اطلاعات شخصی خود را با دقت وارد کنید.</p>
            </div>
            <div className="space-y-6">
                {/* Personal Info */}
                <div className="p-4 border border-gray-300 rounded-lg">
                    <h4 className="font-bold text-gray-700 mb-4">اطلاعات شخصی</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-6">
                        <input name="firstName" value={formData.firstName || ''} onChange={handleChange} type="text" placeholder="نام *" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg"/>
                        <input name="lastName" value={formData.lastName || ''} onChange={handleChange} type="text" placeholder="نام خانوادگی *" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg"/>
                        <input name="nationalId" value={formData.nationalId || ''} onChange={handleChange} type="text" placeholder="کد ملی *" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg"/>
                        <input name="fatherName" value={formData.fatherName || ''} onChange={handleChange} type="text" placeholder="نام پدر" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg"/>
                        
                        <div>
                             <label className="text-sm font-medium text-gray-700 mb-1 block">تاریخ تولد *</label>
                             <JalaliCalendar
                                 name="birthDate"
                                 selectedDate={formData.birthDate || null}
                                 onDateChange={handleChange}
                             />
                         </div>

                        <div>
                            <label className="text-sm font-medium text-gray-700 mb-1 block">محل تولد</label>
                            <input 
                                name="birthPlace" 
                                value={formData.birthPlace || ''} 
                                onChange={handleChange} 
                                type="text" 
                                placeholder="محل تولد" 
                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg"
                            />
                        </div>

                         <div className="md:col-span-2">
                            <CustomSelect name="nationality" value={formData.nationality || 'ایرانی'} onChange={handleChange} placeholder="ملیت" options={[{value: 'ایرانی', label: 'ایرانی'}, {value: 'خارجی', label: 'خارجی'}]} />
                         </div>
                    </div>
                </div>
                 {/* Contact Info */}
                <div className="p-4 border border-gray-300 rounded-lg">
                     <h4 className="font-bold text-gray-700 mb-4">اطلاعات تماس</h4>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input name="mobile" value={formData.mobile || ''} onChange={handleChange} type="tel" placeholder="شماره موبایل *" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg"/>
                        <input name="phone" value={formData.phone || ''} onChange={handleChange} type="tel" placeholder="تلفن ثابت" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg"/>
                    </div>
                </div>
                 {/* Address Info */}
                <div className="p-4 border border-gray-300 rounded-lg">
                    <h4 className="font-bold text-gray-700 mb-4">آدرس محل سکونت</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <CustomSelect name="province" value={formData.province || ''} onChange={handleChange} placeholder="استان *" options={provinceOptions} />
                        <CustomSelect name="city" value={formData.city || ''} onChange={handleChange} placeholder="شهرستان *" options={cityOptions} disabled={!formData.province} />
                        <input name="postalCode" value={formData.postalCode || ''} onChange={handleChange} type="text" placeholder="کد پستی" className="md:col-span-2 w-full px-4 py-2.5 border border-gray-300 rounded-lg"/>
                        <textarea name="address" value={formData.address || ''} onChange={handleChange} placeholder="آدرس کامل *" rows="3" className="md:col-span-2 w-full px-4 py-2.5 border border-gray-300 rounded-lg"></textarea>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Step2Work = ({ formData, setFormData }) => {

    const [workCityOptions, setWorkCityOptions] = useState([]);
    const [homeCityOptions, setHomeCityOptions] = useState([]);

    useEffect(() => {
        if (formData.workProvince) {
            const provinceData = provincesAndCities.find(p => p.name === formData.workProvince);
            setWorkCityOptions(provinceData ? provinceData.cities.map(c => ({ value: c, label: c })) : []);
        } else {
            setWorkCityOptions([]);
        }
    }, [formData.workProvince]);

     useEffect(() => {
        if (formData.homeProvince) {
            const provinceData = provincesAndCities.find(p => p.name === formData.homeProvince);
            setHomeCityOptions(provinceData ? provinceData.cities.map(c => ({ value: c, label: c })) : []);
        } else {
            setHomeCityOptions([]);
        }
    }, [formData.homeProvince]);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => {
             const newState = { ...prev, [name]: value };
            if (name === 'workProvince') newState.workCity = '';
            if (name === 'homeProvince') newState.homeCity = '';
            return newState;
        });
    };

    return (
        <div>
            <div className="text-center mb-6">
                <div className="w-16 h-16 mx-auto bg-red-50 rounded-full flex items-center justify-center text-red-500">{icons.briefcase}</div>
                <h3 className="text-lg font-semibold mt-3">اطلاعات شغلی و محل سکونت</h3>
                <p className="text-sm text-gray-500">اطلاعات شغلی و آدرس محل کار خود را وارد کنید.</p>
            </div>
            <div className="space-y-8">
                <div className="p-4 border border-gray-300 rounded-lg">
                    <h4 className="font-bold text-gray-700 mb-4">اطلاعات شغلی</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input name="jobTitle" value={formData.jobTitle || ''} onChange={handleChange} type="text" placeholder="عنوان شغلی" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg"/>
                        <input name="workplaceName" value={formData.workplaceName || ''} onChange={handleChange} type="text" placeholder="نام محل کار" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg"/>
                        <CustomSelect name="workProvince" value={formData.workProvince || ''} onChange={handleChange} placeholder="استان محل کار" options={provinceOptions} />
                        <CustomSelect name="workCity" value={formData.workCity || ''} onChange={handleChange} placeholder="شهر محل کار" options={workCityOptions} disabled={!formData.workProvince} />
                        <textarea name="workAddress" value={formData.workAddress || ''} onChange={handleChange} placeholder="آدرس محل کار" rows="3" className="md:col-span-2 w-full px-4 py-2.5 border border-gray-300 rounded-lg"></textarea>
                    </div>
                </div>
                 <div className="p-4 border border-gray-300 rounded-lg">
                    <h4 className="font-bold text-gray-700 mb-4">اطلاعات محل سکونت</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <CustomSelect name="residenceType" value={formData.residenceType || ''} onChange={handleChange} placeholder="نوع مسکن" options={[{value: 'ملکی', label: 'ملکی'}, {value: 'استیجاری', label: 'استیجاری'}]} />
                        <input type="text" placeholder="ملکی" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-100" disabled/>
                        <CustomSelect name="homeProvince" value={formData.homeProvince || ''} onChange={handleChange} placeholder="استان محل سکونت" options={provinceOptions} />
                        <CustomSelect name="homeCity" value={formData.homeCity || ''} onChange={handleChange} placeholder="شهر محل سکونت" options={homeCityOptions} disabled={!formData.homeProvince} />
                        <textarea name="homeAddress" value={formData.homeAddress || ''} onChange={handleChange} placeholder="آدرس کامل محل سکونت" rows="3" className="md:col-span-2 w-full px-4 py-2.5 border border-gray-300 rounded-lg"></textarea>
                    </div>
                </div>
            </div>
        </div>
    )
};

const Step3Education = () => (
     <div>
        <div className="text-center mb-6">
            <div className="w-16 h-16 mx-auto bg-red-50 rounded-full flex items-center justify-center text-red-500">{icons.graduationCap}</div>
            <h3 className="text-lg font-semibold mt-3">اطلاعات تحصیلی و زبان</h3>
            <p className="text-sm text-gray-500">سطح تحصیلات و مهارت‌های زبانی خود را مشخص کنید.</p>
        </div>
        <div className="space-y-6">
             <div className="p-4 border border-gray-300 rounded-lg">
                <h4 className="font-bold text-gray-700 mb-3">اطلاعات تحصیلی</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <CustomSelect placeholder="سطح تحصیلات *" options={[{value: 'diploma', label: 'دیپلم'}, {value: 'bachelor', label: 'لیسانس'}]} />
                     <input type="text" placeholder="رشته تحصیلی" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg"/>
                     <input type="text" placeholder="نام دانشگاه/موسسه" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg"/>
                     <input type="text" placeholder="سال فارغ‌التحصیلی" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg"/>
                </div>
            </div>
            <div className="p-4 border border-gray-300 rounded-lg">
                <h4 className="font-bold text-gray-700 mb-3">مهارت‌های زبانی</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                    <CustomSelect placeholder="سطح زبان انگلیسی" options={[{value: 'basic', label: 'مقدماتی'}, {value: 'intermediate', label: 'متوسط'}]} />
                    <CustomSelect placeholder="سطح زبان عربی" options={[{value: 'basic', label: 'مقدماتی'}, {value: 'intermediate', label: 'متوسط'}]} />
                    <input type="text" placeholder="سایر زبان‌ها" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg"/>
                    <button className="w-full md:w-auto justify-self-start bg-gray-200 text-gray-700 px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-gray-300">اضافه کردن</button>
                </div>
            </div>
        </div>
    </div>
);

const Step4Uploads = () => {
    
    // Reusable component for the interactive image uploader
    const ImageUploader = ({ title }) => {
        const [file, setFile] = useState(null);
        const [preview, setPreview] = useState(null);
        const inputRef = useRef(null);

        const handleFileChange = (event) => {
            const selectedFile = event.target.files[0];
            if (selectedFile) {
                setFile(selectedFile);
                const reader = new FileReader();
                reader.onloadend = () => {
                    setPreview(reader.result);
                };
                reader.readAsDataURL(selectedFile);
            }
        };

        const handleRemove = () => {
            setFile(null);
            setPreview(null);
            if (inputRef.current) {
                inputRef.current.value = "";
            }
        };

        const formatBytes = (bytes, decimals = 2) => {
            if (bytes === 0) return '0 Bytes';
            const k = 1024;
            const dm = decimals < 0 ? 0 : decimals;
            const sizes = ['Bytes', 'KB', 'MB', 'GB'];
            const i = Math.floor(Math.log(bytes) / Math.log(k));
            return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
        };

        return (
            <div className={`border rounded-lg p-4 bg-white shadow-sm transition-all ${preview ? 'border-green-500' : 'border-gray-200 hover:border-gray-300'}`}>
                <h4 className="font-semibold text-gray-800 mb-3">{title}</h4>
                {preview ? (
                    <div className="flex items-center gap-4 animate-fade-in-fast">
                        <img src={preview} alt="پیش‌نمایش" className="w-20 h-20 object-cover rounded-lg bg-gray-100"/>
                        <div className="flex-grow">
                             <p className="text-sm font-semibold text-gray-700 truncate">{file.name}</p>
                             <p className="text-xs text-gray-500">{formatBytes(file.size)}</p>
                             <div className="flex items-center gap-2 mt-2">
                                 <button
                                     onClick={() => inputRef.current?.click()}
                                     className="text-xs font-semibold text-blue-600 hover:underline"
                                 >
                                    تغییر فایل
                                 </button>
                                 <button
                                     onClick={handleRemove}
                                     className="text-xs font-semibold text-red-600 hover:underline flex items-center gap-1"
                                 >
                                     {icons.trash} حذف
                                 </button>
                             </div>
                        </div>
                    </div>
                ) : (
                    <div 
                        className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
                        onClick={() => inputRef.current?.click()}
                        onDrop={(e) => { e.preventDefault(); handleFileChange({ target: e.dataTransfer }); }}
                        onDragOver={(e) => e.preventDefault()}
                    >
                         <div className="text-gray-400 mb-2">{React.cloneElement(icons.uploadCloud, { width: 32, height: 32 })}</div>
                         <p className="text-sm font-semibold text-gray-700">فایل خود را انتخاب کنید</p>
                         <p className="text-xs text-gray-500 mt-1">یا اینجا بکشید و رها کنید</p>
                    </div>
                )}
                 <input
                    type="file"
                    ref={inputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept="image/png, image/jpeg, image/jpg"
                />
            </div>
        );
    };

    return (
        <div>
            <div className="text-center mb-8">
                 <div className="w-16 h-16 mx-auto bg-red-50 rounded-full flex items-center justify-center text-red-600">{icons.uploadCloud}</div>
                 <h3 className="text-xl font-semibold mt-3 text-gray-800">بارگذاری مدارک</h3>
                 <p className="text-sm text-gray-500">لطفا تصاویر مدارک خود را بارگذاری کنید.</p>
            </div>
            
            <div className="space-y-4 max-w-lg mx-auto">
                <ImageUploader title="تصویر روی کارت ملی" />
                <ImageUploader title="تصویر پشت کارت ملی" />
                <ImageUploader title="تصویر صفحه اول شناسنامه" />
            </div>

            <div className="mt-8 bg-blue-50 border border-blue-200 text-blue-800 text-sm rounded-lg p-4">
                 <h5 className="font-bold mb-2">نکات مهم:</h5>
                 <ul className="list-disc list-inside space-y-1">
                    <li>تصویر باید واضح، خوانا و بدون حاشیه باشد.</li>
                    <li>حداکثر حجم فایل ارسالی ۵ مگابایت.</li>
                    <li>فرمت‌های پشتیبانی شده: JPG, PNG.</li>
                    <li>از نور مناسب هنگام عکس‌برداری استفاده کنید.</li>
                 </ul>
            </div>
        </div>
    );
};


const Step5Organization = () => {
    const activityTypes = ["امداد و نجات", "بهداشت و درمان", "امور جوانان", "داوطلبان", "امور فرهنگی", "پشتیبانی"];
    const days = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه"];
    const specialSkills = ["رانندگی", "آشپزی", "فنی(مکانیک)", "تاسیسات", "برق", "کامپیوتر", "عکاسی", "فیلمبرداری", "خبرنگاری", "گرافیک", "موسیقی", "امور بین الملل"];

    return (
     <div>
        <div className="text-center mb-6">
            <div className="w-16 h-16 mx-auto bg-red-50 rounded-full flex items-center justify-center text-red-500">{icons.heart}</div>
            <h3 className="text-lg font-semibold mt-3">اطلاعات سازماندهی</h3>
            <p className="text-sm text-gray-500">اطلاعات مربوط به فعالیت در هلال احمر را تکمیل کنید.</p>
        </div>
        <div className="space-y-6">
            <div className="p-4 border border-gray-300 rounded-lg">
                <h4 className="font-bold text-gray-700 mb-3">نوع فعالیت مورد علاقه</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {activityTypes.map(type => (
                        <label key={type} className="flex items-center gap-2 text-sm">
                            <input type="checkbox" className="form-checkbox h-4 w-4 text-red-600 border-gray-300 rounded focus:ring-red-500"/>
                            <span>{type}</span>
                        </label>
                    ))}
                </div>
            </div>
             <div className="p-4 border border-gray-300 rounded-lg">
                <h4 className="font-bold text-gray-700 mb-3">زمان‌بندی فعالیت</h4>
                <p className="text-xs text-gray-500 mb-3">روزهایی در هفته می توانید در فعالیت ها شرکت کنید</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {days.map(day => (
                        <label key={day} className="flex items-center gap-2 text-sm">
                            <input type="checkbox" className="form-checkbox h-4 w-4 text-red-600 border-gray-300 rounded focus:ring-red-500"/>
                            <span>{day}</span>
                        </label>
                    ))}
                </div>
                 <input type="text" placeholder="ساعت کاری (مثال: ۸ صبح تا ۱۲ ظهر)" className="mt-4 w-full px-4 py-2.5 border border-gray-300 rounded-lg"/>
            </div>
            <div className="p-4 border border-gray-300 rounded-lg">
                 <h4 className="font-bold text-gray-700 mb-3">اطلاعات تماس اضطراری</h4>
                 <input type="text" placeholder="شماره تماس اضطراری *" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg"/>
            </div>
             <div className="p-4 border border-gray-300 rounded-lg">
                 <h4 className="font-bold text-gray-700 mb-3">مهارت‌های ویژه</h4>
                 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {specialSkills.map(skill => (
                        <label key={skill} className="flex items-center gap-2 text-sm">
                            <input type="checkbox" className="form-checkbox h-4 w-4 text-red-600 border-gray-300 rounded focus:ring-red-500"/>
                            <span>{skill}</span>
                        </label>
                    ))}
                </div>
            </div>
        </div>
    </div>
    );
};


// --- Main Page Component ---

export default function UserProfilePage() {
    // Mock user data from backend
    const [userData] = useState({
        name: 'مجتبی حسینی',
        initials: 'MH',
        phone: 'شماره تلفن وارد نشده',
        location: 'بیرجند، خراسان جنوبی',
        rank: 'پیشتاز',
        dob: '1995-12-25', // YYYY-MM-DD format
    });
    
    // State for all form data across steps
    const [formData, setFormData] = useState({});

    const [currentStep, setCurrentStep] = useState(1);
    const [completedSteps, setCompletedSteps] = useState([]);
    const totalSteps = 5;
    
    // Calculate days until birthday
    const calculateDaysUntilBirthday = (dobString) => {
        if (!dobString) return '---';
        const today = new Date();
        const birthDate = new Date(dobString);
        if (isNaN(birthDate.getTime())) return '---';

        let nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
        if (nextBirthday < today) {
            nextBirthday.setFullYear(today.getFullYear() + 1);
        }
        const diffTime = Math.abs(nextBirthday - today);
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    };
    
    const [daysUntilBirthday, setDaysUntilBirthday] = useState(0);

    useEffect(() => {
        setDaysUntilBirthday(calculateDaysUntilBirthday(formData.birthDate || userData.dob));
    }, [formData.birthDate, userData.dob]);


    const stepsMeta = [
        { id: 1, title: 'اطلاعات فردی', icon: icons.user },
        { id: 2, title: 'اطلاعات شغلی', icon: icons.briefcase },
        { id: 3, title: 'اطلاعات تحصیلی', icon: icons.graduationCap },
        { id: 4, title: 'بارگذاری مدارک', icon: icons.uploadCloud },
        { id: 5, title: 'اطلاعات سازماندهی', icon: icons.building },
    ];

    const nextStep = () => {
        setCompletedSteps(prev => [...new Set([...prev, currentStep])]);
        setCurrentStep(prev => Math.min(prev + 1, totalSteps));
    };
    const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));
    const goToStep = (step) => setCurrentStep(step);

    const renderStepContent = () => {
        switch(currentStep) {
            case 1: return <Step1Personal formData={formData} setFormData={setFormData} />;
            case 2: return <Step2Work formData={formData} setFormData={setFormData} />;
            case 3: return <Step3Education />;
            case 4: return <Step4Uploads />;
            case 5: return <Step5Organization />;
            default: return <Step1Personal formData={formData} setFormData={setFormData} />;
        }
    };
    
    const isFinalStep = currentStep === totalSteps;

    return (
        <div dir="rtl" className="bg-slate-100 min-h-screen font-sans">
             <style>
                {`
                @import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800&display=swap');
                .font-sans { font-family: 'Vazirmatn', sans-serif; }
                .animate-fade-in { animation: fadeIn 0.5s ease-in-out; }
                .animate-fade-in-fast { animation: fadeIn 0.2s ease-in-out; }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .form-checkbox:checked {
                    background-image: url("data:image/svg+xml,%3csvg viewBox='0 0 16 16' fill='white' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M12.207 4.793a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0l-2-2a1 1 0 011.414-1.414L6.5 9.086l4.293-4.293a1 1 0 011.414 0z'/%3e%3c/svg%3e");
                }
                `}
             </style>
            
            <ProfileHeader />
            
            <main className="container mx-auto px-6 py-8 flex flex-col lg:flex-row gap-8 items-start">
                <ProfileSidebar 
                    currentStep={currentStep} 
                    goToStep={goToStep}
                    completedSteps={completedSteps}
                    totalSteps={totalSteps}
                    daysUntilBirthday={daysUntilBirthday}
                    userData={userData}
                />
                
                <div className="flex-grow w-full">
                    <MainContentStepper 
                        currentStep={currentStep} 
                        totalSteps={totalSteps}
                        completedSteps={completedSteps}
                        title={stepsMeta.find(s => s.id === currentStep)?.title}
                    />
                    <div className="bg-white p-8 rounded-b-lg border border-t-0 border-gray-200">
                        <div className="min-h-[400px] animate-fade-in">
                            {renderStepContent()}
                        </div>
                        <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-300">
                            <button 
                                onClick={prevStep} 
                                disabled={currentStep === 1}
                                className="flex items-center gap-2 px-6 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition"
                            >
                                {icons.chevronRight}
                                <span>مرحله قبل</span>
                            </button>
                             <button 
                                onClick={nextStep} 
                                className="flex items-center gap-2 px-6 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                            >
                                <span>{isFinalStep ? 'تکمیل ثبت نام' : 'مرحله بعد'}</span>
                                {!isFinalStep && icons.chevronLeft}
                            </button>
                        </div>
                    </div>
                </div>
            </main>

             <footer className="bg-gray-800 text-white text-center py-4 mt-8">
                <p className="text-sm opacity-80">© ۱۴۰۳ سازمان هلال احمر جمهوری اسلامی ایران</p>
            </footer>
        </div>
    );
}



