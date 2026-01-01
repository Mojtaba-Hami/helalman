'use client';

import React, { useState, useRef, useEffect } from 'react';

// --- Icon Components ---
const ChevronLeftIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <polyline points="15 18 9 12 15 6"></polyline>
    </svg>
);

const ChevronRightIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
);

const UploadCloudIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"></path>
        <path d="M12 12v9"></path>
        <path d="m16 16-4-4-4 4"></path>
    </svg>
);

const ChevronDownIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
);

const CheckIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
);

const PlusIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <line x1="12" y1="5" x2="12" y2="19"></line>
        <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
);

// --- Mock Data ---
const serviceTypeOptions = [
  { value: 'support', label: 'خدمات حمایتی' },
  { value: 'health', label: 'خدمات بهداشتی و درمانی' },
  { value: 'relief', label: 'خدمات امدادی' },
  { value: 'humanitarian', label: 'فعالیت‌های بشردوستانه' },
];

const levelOptions = [
  { value: 'national', label: 'ملی' },
  { value: 'provincial', label: 'استانی' },
  { value: 'branch', label: 'شعبه' },
];

const volunteerActivities = [
  { id: 1, level: 'شعبه', service: 'پایگاه واکسیناسیون کرونا', date: '۱۴۰۲/۰۵/۱۱', points: 15 },
  { id: 2, level: 'استانی', service: 'طرح ناظران سلامت', date: '۱۴۰۱/۱۲/۰۳', points: 25 },
  { id: 3, level: 'ملی', service: 'پست راهنمای مسافرین نوروزی', date: '۱۴۰۱/۰۱/۰۸', points: 40 },
  { id: 4, level: 'شعبه', service: 'توزیع بسته‌های معیشتی', date: '۱۴۰۰/۱۰/۲۲', points: 10 },
  { id: 5, level: 'ملی', service: 'کمک به سیل زدگان', date: '۱۴۰۲/۰۲/۱۵', points: 50 },
];


// --- Jalali Calendar Logic ---
const JALALI_MONTHS = ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"];
const JALALI_DAYS_OF_WEEK = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه"];

function toJalali(gy, gm, gd) {
    var g_d_m, jy, jm, jd, gy2, days;
    g_d_m = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
    gy2 = (gm > 2) ? (gy + 1) : gy;
    days = 355666 + (365 * gy) + ~~((gy2 + 3) / 4) - ~~((gy2 + 99) / 100) + ~~((gy2 + 399) / 400) + gd + g_d_m[gm - 1];
    jy = -1595 + (33 * ~~(days / 12053));
    days %= 12053;
    jy += 4 * ~~(days / 1461);
    days %= 1461;
    if (days > 365) {
        jy += ~~((days - 1) / 365);
        days = (days - 1) % 365;
    }
    if (days < 186) { jm = 1 + ~~(days / 31); jd = 1 + (days % 31); }
    else { jm = 7 + ~~((days - 186) / 30); jd = 1 + ((days - 186) % 30); }
    return { jy, jm, jd };
}

function getDaysInJalaliMonth(year, month) {
    if (month < 7) return 31;
    if (month < 12) return 30;
    const isLeap = ((((year - 474) % 2820) + 512) * 682) % 2816 < 682;
    return isLeap ? 30 : 29;
}

// --- Main Page Component ---
export default function ActivitiesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [activeTab, setActiveTab] = useState('calendar');
  
  const [selectedService, setSelectedService] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const openModalWithDate = (date) => {
    setSelectedDate(date);
    setIsModalOpen(true);
  };
  
  const handleDragEnter = (e) => { e.preventDefault(); e.stopPropagation(); setIsDragging(true); };
  const handleDragLeave = (e) => { e.preventDefault(); e.stopPropagation(); setIsDragging(false); };
  const handleDragOver = (e) => { e.preventDefault(); e.stopPropagation(); };
  const handleDrop = (e) => {
    e.preventDefault(); e.stopPropagation(); setIsDragging(false);
    const files = [...e.dataTransfer.files];
    console.log("Files dropped:", files);
  };
  
  const tabs = [
      { id: 'all', name: 'کل فعالیت ها' },
      { id: 'national', name: 'سطح ملی' },
      { id: 'provincial', name: 'سطح استانی' },
      { id: 'branch', name: 'سطح شعب' },
      { id: 'calendar', name: 'تقویم فعالیتی' },
  ];

  return (
    <>
      <div dir="rtl" className="bg-slate-50 min-h-screen p-4 sm:p-6 lg:p-8 font-yekan text-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <h1 className="text-3xl font-bold text-slate-900">مدیریت فعالیت‌ها</h1>
            <button 
              onClick={() => openModalWithDate(null)} // Open modal without pre-filled date
              className="flex items-center justify-center gap-2 px-5 py-2.5 bg-red-600 text-white rounded-lg shadow-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all duration-200">
              <PlusIcon className="w-5 h-5" />
              <span className="font-semibold text-sm">ثبت فعالیت جدید</span>
            </button>
          </div>

          <div className="bg-slate-200/60 p-1.5 rounded-lg flex items-center gap-x-2 overflow-x-auto mb-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`${
                  activeTab === tab.id
                    ? 'bg-red-600 text-white shadow'
                    : 'text-slate-600 hover:bg-white hover:text-slate-800'
                } flex-1 justify-center whitespace-nowrap py-2 px-4 rounded-md font-medium text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 focus:ring-offset-slate-200`}
              >
                {tab.name}
              </button>
            ))}
          </div>

          <div className="mt-8">
            {activeTab === 'calendar' ? (
              <CalendarView onDayClick={openModalWithDate} />
            ) : (
              <ActivityListView activeFilter={activeTab} />
            )}
          </div>
        </div>
      </div>
      
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center transition-opacity duration-300 animate-fade-in" onClick={() => setIsModalOpen(false)}>
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl m-4 transform transition-all duration-300 animate-slide-up" onClick={e => e.stopPropagation()}>
              <div className="p-6 border-b border-slate-200">
                <h3 className="text-xl font-bold text-slate-800">فرم ثبت فعالیت جدید</h3>
              </div>
              <form onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
                  <div className="p-6 space-y-5 bg-slate-50/50 max-h-[70vh] overflow-y-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">نوع خدمت</label>
                        <CustomSelect options={serviceTypeOptions} selected={selectedService} onChange={setSelectedService} placeholder="یک گزینه را انتخاب کنید" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">سطح</label>
                         <CustomSelect options={levelOptions} selected={selectedLevel} onChange={setSelectedLevel} placeholder="یک گزینه را انتخاب کنید" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="execDate" className="block text-sm font-medium text-slate-700 mb-1">تاریخ اجرا</label>
                        <input type="text" name="execDate" id="execDate" defaultValue={selectedDate || ''} required className="mt-1 focus:ring-2 focus:ring-red-400 focus:border-red-500 block w-full shadow-sm sm:text-sm border-slate-300 rounded-md py-2.5 px-3" />
                      </div>
                      <div>
                        <label htmlFor="execTime" className="block text-sm font-medium text-slate-700 mb-1">ساعت اجرا</label>
                        <input type="time" name="execTime" id="execTime" className="mt-1 focus:ring-2 focus:ring-red-400 focus:border-red-500 block w-full shadow-sm sm:text-sm border-slate-300 rounded-md py-2.5 px-3" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="amount" className="block text-sm font-medium text-slate-700 mb-1">مبلغ (ریال)</label>
                        <input type="number" name="amount" id="amount" className="mt-1 focus:ring-2 focus:ring-red-400 focus:border-red-500 block w-full shadow-sm sm:text-sm border-slate-300 rounded-md py-2.5 px-3" placeholder="مثال: 500000" />
                      </div>
                      <div>
                        <label htmlFor="duration" className="block text-sm font-medium text-slate-700 mb-1">مدت اجرا (ساعت)</label>
                        <input type="number" name="duration" id="duration" className="mt-1 focus:ring-2 focus:ring-red-400 focus:border-red-500 block w-full shadow-sm sm:text-sm border-slate-300 rounded-md py-2.5 px-3" placeholder="مثال: 8" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">بارگذاری مستندات</label>
                      <div onDragEnter={handleDragEnter} onDragLeave={handleDragLeave} onDragOver={handleDragOver} onDrop={handleDrop} className={`mt-1 flex justify-center px-6 pt-5 pb-6 border-2 ${isDragging ? 'border-red-500 bg-red-50' : 'border-slate-300'} border-dashed rounded-md transition-colors duration-300`}>
                        <div className="space-y-1 text-center">
                          <UploadCloudIcon className="mx-auto h-12 w-12 text-slate-400"/>
                          <div className="flex text-sm text-slate-600">
                            <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-red-600 hover:text-red-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-red-500 px-1">
                              <span>فایل خود را انتخاب کنید</span>
                              <input id="file-upload" name="file-upload" type="file" className="sr-only" />
                            </label>
                            <p className="pr-1">یا اینجا بکشید و رها کنید</p>
                          </div>
                          <p className="text-xs text-slate-500">PNG, JPG, PDF up to 10MB</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-slate-100 flex justify-end gap-3 rounded-b-lg">
                      <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-white border border-slate-300 rounded-md shadow-sm text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">انصراف</button>
                      <button type="submit" className="px-6 py-2 bg-red-600 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500">ذخیره</button>
                  </div>
              </form>
            </div>
        </div>
      )}
    </>
  );
}

// --- Sub-components for different views ---

function CalendarView({ onDayClick }) {
  const today = new Date();
  const todayJalali = toJalali(today.getFullYear(), today.getMonth() + 1, today.getDate());

  const [currentYear, setCurrentYear] = useState(todayJalali.jy);
  const [currentMonth, setCurrentMonth] = useState(todayJalali.jm);

  const goToNextMonth = () => {
    if (currentMonth === 12) { setCurrentMonth(1); setCurrentYear(currentYear + 1); } 
    else { setCurrentMonth(currentMonth + 1); }
  };

  const goToPrevMonth = () => {
    if (currentMonth === 1) { setCurrentMonth(12); setCurrentYear(currentYear - 1); }
    else { setCurrentMonth(currentMonth - 1); }
  };
  
  const daysInMonth = getDaysInJalaliMonth(currentYear, currentMonth);
  // This is a simplified calculation for the first day of the week.
  // For production, a reliable date library is recommended.
  let firstDayOfWeek = new Date(currentYear - 621, currentMonth - 1, 1).getDay();
  firstDayOfWeek = (firstDayOfWeek + 1) % 7; // Adjust for Saturday start

  return (
    <div>
        <header className="flex items-center justify-between mb-6 bg-white p-4 rounded-lg shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800">تقویم</h2>
            <div className="flex items-center gap-4">
                <button onClick={goToPrevMonth} className="p-2 rounded-full hover:bg-slate-100 transition-colors">
                    <ChevronRightIcon className="w-6 h-6 text-slate-500" />
                </button>
                <span className="text-lg font-semibold w-40 text-center text-slate-700">{JALALI_MONTHS[currentMonth - 1]} {currentYear}</span>
                <button onClick={goToNextMonth} className="p-2 rounded-full hover:bg-slate-100 transition-colors">
                    <ChevronLeftIcon className="w-6 h-6 text-slate-500" />
                </button>
            </div>
        </header>

        <div className="bg-white rounded-lg shadow-sm border border-slate-200">
            <div className="grid grid-cols-7 text-center font-semibold text-slate-600 border-b border-slate-200">
                {JALALI_DAYS_OF_WEEK.map(day => (
                    <div key={day} className="py-3 text-sm">{day}</div>
                ))}
            </div>
            <div className="grid grid-cols-7">
                {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                    <div key={`empty-${i}`} className="h-24 sm:h-32 border-l border-b border-slate-100"></div>
                ))}
                {Array.from({ length: daysInMonth }).map((_, day) => {
                    const dayNumber = day + 1;
                    const isToday = dayNumber === todayJalali.jd && currentMonth === todayJalali.jm && currentYear === todayJalali.jy;
                    const formattedDate = `${currentYear}/${String(currentMonth).padStart(2, '0')}/${String(dayNumber).padStart(2, '0')}`;

                    return (
                        <div key={dayNumber} className="relative h-24 sm:h-32 p-1 border-l border-b border-slate-100 group">
                            <button onClick={() => onDayClick(formattedDate)} className="w-full h-full text-right flex flex-col items-start justify-start hover:bg-red-50 rounded-md transition-colors duration-200 p-2">
                                <span className={`text-sm font-semibold ${isToday ? 'bg-red-600 text-white rounded-full flex items-center justify-center w-7 h-7' : 'text-slate-700 group-hover:text-red-600'}`}>
                                    {dayNumber}
                                </span>
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    </div>
  );
}

function ActivityListView({ activeFilter }) {
    const levelMap = {
        'national': 'ملی',
        'provincial': 'استانی',
        'branch': 'شعبه',
    };
    const filteredActivities = activeFilter === 'all' 
      ? volunteerActivities
      : volunteerActivities.filter(act => act.level === levelMap[activeFilter]);
      
    return (
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="min-w-full">
                    <thead className="bg-slate-100">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">ردیف</th>
                            <th scope="col" className="px-6 py-3 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">سطح</th>
                            <th scope="col" className="px-6 py-3 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">عنوان خدمت</th>
                            <th scope="col" className="px-6 py-3 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">تاریخ اجرا</th>
                            <th scope="col" className="px-6 py-3 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">امتیاز</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                        {filteredActivities.length > 0 ? filteredActivities.map((activity, index) => (
                            <tr key={activity.id} className="hover:bg-slate-50 transition-colors duration-200">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{index + 1}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{activity.level}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{activity.service}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{activity.date}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-emerald-600">{activity.points}</td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan="5" className="text-center py-10 text-slate-500">هیچ فعالیتی برای نمایش وجود ندارد.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}


// --- Reusable Custom Select Component ---
function CustomSelect({ options, selected, onChange, placeholder }) {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectRef.current && !selectRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option) => {
    onChange(option);
    setIsOpen(false);
  };

  return (
    <div className="relative mt-1" ref={selectRef}>
      <button type="button" onClick={() => setIsOpen(!isOpen)} className="relative w-full cursor-default rounded-md border border-slate-300 bg-white py-2.5 pl-10 pr-3 text-right shadow-sm focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-400 sm:text-sm">
        <span className={`block truncate ${selected ? 'text-slate-900' : 'text-slate-400'}`}>
            {selected ? selected.label : placeholder}
        </span>
        <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <ChevronDownIcon className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
        </span>
      </button>
      {isOpen && (
        <ul className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
          {options.map((option) => (
            <li key={option.value} onClick={() => handleSelect(option)} className="relative cursor-default select-none py-2 pr-10 pl-4 text-slate-900 hover:bg-red-600 hover:text-white transition-colors duration-150">
              <span className={`block truncate ${selected && selected.value === option.value ? 'font-semibold' : 'font-normal'}`}>{option.label}</span>
              {selected && selected.value === option.value && (
                <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-red-600 hover:text-white">
                  <CheckIcon className="h-5 w-5" aria-hidden="true" />
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

