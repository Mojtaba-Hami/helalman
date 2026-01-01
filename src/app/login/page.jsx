'use client';

import React from 'react';

// You can install lucide-react by running: npm install lucide-react
// Or use any other icon library. For this example, we'll use SVG paths.
const icons = {
    user: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    lock: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
    shieldCheck: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>,
    shield: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>,
};


const RedCrescentLogo = () => (
    <svg className="w-20 h-20 mx-auto" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 10C27.909 10 10 27.909 10 50C10 72.091 27.909 90 50 90C72.091 90 90 72.091 90 50C90 27.909 72.091 10 50 10ZM70 55H55V70H45V55H30V45H45V30H55V45H70V55Z" fill="#E60028"/>
    </svg>
);

const LoginComponent = () => {
    
    const handleSmartGatewayLogin = () => {
        // Logic for smart gateway login
        alert('انتقال به درگاه هوشمند برای ورود...');
    };

    return (
        <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-2xl shadow-xl animate-fade-in">
            <div className="text-center">
                <h2 className="mt-4 text-3xl font-bold text-gray-900">ورود به حساب کاربری</h2>
                <p className="mt-2 text-sm text-gray-600">خوش آمدید!</p>
            </div>
            
            <form className="space-y-6" action="#" method="POST">
                <div className="relative">
                    <label htmlFor="username" className="sr-only">نام کاربری</label>
                    <input
                        id="username"
                        name="username"
                        type="text"
                        required
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500 transition"
                        placeholder="نام کاربری"
                    />
                     <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                        {icons.user}
                    </div>
                </div>

                <div className="relative">
                    <label htmlFor="password" className="sr-only">رمز عبور</label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        required
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500 transition"
                        placeholder="رمز عبور"
                    />
                     <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                        {icons.lock}
                    </div>
                </div>

                <div className="flex items-center gap-4">
                     <div className="w-2/5 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                        <span className="text-gray-500 font-bold text-xl tracking-widest" style={{fontFamily: 'monospace'}}>C4X7B</span>
                    </div>
                    <div className="relative w-3/5">
                        <label htmlFor="captcha" className="sr-only">کد امنیتی</label>
                        <input
                            id="captcha"
                            name="captcha"
                            type="text"
                            required
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500 transition"
                            placeholder="کد امنیتی"
                        />
                         <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                            {icons.shieldCheck}
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <a href="#" className="text-sm font-medium text-red-600 hover:underline">
                        رمز عبور خود را فراموش کرده‌اید؟
                    </a>
                </div>

                <div>
                    <button
                        type="submit"
                        className="w-full bg-red-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-red-700 transition-colors"
                    >
                        ورود
                    </button>
                </div>
            </form>
            
            <div className="flex items-center">
                <div className="flex-grow border-t border-gray-300"></div>
                <span className="flex-shrink mx-4 text-gray-500 text-sm">یا</span>
                <div className="flex-grow border-t border-gray-300"></div>
            </div>

             <button
                onClick={handleSmartGatewayLogin}
                className="w-full flex items-center justify-center gap-x-3 py-3 px-4 font-bold text-white bg-gray-700 rounded-lg hover:bg-gray-800 transition-colors"
            >
                {icons.shield}
                <span>ورود از طریق درگاه هوشمند</span>
            </button>
            
            <p className="text-sm text-center text-gray-600">
                هنوز ثبت‌نام نکرده‌اید؟{' '}
                <a href="/register" className="font-medium text-red-600 hover:underline">
                    ایجاد حساب کاربری
                </a>
            </p>
        </div>
    );
};


export default function LoginPage() {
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

            <LoginComponent />

        </div>
    );
}

