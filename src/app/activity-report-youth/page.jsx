'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';




// --- Icon Components (Inline SVG for better performance and no dependencies) ---
const StarIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

const TargetIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="10"></circle>
    <circle cx="12" cy="12" r="6"></circle>
    <circle cx="12" cy="12" r="2"></circle>
  </svg>
);

const BookOpenIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
  </svg>
);

const CheckCircleIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const PlusIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <line x1="12" y1="5" x2="12" y2="19"></line>
        <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
);

const CalendarIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="16" y1="2" x2="16" y2="6"></line>
        <line x1="8" y1="2" x2="8" y2="6"></line>
        <line x1="3" y1="10" x2="21" y2="10"></line>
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


// --- Mock Data ---
const volunteerActivities = [
  { id: 1, level: 'شعبه', service: 'پایگاه واکسیناسیون کرونا', date: '۱۴۰۲/۰۵/۱۱', points: 15 },
  { id: 2, level: 'استانی', service: 'طرح ناظران سلامت', date: '۱۴۰۱/۱۲/۰۳', points: 25 },
  { id: 3, level: 'ملی', service: 'پست راهنمای مسافرین نوروزی', date: '۱۴۰۱/۰۱/۰۸', points: 40 },
  { id: 4, level: 'شعبه', service: 'توزیع بسته‌های معیشتی', date: '۱۴۰۰/۱۰/۲۲', points: 10 },
];

const completedCourses = [
  { code: 'C-101', title: 'کمک‌های اولیه', hours: 22, startDate: '۱۴۰۱/۰۲/۰۱', endDate: '۱۴۰۱/۰۲/۱۵', certDate: '۱۴۰۱/۰۳/۰۱' },
  { code: 'C-205', title: 'مهارت‌های داوطلبی', hours: 16, startDate: '۱۴۰۰/۱۱/۱۰', endDate: '۱۴۰۰/۱۱/۲۴', certDate: '۱۴۰۰/۱۲/۰۵' },
];

const membershipHistory = [
  { id: 1, amount: '۵۰,۰۰۰ تومان', date: '۱۴۰۲/۰۱/۰۱', trackingCode: 'IR-1402-987654' },
  { id: 2, amount: '۵۰,۰۰۰ تومان', date: '۱۴۰۱/۰۱/۰۱', trackingCode: 'IR-1401-543210' },
];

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

// --- Main Page Component ---
export default function PartnershipPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [openAccordion, setOpenAccordion] = useState('activities');
  const [selectedService, setSelectedService] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState(null);

  const handleDragEnter = (e) => {
    e.preventDefault(); e.stopPropagation(); setIsDragging(true);
  };
  const handleDragLeave = (e) => {
    e.preventDefault(); e.stopPropagation(); setIsDragging(false);
  };
  const handleDragOver = (e) => {
    e.preventDefault(); e.stopPropagation();
  };
  const handleDrop = (e) => {
    e.preventDefault(); e.stopPropagation(); setIsDragging(false);
    const files = [...e.dataTransfer.files];
    console.log("Files dropped:", files);
  };

  const toggleAccordion = (id) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  return (
    <>
      <div dir="rtl" className="bg-slate-50 min-h-screen p-4 sm:p-6 lg:p-8 font-yekan text-slate-800">
        <div className="max-w-7xl mx-auto">
          
          <header className="mb-10">
            <h1 className="text-4xl font-extrabold text-slate-900">کارنامه فعالیت داوطلب</h1>
            <p className="text-slate-500 mt-2 text-lg">خوش آمدید! در این بخش می‌توانید سوابق و امتیازات خود را مشاهده کنید.</p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <StatCard title="مجموع امتیازات" value="320" icon={<StarIcon className="w-8 h-8 text-yellow-500" />} color="yellow" />
            <StatCard title="امتیاز لازم برای فعال شدن" value="400" icon={<TargetIcon className="w-8 h-8 text-sky-500" />} color="sky" />
            <StatCard title="دوره‌های گذرانده شده" value="2" icon={<BookOpenIcon className="w-8 h-8 text-emerald-500" />} color="emerald" />
            <StatCard title="وضعیت" value="فعال" icon={<CheckCircleIcon className="w-8 h-8 text-teal-500" />} color="teal" />
          </div>

          <div className="mb-8 flex items-center gap-4">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg shadow-lg hover:shadow-xl hover:from-red-700 hover:to-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all duration-300 transform hover:-translate-y-0.5">
              <PlusIcon className="w-6 h-6" />
              <span className="font-semibold text-base">ثبت فعالیت جدید</span>
            </button>
            <Link href="/partnership/calendar"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-lg shadow-sm hover:shadow-lg hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all duration-300 transform hover:-translate-y-0.5">
              <CalendarIcon className="w-6 h-6" />
              <span className="font-semibold text-base">تقویم فعالیت‌ها</span>
            </Link>
          </div>

          {/* Accordion Section */}
          <div className="bg-white rounded-lg shadow-sm border border-slate-200/80">
            {/* Accordion Item 1 */}
            <AccordionItem
              id="activities"
              title="لیست فعالیت‌های داوطلب"
              isOpen={openAccordion === 'activities'}
              toggle={() => toggleAccordion('activities')}
            >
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
                    {volunteerActivities.map((activity, index) => (
                      <tr key={activity.id} className="hover:bg-slate-50 transition-colors duration-200">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{index + 1}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{activity.level}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{activity.service}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{activity.date}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-emerald-600">{activity.points}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </AccordionItem>
            
            {/* Accordion Item 2 */}
            <AccordionItem
              id="courses"
              title="لیست دوره‌های گذرانده شده"
              isOpen={openAccordion === 'courses'}
              toggle={() => toggleAccordion('courses')}
            >
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-slate-100">
                    <tr>
                      <th className="px-6 py-3 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">کد دوره</th>
                      <th className="px-6 py-3 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">عنوان دوره</th>
                      <th className="px-6 py-3 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">ساعت</th>
                      <th className="px-6 py-3 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">شروع</th>
                      <th className="px-6 py-3 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">پایان</th>
                      <th className="px-6 py-3 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">اخذ مدرک</th>
                      <th className="px-6 py-3 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">جزئیات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {completedCourses.map(course => (
                      <tr key={course.code} className="even:bg-slate-50/70 hover:bg-sky-50 transition-colors duration-200">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 font-mono">{course.code}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{course.title}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{course.hours}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{course.startDate}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{course.endDate}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{course.certDate}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <a href="#" className="font-semibold text-sky-600 hover:text-sky-800">مشاهده</a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </AccordionItem>

            {/* Accordion Item 3 */}
            <AccordionItem
              id="membership"
              title="سابقه عضویت"
              isOpen={openAccordion === 'membership'}
              toggle={() => toggleAccordion('membership')}
            >
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-slate-100">
                    <tr>
                      <th className="px-6 py-3 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">ردیف</th>
                      <th className="px-6 py-3 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">مبلغ</th>
                      <th className="px-6 py-3 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">تاریخ پرداخت</th>
                      <th className="px-6 py-3 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">کد پیگیری</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {membershipHistory.map((item, index) => (
                      <tr key={item.id} className="even:bg-slate-50/70 hover:bg-sky-50 transition-colors duration-200">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{index + 1}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{item.amount}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{item.date}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 font-mono tracking-wider">{item.trackingCode}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </AccordionItem>
          </div>
        </div>
        
        {isModalOpen && (
          <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center transition-opacity duration-300 animate-fade-in" onClick={() => setIsModalOpen(false)}>
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl m-4 transform transition-all duration-300 animate-slide-up" onClick={e => e.stopPropagation()}>
              <div className="p-6 border-b border-slate-200">
                <h3 className="text-xl font-bold text-slate-800">فرم ثبت فعالیت جدید</h3>
              </div>
              <div className="p-6 space-y-5 bg-slate-50/50">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">نوع خدمت</label>
                    <CustomSelect
                      options={serviceTypeOptions}
                      selected={selectedService}
                      onChange={setSelectedService}
                      placeholder="یک گزینه را انتخاب کنید"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">سطح</label>
                     <CustomSelect
                        options={levelOptions}
                        selected={selectedLevel}
                        onChange={setSelectedLevel}
                        placeholder="یک گزینه را انتخاب کنید"
                     />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="execDate" className="block text-sm font-medium text-slate-700 mb-1">تاریخ اجرا</label>
                    <input
                      type="text"
                      name="execDate"
                      id="execDate"
                      placeholder="مثال: ۱۴۰۳/۰۶/۲۰"
                      className="mt-1 focus:ring-2 focus:ring-red-400 focus:border-red-500 block w-full shadow-sm sm:text-sm border-slate-300 rounded-md py-2.5 px-3"
                    />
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
            </div>
          </div>
        )}
      </div>
    </>
  );
}

// --- Reusable Sub-components ---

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
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [selectRef]);


  const handleSelect = (option) => {
    onChange(option);
    setIsOpen(false);
  };

  return (
    <div className="relative mt-1" ref={selectRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-full cursor-default rounded-md border border-slate-300 bg-white py-2.5 pl-10 pr-3 text-right shadow-sm focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-400 sm:text-sm"
      >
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
            <li
              key={option.value}
              onClick={() => handleSelect(option)}
              className="relative cursor-default select-none py-2 pr-10 pl-4 text-slate-900 hover:bg-red-600 hover:text-white transition-colors duration-150"
            >
              <span className={`block truncate ${selected && selected.value === option.value ? 'font-semibold' : 'font-normal'}`}>
                {option.label}
              </span>
               {selected && selected.value === option.value ? (
                <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-red-600 hover:text-white">
                  <CheckIcon className="h-5 w-5" aria-hidden="true" />
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
    const colorClasses = {
        yellow: 'border-t-yellow-400',
        sky: 'border-t-sky-400',
        emerald: 'border-t-emerald-400',
        teal: 'border-t-teal-400',
    };

    const iconContainerColor = {
        yellow: 'bg-yellow-100 text-yellow-600',
        sky: 'bg-sky-100 text-sky-600',
        emerald: 'bg-emerald-100 text-emerald-600',
        teal: 'bg-teal-100 text-teal-600',
    }

    return (
        <div className={`bg-white p-5 rounded-lg shadow-sm border-t-4 ${colorClasses[color] || 'border-t-slate-400'} transition-all duration-300 hover:shadow-lg hover:-translate-y-1`}>
            <div className="flex items-center gap-4">
                 <div className={`flex-shrink-0 flex items-center justify-center h-14 w-14 rounded-full ${iconContainerColor[color]}`}>
                    {icon}
                </div>
                <div>
                    <dt className="text-sm font-medium text-slate-500 truncate">{title}</dt>
                    <dd className="mt-1 text-2xl font-bold text-slate-900">{value}</dd>
                </div>
            </div>
        </div>
    );
}

function AccordionItem({ title, children, isOpen, toggle }) {
  return (
    <div className="border-b last:border-b-0 border-slate-200">
      <h2>
        <button
          type="button"
          onClick={toggle}
          className="flex items-center justify-between w-full p-5 font-bold text-lg text-slate-800 hover:bg-slate-50 transition-colors duration-200"
          aria-expanded={isOpen}
        >
          <span>{title}</span>
          <ChevronDownIcon className={`w-6 h-6 text-slate-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      </h2>
      <div
        className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <div className="p-5 pt-0">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

