'use client';

import React, { useState, useEffect, useRef } from 'react';

// You can install lucide-react by running: npm install lucide-react
// Or use any other icon library. For this example, we'll use SVG paths.
const icons = {
    user: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    phone: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
    edit: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>,
    shield: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>,
    chevronDown: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>,
};

// --- Mock Data for Provinces and Cities of Iran ---
const iranProvinces = {
  "تهران": ["تهران", "شهریار", "اسلامشهر", "قدس", "ملارد", "ورامین"],
  "اصفهان": ["اصفهان", "کاشان", "خمینی شهر", "نجف آباد", "شاهین شهر"],
  "فارس": ["شیراز", "کازرون", "جهرم", "مرودشت", "فسا"],
  "خراسان رضوی": ["مشهد", "سبزوار", "نیشابور", "تربت حیدریه", "قوچان"],
  "آذربایجان شرقی": ["تبریز", "مراغه", "مرند", "اهر", "میانه"],
  "مازندران": ["ساری", "بابل", "آمل", "قائم شهر", "بهشهر", "چالوس"],
  "خوزستان": ["اهواز", "دزفول", "آبادان", "خرمشهر", "اندیمشک"],
  "کرمان": ["کرمان", "سیرجان", "رفسنجان", "جیرفت", "بم"],
  "یزد": ["یزد", "میبد", "اردکان", "بافق"],
};

// --- Custom Select Component ---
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

    const handleSelect = (option) => {
        onChange({ target: { name, value: option.value } });
        setIsOpen(false);
    };

    return (
        <div ref={selectRef} className="relative w-full">
            <button
                type="button"
                disabled={disabled}
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full flex items-center justify-between text-right px-4 py-3 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500 transition bg-white disabled:bg-gray-100 disabled:cursor-not-allowed`}
            >
                <span className={selectedOption ? 'text-gray-800' : 'text-gray-500'}>
                    {selectedOption ? selectedOption.label : placeholder}
                </span>
                <span className={`transform transition-transform duration-200 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
                    {icons.chevronDown}
                </span>
            </button>
            {isOpen && !disabled && (
                <ul className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-auto animate-fade-in-fast">
                    {options.map(option => (
                        <li
                            key={option.value}
                            onClick={() => handleSelect(option)}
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


const RedCrescentLogo = () => (
    <svg className="w-20 h-20 mx-auto" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 10C27.909 10 10 27.909 10 50C10 72.091 27.909 90 50 90C72.091 90 90 72.091 90 50C90 27.909 72.091 10 50 10ZM70 55H55V70H45V55H30V45H45V30H55V45H70V55Z" fill="#E60028"/>
    </svg>
);

const Step1 = ({ formData, setFormData, nextStep }) => {
    const [dob, setDob] = useState({ year: '', month: '', day: '' });
    
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleDatePartChange = (e) => {
        const { name, value } = e.target;
        const newDob = { ...dob, [name]: value };
        setDob(newDob);

        if (newDob.year && newDob.month && newDob.day) {
            const formattedDate = `${newDob.year}/${String(newDob.month).padStart(2, '0')}/${String(newDob.day).padStart(2, '0')}`;
            setFormData(prev => ({ ...prev, dob: formattedDate }));
        } else {
            setFormData(prev => ({ ...prev, dob: '' }));
        }
    };

    // Simple validation
    const canProceed = formData.registrant && formData.nationality && formData.nationalId?.length === 10 && formData.mobile?.length === 11 && formData.dob;
    
    const jalaliMonths = [
        "فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور",
        "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"
    ];
    
    const years = Array.from({ length: (1403 - 1320) + 1 }, (_, i) => 1403 - i);
    const days = Array.from({ length: 31 }, (_, i) => i + 1);

    const dayOptions = days.map(d => ({ value: d, label: d }));
    const monthOptions = jalaliMonths.map((m, i) => ({ value: i + 1, label: m }));
    const yearOptions = years.map(y => ({ value: y, label: y }));

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">ثبت‌نام کننده:</label>
                <div className="grid grid-cols-2 gap-3">
                    {['خودم', 'ولی'].map(option => (
                        <label key={option} className={`flex items-center justify-center p-3 border rounded-lg cursor-pointer transition-all ${formData.registrant === option ? 'bg-red-50 border-red-500 text-red-600' : 'border-gray-300 hover:border-gray-400'}`}>
                            <input type="radio" name="registrant" value={option} checked={formData.registrant === option} onChange={handleChange} className="hidden" />
                            <span className="text-sm font-semibold">{option}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">تابعیت:</label>
                <div className="grid grid-cols-2 gap-3">
                    {['ایرانی', 'خارجی'].map(option => (
                        <label key={option} className={`flex items-center justify-center p-3 border rounded-lg cursor-pointer transition-all ${formData.nationality === option ? 'bg-red-50 border-red-500 text-red-600' : 'border-gray-300 hover:border-gray-400'}`}>
                            <input type="radio" name="nationality" value={option} checked={formData.nationality === option} onChange={handleChange} className="hidden" />
                            <span className="text-sm font-semibold">{option}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="relative">
                <label htmlFor="nationalId" className="sr-only">کد ملی</label>
                <input
                    id="nationalId"
                    name="nationalId"
                    type="text"
                    maxLength="10"
                    value={formData.nationalId || ''}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500 transition"
                    placeholder="کد ملی"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                   {icons.user}
                </div>
            </div>

            <div className="relative">
                <label htmlFor="mobile" className="sr-only">شماره همراه</label>
                <input
                    id="mobile"
                    name="mobile"
                    type="tel"
                    maxLength="11"
                    value={formData.mobile || ''}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500 transition"
                    placeholder="شماره همراه (مثال: 09123456789)"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    {icons.phone}
                </div>
            </div>
            
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">تاریخ تولد:</label>
                <div className="grid grid-cols-3 gap-3">
                    <CustomSelect name="day" value={dob.day} onChange={handleDatePartChange} options={dayOptions} placeholder="روز" />
                    <CustomSelect name="month" value={dob.month} onChange={handleDatePartChange} options={monthOptions} placeholder="ماه" />
                    <CustomSelect name="year" value={dob.year} onChange={handleDatePartChange} options={yearOptions} placeholder="سال" />
                </div>
            </div>


            <button
                onClick={nextStep}
                disabled={!canProceed}
                className="w-full bg-red-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-red-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
                ادامه
            </button>
        </div>
    );
};

const Step2 = ({ formData, setFormData, nextStep, prevStep }) => {
    const [otp, setOtp] = useState(['', '', '', '']);
    const [timer, setTimer] = useState(60);

    useEffect(() => {
        if (timer > 0) {
            const countdown = setTimeout(() => setTimer(timer - 1), 1000);
            return () => clearTimeout(countdown);
        }
    }, [timer]);

    const handleOtpChange = (e, index) => {
        const value = e.target.value;
        if (/^[0-9]$/.test(value) || value === "") {
            const newOtp = [...otp];
            newOtp[index] = value;
            setOtp(newOtp);

            // Move to next input
            if (value && index < 3) {
                document.getElementById(`otp-${index + 1}`).focus();
            }
        }
    };
    
    const handleBackspace = (e, index) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            document.getElementById(`otp-${index - 1}`).focus();
        }
    };

    const resetTimer = () => setTimer(60);
    const fullOtp = otp.join('');
    const canProceed = fullOtp.length === 4;

    return (
        <div className="space-y-6 text-center animate-fade-in">
            <h3 className="text-xl font-semibold text-gray-800">اعتبارسنجی</h3>
            <p className="text-gray-600">
                کد ۴ رقمی ارسال شده به شماره
                <span className="font-semibold text-gray-800 mx-1">{formData.mobile}</span>
                را وارد کنید.
            </p>

            <div className="flex justify-center gap-3" dir="ltr">
                {otp.map((digit, index) => (
                    <input
                        key={index}
                        id={`otp-${index}`}
                        type="tel"
                        maxLength="1"
                        value={digit}
                        onChange={(e) => handleOtpChange(e, index)}
                        onKeyDown={(e) => handleBackspace(e, index)}
                        className="w-14 h-14 text-center text-2xl font-bold border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
                    />
                ))}
            </div>

            <div className="text-sm text-gray-500">
                {timer > 0 ? (
                    <span>ارسال مجدد کد تا {timer} ثانیه دیگر</span>
                ) : (
                    <button onClick={resetTimer} className="text-red-600 hover:underline font-semibold">
                        ارسال مجدد کد
                    </button>
                )}
            </div>
            
            <button onClick={prevStep} className="text-sm text-gray-600 hover:text-red-600 flex items-center justify-center w-full">
                <span className="ml-1">ویرایش شماره همراه</span>
                {icons.edit}
            </button>

            <button
                onClick={nextStep}
                disabled={!canProceed}
                className="w-full bg-red-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-red-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
                تایید و ادامه
            </button>
        </div>
    );
};

const Step3 = ({ formData, setFormData, prevStep, handleSubmit }) => {
    const [cities, setCities] = useState([]);

    const handleProvinceChange = (e) => {
        const {name, value} = e.target;
        const province = value;
        setFormData(prev => ({ ...prev, province, city: '' })); // Reset city on province change
        setCities(iranProvinces[province] || []);
    };
    
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const canProceed = formData.firstName && formData.lastName && formData.fatherName && formData.province && formData.city;
    
    const provinceOptions = Object.keys(iranProvinces).map(p => ({ value: p, label: p }));
    const cityOptions = cities.map(c => ({ value: c, label: c }));

    return (
        <div className="space-y-6 animate-fade-in">
            <h3 className="text-xl font-semibold text-gray-800 text-center mb-4">اطلاعات فردی</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" name="firstName" placeholder="نام" value={formData.firstName || ''} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500 transition" />
                <input type="text" name="lastName" placeholder="نام خانوادگی" value={formData.lastName || ''} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500 transition" />
            </div>
            <input type="text" name="fatherName" placeholder="نام پدر" value={formData.fatherName || ''} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500 transition" />
            
            <CustomSelect name="province" value={formData.province} onChange={handleProvinceChange} options={provinceOptions} placeholder="استان محل فعالیت" />
            <CustomSelect name="city" value={formData.city} onChange={handleChange} options={cityOptions} placeholder="شهرستان محل فعالیت" disabled={!formData.province} />
            
            <div className="flex gap-4 pt-4">
                <button
                    onClick={prevStep}
                    className="w-1/3 bg-gray-200 text-gray-800 font-bold py-3 px-4 rounded-lg hover:bg-gray-300 transition-colors"
                >
                    بازگشت
                </button>
                <button
                    onClick={handleSubmit}
                    disabled={!canProceed}
                    className="w-2/3 bg-red-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-red-700 transition-colors disabled:bg-gray-400"
                >
                    ثبت نام نهایی
                </button>
            </div>
        </div>
    );
};

const RegisterComponent = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        registrant: 'خودم',
        nationality: 'ایرانی'
    });

    const nextStep = () => setStep(prev => prev + 1);
    const prevStep = () => setStep(prev => prev - 1);
    const handleSubmit = () => {
        // Handle final form submission logic here
        console.log("Final form data:", formData);
        alert('ثبت‌نام شما با موفقیت انجام شد!');
        // Ideally, you would redirect to the login page here.
        // For example: window.location.href = '/auth/login';
    };
    
    const handleSmartGatewayRegister = () => {
        // Logic for smart gateway registration
        alert('انتقال به درگاه هوشمند برای ثبت‌نام...');
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return <Step1 formData={formData} setFormData={setFormData} nextStep={nextStep} />;
            case 2:
                return <Step2 formData={formData} setFormData={setFormData} nextStep={nextStep} prevStep={prevStep} />;
            case 3:
                return <Step3 formData={formData} setFormData={setFormData} prevStep={prevStep} handleSubmit={handleSubmit} />;
            default:
                return <Step1 formData={formData} setFormData={setFormData} nextStep={nextStep} />;
        }
    };

    return (
        <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-2xl shadow-xl">
             <div className="text-center">
                <h2 className="mt-4 text-3xl font-bold text-gray-900">ایجاد حساب کاربری</h2>
                <p className="mt-2 text-sm text-gray-600">به خانواده هلال احمر بپیوندید</p>
            </div>
            
            {/* Stepper */}
            <div className="flex items-center justify-center space-x-4 space-x-reverse">
                {[1, 2, 3].map(s => (
                    <React.Fragment key={s}>
                        <div className={`flex items-center justify-center w-10 h-10 rounded-full transition-all ${step >= s ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                            {s}
                        </div>
                        {s < 3 && <div className={`h-1 w-12 transition-all ${step > s ? 'bg-red-600' : 'bg-gray-200'}`}></div>}
                    </React.Fragment>
                ))}
            </div>
            
            <div className="pt-4">
              {renderStep()}
            </div>
            
            <div className="flex items-center">
                <div className="flex-grow border-t border-gray-300"></div>
                <span className="flex-shrink mx-4 text-gray-500 text-sm">یا</span>
                <div className="flex-grow border-t border-gray-300"></div>
            </div>

            <button
                onClick={handleSmartGatewayRegister}
                className="w-full flex items-center justify-center gap-x-3 py-3 px-4 font-bold text-white bg-gray-700 rounded-lg hover:bg-gray-800 transition-colors"
            >
                {icons.shield}
                <span>ثبت‌نام از طریق درگاه هوشمند</span>
            </button>
            
            <p className="text-sm text-center text-gray-600">
                حساب کاربری دارید؟{' '}
                <a href="/login" className="font-medium text-red-600 hover:underline">
                    وارد شوید
                </a>
            </p>
        </div>
    );
};

export default function RegisterPage() {
    return (
        <div dir="rtl" className="bg-gray-50 min-h-screen flex flex-col items-center justify-center p-4 font-sans">
            <style jsx global>{`
                @import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800&display=swap');
                .font-sans { font-family: 'Vazirmatn', sans-serif; }
                .animate-fade-in {
                    animation: fadeIn 0.5s ease-in-out;
                }
                .animate-fade-in-fast {
                    animation: fadeIn 0.2s ease-in-out;
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
            
            <div className="mb-8 text-center">
                 <RedCrescentLogo />
                 <h1 className="text-2xl font-bold text-gray-800 mt-4">سازمان جوانان هلال احمر جمهوری اسلامی ایران</h1>
            </div>
            
            <RegisterComponent />

        </div>
    );
}
