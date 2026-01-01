'use client';

import React, { useState, useEffect } from 'react';

// --- Mock Data ---
// In a real application, you would fetch this data from an API.
const newsData = {
  'اخبار ستادی': [
    {
      id: 1,
      title: 'برگزاری جلسه شورای عالی جمعیت هلال احمر',
      date: '۱۸ شهریور ۱۴۰۴',
      shortDescription: 'جلسه شورای عالی با حضور ریاست جمعیت و اعضای شورا جهت بررسی برنامه‌های آتی برگزار گردید...',
      fullContent: 'در این جلسه که با حضور دکتر کریمی، ریاست جمعیت هلال احمر، و سایر اعضای شورای عالی برگزار شد، مهم‌ترین دستورکارهای شش ماهه دوم سال مورد بحث و تبادل نظر قرار گرفت. تاکید اصلی بر روی توسعه خدمات داوطلبانه و افزایش آمادگی در برابر حوادث طبیعی بود. همچنین گزارش عملکرد تیم‌های واکنش سریع در حوادث اخیر ارائه شد و از زحمات آن‌ها تقدیر به عمل آمد.',
      imageUrl: 'https://placehold.co/600x400/c21a22/ffffff?text=IRCS&font=yekanbakh',
      videoUrl: 'https://www.aparat.com/v/example', // Example video URL
    },
    {
      id: 2,
      title: 'امضای تفاهم‌نامه همکاری با سازمان محیط زیست',
      date: '۱۵ شهریور ۱۴۰۴',
      shortDescription: 'این تفاهم‌نامه با هدف افزایش همکاری‌های مشترک در زمینه حفاظت از محیط زیست و مدیریت بحران‌های زیست‌محیطی به امضا رسید...',
      fullContent: 'این تفاهم‌نامه که به امضای ریاست جمعیت هلال احمر و رئیس سازمان حفاظت از محیط زیست رسید، فصلی جدید از همکاری‌های بین دو نهاد را رقم می‌زند. از جمله محورهای این همکاری می‌توان به برگزاری دوره‌های آموزشی مشترک، ایجاد کارگروه‌های تخصصی و اجرای مانورهای آمادگی در برابر آلودگی‌های زیست‌محیطی اشاره کرد.',
      imageUrl: 'https://placehold.co/600x400/1a63c2/ffffff?text=Cooperation&font=yekanbakh',
    },
  ],
  'سلامت یار': [
     {
      id: 3,
      title: 'آغاز طرح ملی غربالگری فشار خون در خانه‌های هلال',
      date: '۲۰ مرداد ۱۴۰۴',
      shortDescription: 'داوطلبان سلامت‌یار در سراسر کشور آماده ارائه خدمات رایگان غربالگری و مشاوره فشار خون به هموطنان عزیز می‌باشند...',
      fullContent: 'طرح ملی غربالگری فشار خون با شعار "سلامت قلب، هدیه هلال" در بیش از ۵۰۰ خانه هلال در سراسر کشور آغاز شد. این طرح با هدف شناسایی بیماران مبتلا به فشار خون بالا و ارائه مشاوره‌های لازم جهت کنترل این بیماری خاموش، تا پایان شهریور ماه ادامه خواهد داشت.',
      imageUrl: 'https://placehold.co/600x400/16a34a/ffffff?text=Health&font=yekanbakh',
    },
  ],
  'افتخارات': [
    {
      id: 4,
      title: 'کسب مدال شجاعت توسط امدادگر ایرانی در فدراسیون بین‌المللی',
      date: '۱۰ شهریور ۱۴۰۴',
      shortDescription: 'امدادگر داوطلب جمعیت هلال احمر ایران، موفق به کسب مدال معتبر "هانری داویسون" از فدراسیون بین‌المللی صلیب سرخ و هلال احمر شد...',
      fullContent: 'آقای رضا احمدی، امدادگر با سابقه جمعیت هلال احمر استان آذربایجان شرقی، به دلیل شجاعت و فداکاری بی‌نظیر در عملیات نجات سیل‌زدگان، موفق به دریافت این مدال ارزشمند شد. این مدال هر دو سال یکبار به افراد برجسته در فعالیت‌های بشردوستانه اهدا می‌شود.',
      imageUrl: 'https://placehold.co/600x400/f59e0b/ffffff?text=Honor&font=yekanbakh',
    }
  ],
  'آموزش': [
     {
      id: 5,
      title: 'دوره آنلاین کمک‌های اولیه برای عموم مردم',
      date: '۱ شهریور ۱۴۰۴',
      shortDescription: 'ثبت‌نام دوره جدید آموزش آنلاین کمک‌های اولیه از طریق وب‌سایت رسمی آموزش جمعیت هلال احمر آغاز شد...',
      fullContent: 'این دوره آموزشی به صورت کاملا رایگان و در بستر آنلاین برگزار می‌شود و شرکت‌کنندگان پس از گذراندن آزمون نهایی، گواهینامه معتبر دریافت خواهند کرد. سرفصل‌های این دوره شامل مباحث پایه احیای قلبی-ریوی، کنترل خونریزی‌ها، و برخورد با سوختگی‌ها می‌باشد.',
      imageUrl: 'https://placehold.co/600x400/4f46e5/ffffff?text=Training&font=yekanbakh',
    }
  ],
  'استان ها-حوادث': [],
  'ویژه ها': [],
  'خبر روز': [],
  'انتشارات': [],
  'انتصابات': [],
  'اخبار فوری': [],
  'گزارش خدمت': [],
};

// --- Helper Components ---

// Icon: Calendar
const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 ml-1 text-gray-500">
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
    <line x1="16" x2="16" y1="2" y2="6" />
    <line x1="8" x2="8" y1="2" y2="6" />
    <line x1="3" x2="21" y1="10" y2="10" />
  </svg>
);

// Icon: Arrow Left (for RTL 'Read More')
const ArrowLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mr-2">
    <line x1="19" x2="5" y1="12" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

// Icon: Arrow Right (for RTL 'Back')
const ArrowRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 ml-2">
        <line x1="5" x2="19" y1="12" y2="12"/>
        <polyline points="12 5 19 12 12 19"/>
    </svg>
);


// --- Main Components ---

// News Card Component
const NewsCard = ({ newsItem, onReadMore }) => (
  <div 
    className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col"
    onClick={() => onReadMore(newsItem)}
    role="button"
    tabIndex="0"
    onKeyPress={(e) => e.key === 'Enter' && onReadMore(newsItem)}
  >
    <div className="relative">
      <img className="w-full h-48 object-cover" src={newsItem.imageUrl} alt={newsItem.title} />
      <div className="absolute top-0 right-0 bg-red-700 text-white text-xs font-bold px-3 py-1 m-3 rounded-full">جدید</div>
    </div>
    <div className="p-6 flex flex-col flex-grow">
      <h3 className="text-lg font-bold text-gray-800 mb-2 leading-relaxed">{newsItem.title}</h3>
      <div className="flex items-center text-sm text-gray-500 mb-4">
        <CalendarIcon />
        <span>{newsItem.date}</span>
      </div>
      <p className="text-gray-600 text-sm flex-grow">{newsItem.shortDescription}</p>
      <div className="mt-6">
        <span className="inline-flex items-center font-semibold text-red-600 hover:text-red-800 transition-colors">
          بیشتر بخوانید
          <ArrowLeftIcon />
        </span>
      </div>
    </div>
  </div>
);

// Single News Page Component
const SingleNewsPage = ({ newsItem, onBack }) => (
  <div className="max-w-4xl mx-auto animate-fade-in">
    <button 
      onClick={onBack}
      className="inline-flex items-center mb-6 text-gray-700 hover:text-black font-semibold transition-colors"
    >
      <ArrowRightIcon />
      بازگشت به لیست اخبار
    </button>
    <article className="bg-white rounded-2xl shadow-lg overflow-hidden">
      <img className="w-full h-64 md:h-96 object-cover" src={newsItem.imageUrl} alt={newsItem.title} />
      <div className="p-6 md:p-10">
        <h1 className="text-2xl md:text-4xl font-black text-gray-900 mb-4 leading-tight">{newsItem.title}</h1>
        <div className="flex items-center text-base text-gray-500 mb-8">
          <CalendarIcon />
          <span>{newsItem.date}</span>
        </div>
        <div className="prose prose-lg max-w-none text-gray-700 leading-loose">
          <p>{newsItem.fullContent}</p>
        </div>
        {newsItem.videoUrl && (
          <div className="mt-10">
            <h2 className="text-xl font-bold text-gray-800 mb-4 border-r-4 border-red-600 pr-4">ویدیوی مرتبط</h2>
            <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-md">
              {/* In a real app, use a proper video player. This is a placeholder for demonstration */}
               <iframe 
                className="w-full h-full"
                src={newsItem.videoUrl.replace("watch?v=", "embed/")} 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
          </div>
        )}
      </div>
    </article>
  </div>
);

// Main App Component
export default function NewsPage() {
  const tabs = Object.keys(newsData);
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [selectedNews, setSelectedNews] = useState(null);

  // Add Yekan Bakh font and custom styles to the document head
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      @import url('https://cdn.font.ir/css/YekanBakh:100,200,300,400,500,600,700,800,900,bold,extrabold,heavy,extraheavy,black.css');
      body {
        font-family: 'Yekan Bakh', sans-serif;
      }
      .prose { line-height: 2.2; }
      @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
      }
      .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
      }
      /* Simple aspect ratio plugin for Tailwind */
      .aspect-w-16 { position: relative; padding-bottom: 56.25%; }
      .aspect-h-9 { height: 0; }
      .aspect-w-16 > * { position: absolute; top: 0; left: 0; width: 100%; height: 100%; }
      /* Custom scrollbar hiding */
      .no-scrollbar::-webkit-scrollbar { display: none; }
      .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    `;
    document.head.appendChild(style);
    
    // Set document direction to RTL
    document.documentElement.dir = 'rtl';
    document.documentElement.lang = 'fa';

    // Cleanup on unmount
    return () => {
      document.head.removeChild(style);
      document.documentElement.dir = '';
      document.documentElement.lang = '';
    };
  }, []);
  
  const handleReadMore = (news) => {
    setSelectedNews(news);
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setSelectedNews(null);
  };

  return (
    <div className="bg-gray-50 min-h-screen text-gray-900">
     

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {selectedNews ? (
          <SingleNewsPage newsItem={selectedNews} onBack={handleBack} />
        ) : (
          <div className="animate-fade-in">
            {/* Tabs Navigation */}
            <div className="mb-10">
                <div className="overflow-x-auto no-scrollbar">
                  <nav className="inline-flex space-x-2 space-x-reverse p-2 bg-gray-100 rounded-xl" aria-label="Tabs">
                    {tabs.map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`${
                          activeTab === tab
                            ? 'bg-red-700 text-white shadow'
                            : 'text-gray-600 hover:bg-white'
                        } whitespace-nowrap py-2.5 px-6 rounded-xl font-semibold text-sm transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-gray-100`}
                      >
                        {tab}
                      </button>
                    ))}
                  </nav>
                </div>
            </div>

            {/* News Grid */}
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {newsData[activeTab].length > 0 ? (
                newsData[activeTab].map((item) => (
                  <NewsCard key={item.id} newsItem={item} onReadMore={handleReadMore} />
                ))
              ) : (
                <div className="col-span-full text-center py-16 bg-white rounded-lg shadow-sm">
                  <p className="text-gray-500">در حال حاضر خبری در این دسته وجود ندارد.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
       <footer className="bg-gray-800 text-white mt-12">
            <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 text-center">
                <p>&copy; ۱۴۰۴ - تمامی حقوق برای جمعیت هلال احمر جمهوری اسلامی ایران محفوظ است.</p>
            </div>
       </footer>
    </div>
  );
}


