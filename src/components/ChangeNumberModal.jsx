import React, { useState, useRef, useEffect } from 'react';

/* توجه: برای استفاده از فونت 'یکان بخ'، ابتدا باید آن را در پروژه خود بارگذاری کنید.
  می‌توانید فایل‌های فونت را به پروژه اضافه کرده و از طریق CSS وارد کنید، یا از CDN استفاده نمایید.
  سپس در فایل tailwind.config.js آن را به خانواده فونت‌های خود اضافه کنید.
  fontFamily: {
    sans: ['Yekan Bakh', 'sans-serif'],
  }
*/

// --- Icon Components ---
const PhoneIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
    </svg>
);

const ShieldCheckIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path>
    </svg>
);

const XIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);


export const EditPhoneModal = ({ isOpen, onClose }) => {
    const [step, setStep] = useState(1); // 1 for phone number, 2 for OTP
    const [phoneNumber, setPhoneNumber] = useState('');
    const [otp, setOtp] = useState(new Array(5).fill(""));
    const [timer, setTimer] = useState(60);
    const [isResendDisabled, setIsResendDisabled] = useState(true);

    const otpInputs = useRef([]);

    useEffect(() => {
        let interval;
        if (step === 2 && timer > 0) {
            interval = setInterval(() => {
                setTimer((prevTimer) => prevTimer - 1);
            }, 1000);
        } else if (timer === 0) {
            setIsResendDisabled(false);
        }
        return () => clearInterval(interval);
    }, [step, timer]);


    if (!isOpen) return null;

    const handlePhoneSubmit = (e) => {
        e.preventDefault();
        if (/^09\d{9}$/.test(phoneNumber)) {
            console.log("Sending OTP to:", phoneNumber);
            setStep(2);
            setTimer(60); 
            setIsResendDisabled(true);
        } else {
            // A better alternative to alert
            const phoneInput = e.target.querySelector('input');
            phoneInput.classList.add('border-red-500', 'animate-shake');
            setTimeout(() => {
                 phoneInput.classList.remove('border-red-500', 'animate-shake');
            }, 600)
        }
    };

    const handleOtpChange = (element, index) => {
        if (isNaN(element.value)) return false;
        setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
        if (element.nextSibling && element.value) {
            element.nextSibling.focus();
        }
    };
    
    const handleKeyDown = (e, index) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            otpInputs.current[index - 1].focus();
        }
    };

    const handleOtpSubmit = (e) => {
        e.preventDefault();
        const enteredOtp = otp.join("");
        console.log("Verifying OTP:", enteredOtp);
        if (enteredOtp === "12345") { // Example OTP
             alert("شماره همراه با موفقیت تایید شد!"); // In a real app, use a success toast/message
             closeModal();
        } else {
            // A better alternative to alert
            otpInputs.current.forEach(input => {
                if(input) {
                    input.classList.add('border-red-500', 'animate-shake');
                }
            });
            setTimeout(() => {
                 otpInputs.current.forEach(input => {
                    if(input) {
                        input.classList.remove('border-red-500', 'animate-shake');
                    }
                });
            }, 600);
        }
    };
    
    const handleResendOtp = () => {
        if (!isResendDisabled) {
            console.log("Resending OTP to:", phoneNumber);
            setTimer(60);
            setIsResendDisabled(true);
        }
    };

    const closeModal = () => {
        setStep(1);
        setPhoneNumber('');
        setOtp(new Array(5).fill(""));
        onClose();
    };
    
    const goBackToPhoneInput = () => {
        setStep(1);
        setOtp(new Array(5).fill(""));
    };

    return (
        <div 
            className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50 transition-opacity duration-300 font-['Yekan_Bakh']"
            onClick={closeModal}
        >
            <div 
                className="bg-gray-50 rounded-2xl shadow-xl w-full max-w-md mx-auto overflow-hidden transform transition-all duration-300 scale-95 opacity-0 animate-scale-in"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="relative p-8">
                     <button onClick={closeModal} className="absolute top-4 left-4 text-gray-400 hover:text-gray-600 transition-colors">
                        <XIcon className="w-6 h-6" />
                    </button>
                    {step === 1 && (
                        <div className="text-center animate-fade-in">
                            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 mb-5 ring-4 ring-white">
                                <PhoneIcon className="h-8 w-8 text-red-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">ویرایش شماره همراه</h2>
                            <p className="text-gray-600 mb-8">شماره همراه جدید خود را وارد کنید.</p>
                            <form onSubmit={handlePhoneSubmit}>
                                <input
                                    type="tel"
                                    dir="ltr"
                                    value={phoneNumber}
                                    onChange={(e) => setPhoneNumber(e.target.value)}
                                    className="w-full px-4 py-3 text-lg text-center tracking-widest bg-white border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition"
                                    placeholder="0912 345 6789"
                                    maxLength="11"
                                />
                                <button type="submit" className="w-full bg-gradient-to-br from-red-600 to-[#e5252d] text-white font-bold py-3 px-6 rounded-lg mt-6 shadow-lg hover:shadow-red-500/50 hover:brightness-110 transition-all duration-300 transform hover:-translate-y-1">
                                    ارسال کد تایید
                                </button>
                            </form>
                        </div>
                    )}

                    {step === 2 && (
                         <div className="text-center animate-fade-in">
                            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 mb-5 ring-4 ring-white">
                               <ShieldCheckIcon className="h-8 w-8 text-red-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">کد تایید را وارد کنید</h2>
                            <p className="text-gray-600 mb-2">
                                کد ۵ رقمی ارسال شده به شماره
                                <b className="font-semibold text-gray-800 mx-1" dir="ltr">{phoneNumber}</b>
                                را وارد کنید
                            </p>
                            <button onClick={goBackToPhoneInput} className="text-sm text-red-600 hover:underline font-medium mb-6">ویرایش شماره</button>
                            
                            <form onSubmit={handleOtpSubmit}>
                                <div className="flex justify-center gap-2 md:gap-3 my-6" dir="ltr">
                                    {otp.map((data, index) => (
                                        <input
                                            key={index}
                                            type="text"
                                            maxLength="1"
                                            className="otp-input w-12 h-14 md:w-14 md:h-16 text-2xl md:text-3xl text-center font-bold bg-white border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition-transform transform focus:scale-110"
                                            value={data}
                                            onChange={(e) => handleOtpChange(e.target, index)}
                                            onKeyDown={(e) => handleKeyDown(e, index)}
                                            onFocus={(e) => e.target.select()}
                                            ref={el => otpInputs.current[index] = el}
                                        />
                                    ))}
                                </div>
                                <div className="text-gray-600 mt-6 mb-4 h-6">
                                    {isResendDisabled ? (
                                        <span>ارسال مجدد کد تا {timer} ثانیه دیگر</span>
                                    ) : (
                                        <button type="button" onClick={handleResendOtp} className="font-semibold text-red-600 hover:underline transition">
                                            ارسال مجدد کد
                                        </button>
                                    )}
                                </div>
                                <button type="submit" className="w-full bg-gradient-to-br from-red-600 to-[#e5252d] text-white font-bold py-3 px-6 rounded-lg mt-4 shadow-lg hover:shadow-red-500/50 hover:brightness-110 transition-all duration-300 transform hover:-translate-y-1">
                                    تایید و ثبت نهایی
                                </button>
                            </form>
                        </div>
                    )}
                </div>
            </div>
            <style jsx>{`
                .otp-input {
                    caret-color: #e5252d;
                }
                @keyframes scale-in {
                    from { transform: scale(0.95); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
                .animate-scale-in {
                    animation: scale-in 0.3s cubic-bezier(0.165, 0.84, 0.44, 1) forwards;
                }
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fade-in 0.4s ease-out forwards;
                }
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
                    20%, 40%, 60%, 80% { transform: translateX(5px); }
                }
                .animate-shake {
                    animation: shake 0.6s ease-in-out;
                }
            `}</style>
        </div>
    );
};


// --- Example Usage Component ---
export default function MyPageWithModal() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 font-['Yekan_Bakh']">
            <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-gradient-to-br from-red-600 to-[#e5252d] text-white font-bold py-3 px-8 rounded-xl shadow-lg hover:shadow-red-500/50 transition-all duration-300 transform hover:-translate-y-1 text-lg"
            >
                ویرایش شماره همراه
            </button>

            <EditPhoneModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
            />
        </div>
    )
}


