'use client';

import { useState, useEffect } from 'react';

// --- کامپوننت‌های آیکون SVG ---
// برای خوانایی بهتر و استفاده آسان، آیکون‌ها به صورت کامپوننت تعریف شده‌اند
const WhatsAppIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01s-.521.074-.792.372c-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.871-.118.571-.355 1.016-.916 1.165-1.758.148-.842.148-1.558.11-1.687z" />
  </svg>
);

const TelegramIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 0a12 12 0 0 0-1.37 23.952c.437.019.864-.142 1.2-.422l1.638-1.238 2.882 1.765c.576.353 1.31.332 1.865-.054l4.52-3.158c1.322-.922 1.322-2.618 0-3.54l-19.46-13.56c-1.03-.72-2.37-.234-2.65.992l-.001.005L3.63 15.112l5.06 1.579 9.52-5.945c.56-.35 1.14.33  .58.68l-7.73 6.845-1.04 4.02 2.53-1.62z" />
    </svg>
);

const CopyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
    </svg>
);

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6L9 17l-5-5"></path>
    </svg>
);


// --- کامپوننت اصلی صفحه ---
export default function IntroductionPage() {
  const [referralLink, setReferralLink] = useState('');
  const [isCopied, setIsCopied] = useState(false);

  // این هوک فقط یک بار بعد از رندر شدن کامپوننت اجرا می‌شود
  // و یک لینک تصادفی برای کاربر ایجاد می‌کند
  useEffect(() => {
    const randomCode = Math.random().toString(36).substring(2, 12);
    setReferralLink(`https://helal-ahmar.ir/join?ref=${randomCode}`);
  }, []); // آرایه خالی به این معناست که فقط یک بار اجرا شود

  const handleCopyClick = () => {
    if (!referralLink) return;

    navigator.clipboard.writeText(referralLink)
      .then(() => {
        setIsCopied(true);
        // بعد از ۲ ثانیه، وضعیت دکمه به حالت اولیه برمی‌گردد
        setTimeout(() => {
          setIsCopied(false);
        }, 2000);
      })
      .catch(err => {
        console.error('خطا در کپی کردن لینک: ', err);
        // در اینجا می‌توانید یک پیام خطا به کاربر نمایش دهید
      });
  };
  
  // لینک‌های اشتراک‌گذاری برای شبکه‌های اجتماعی
  const shareLinks = {
    whatsapp: `https://api.whatsapp.com/send?text=سلام! می‌خواستم تو رو به فعالیت‌های داوطلبانه هلال احمر دعوت کنم. از طریق این لینک می‌تونی بیشتر了解 کنی و عضو بشی: ${referralLink}`,
    telegram: `https://t.me/share/url?url=${referralLink}&text=سلام! می‌خواستم تو رو به فعالیت‌های داوطلبانه هلال احمر دعوت کنم. از طریق این لینک می‌تونی بیشتر了解 کنی و عضو بشی.`,
  };

  return (
    <div dir="rtl" className="bg-slate-50 max-h-screen flex items-center justify-center p-4 font-[Vazirmatn,sans-serif]">
      <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10 border border-gray-100">
        
        {/* بخش بالایی کارت */}
        <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Red_Crescent.svg/1200px-Red_Crescent.svg.png" alt="لوگوی هلال احمر" className="h-16 w-16" />
            </div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            سفیر مهربانی هلال احمر شوید
          </h1>
          <p className="text-gray-600 mt-3 max-w-lg mx-auto">
            با دعوت از دوستانتان، زنجیره کمک‌رسانی را گسترش دهید. هر دعوت شما، گامی برای ساختن جامعه‌ای امن‌تر و مهربان‌تر است.
          </p>
        </div>

        {/* بخش اصلی: لینک و دکمه کپی */}
        <div className="space-y-4">
          <label htmlFor="referral-link" className="block text-sm font-medium text-gray-700 mb-2">
            لینک دعوت اختصاصی شما:
          </label>
          <div className="flex items-center gap-2">
            <input
              id="referral-link"
              type="text"
              value={referralLink}
              readOnly
              className="w-full px-4 py-3 text-left bg-gray-100 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-300 text-gray-700"
              dir="ltr"
            />
            <button
              onClick={handleCopyClick}
              disabled={isCopied}
              className={`flex items-center justify-center gap-2 shrink-0 px-4 py-3 rounded-lg font-semibold text-white transition-all duration-300 w-36
                ${isCopied 
                  ? 'bg-green-500' 
                  : 'bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500'
                }`}
            >
              {isCopied ? (
                <>
                  <CheckIcon />
                  <span>کپی شد</span>
                </>
              ) : (
                <>
                  <CopyIcon />
                  <span>کپی لینک</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* جداکننده و بخش اشتراک‌گذاری */}
        <div className="mt-8">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-2 text-gray-500">یا</span>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm font-medium text-gray-700 mb-4">
            این دعوت را مستقیماً به اشتراک بگذارید:
          </p>
          <div className="flex items-center justify-center gap-4">
            <a
              href={shareLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center justify-center gap-2 text-gray-600 hover:text-green-500 transition-colors"
            >
              <div className="w-14 h-14 flex items-center justify-center bg-gray-100 rounded-full group-hover:bg-green-100 transition-colors">
                 <WhatsAppIcon />
              </div>
              <span className="text-xs font-medium">واتس‌اپ</span>
            </a>
            <a
              href={shareLinks.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center justify-center gap-2 text-gray-600 hover:text-sky-500 transition-colors"
            >
               <div className="w-14 h-14 flex items-center justify-center bg-gray-100 rounded-full group-hover:bg-sky-100 transition-colors">
                 <TelegramIcon />
              </div>
              <span className="text-xs font-medium">تلگرام</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
