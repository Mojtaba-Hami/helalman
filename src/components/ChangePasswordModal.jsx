'use client';

import React, { useState, useEffect, useRef } from 'react';


// The Modal Component itself
 export const ChangePasswordModal = ({ isOpen, onClose }) => {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    
    const modalRef = useRef(null);
    const firstInputRef = useRef(null);

    // Effect for handling keyboard events (like Escape key)
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        if (isOpen) {
            window.addEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'hidden';
            // Focus the first input field when modal opens
            setTimeout(() => firstInputRef.current?.focus(), 100);
        } else {
            document.body.style.overflow = 'auto';
        }

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'auto';
        };
    }, [isOpen, onClose]);
    
    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            // In a real app, you would show an error message here.
            console.error("New passwords do not match!");
            alert("رمز عبور جدید و تکرار آن یکسان نیستند.");
            return;
        }
        // TODO: Add your API call logic here to change the password
        console.log({
            currentPassword,
            newPassword
        });
        alert("رمز عبور با موفقیت تغییر یافت (شبیه‌سازی).");
        onClose(); // Close modal on successful submission
    };

    if (!isOpen) {
        return null;
    }

    return (
        <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 transition-opacity duration-300"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
        >
            <div
                ref={modalRef}
                dir="rtl"
                className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-auto z-10 overflow-hidden transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale"
                style={{ animationFillMode: 'forwards' }}
            >
                <div className="p-8">
                    {/* Modal Header */}
                    <div className="flex justify-between items-start mb-6">
                        <div className="text-right">
                            <h2 id="modal-title" className="text-2xl font-bold text-gray-800">تغییر رمز عبور</h2>
                            <p className="text-sm text-gray-500 mt-1">برای افزایش امنیت، رمز عبور خود را تغییر دهید.</p>
                        </div>
                        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors duration-200" aria-label="بستن مودال">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                    </div>
                    
                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Current Password */}
                        <div className="relative">
                            <label htmlFor="current_password" className="block text-sm font-medium text-gray-700 mb-1 text-right">رمز عبور فعلی</label>
                            <input
                                ref={firstInputRef}
                                type="password"
                                id="current_password"
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition-shadow"
                                placeholder="رمز فعلی خود را وارد کنید"
                                required
                            />
                        </div>
                        
                        {/* New Password */}
                        <div className="relative">
                            <label htmlFor="new_password" className="block text-sm font-medium text-gray-700 mb-1 text-right">رمز عبور جدید</label>
                            <input
                                type="password"
                                id="new_password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition-shadow"
                                placeholder="حداقل ۸ کاراکتر"
                                required
                                minLength="8"
                            />
                        </div>
                        
                        {/* Confirm New Password */}
                        <div className="relative">
                            <label htmlFor="confirm_password" className="block text-sm font-medium text-gray-700 mb-1 text-right">تکرار رمز عبور جدید</label>
                            <input
                                type="password"
                                id="confirm_password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition-shadow"
                                placeholder="رمز جدید را تکرار کنید"
                                required
                            />
                        </div>

                        {/* Action Buttons */}
                        <div className="pt-4 flex flex-col sm:flex-row-reverse items-center gap-3">
                            <button type="submit" className="w-full px-6 py-3 bg-red-600 text-white font-bold rounded-lg shadow-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-75 transition-all duration-300 transform hover:scale-105">
                                ذخیره تغییرات
                            </button>
                            <button type="button" onClick={onClose} className="w-full px-6 py-3 bg-gray-100 text-gray-700 font-bold rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-300 transition-colors duration-300">
                                انصراف
                            </button>
                        </div>
                    </form>
                </div>
            </div>
            <style jsx>{`
                @keyframes fade-in-scale {
                    from {
                        transform: scale(0.95);
                        opacity: 0;
                    }
                    to {
                        transform: scale(1);
                        opacity: 1;
                    }
                }
                .animate-fade-in-scale {
                    animation: fade-in-scale 0.3s cubic-bezier(0.16, 1, 0.3, 1);
                }
            `}</style>
        </div>
    );
};

