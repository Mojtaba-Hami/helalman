import { ShieldCheckIcon, CalendarIcon, ClockIcon } from '@heroicons/react/24/outline';

// Mock Data: در یک پروژه واقعی این اطلاعات از یک API دریافت می‌شود
const operationsData = [
  {
    id: 1,
    imageUrl: 'https://images.unsplash.com/photo-1572093233342-654b1a4a4b43?q=80&w=1974&auto=format&fit=crop',
    title: 'عملیات امداد و نجات در سیل استان گلستان',
    description: 'تیم‌های امدادی به مناطق سیل‌زده اعزام شدند و بیش از ۲۰۰ خانوار را اسکان اضطراری دادند. عملیات شامل توزیع اقلام زیستی و ارائه خدمات درمانی بود.',
    date: '۱۴ شهریور ۱۴۰۴',
    time: '۱۴:۳۰',
  },
  {
    id: 2,
    imageUrl: 'https://images.unsplash.com/photo-1616091093720-d4a36e52033c?q=80&w=2070&auto=format&fit=crop',
    title: 'پوشش امدادی زلزله‌زدگان خوی',
    description: 'ارزیابی مناطق آسیب‌دیده و برپایی اردوگاه‌های اسکان موقت برای زلزله‌زدگان. تیم‌های سگ‌های زنده‌یاب (آنست) در منطقه حضور فعال داشتند.',
    date: '۱۲ مرداد ۱۴۰۴',
    time: '۰۳:۴۵',
  },
  {
    id: 3,
    imageUrl: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=1932&auto=format&fit=crop',
    title: 'طرح امداد و نجات نوروزی در محورهای مواصلاتی',
    description: 'استقرار پایگاه‌های سیار امدادی در جاده‌های پرتردد کشور جهت ارائه خدمات فوری به مصدومان حوادث جاده‌ای و مسافران نوروزی.',
    date: '۲۸ اسفند ۱۴۰۳',
    time: '۰۸:۰۰',
  },
    {
    id: 4,
    imageUrl: 'https://images.unsplash.com/photo-1599045118108-bf2e8a15e45a?q=80&w=2070&auto=format&fit=crop',
    title: 'عملیات اطفاء حریق در جنگل‌های زاگرس',
    description: 'همکاری با سازمان محیط زیست و منابع طبیعی برای مهار آتش‌سوزی گسترده. تیم‌های واکنش سریع هلال احمر به منطقه اعزام شدند.',
    date: '۰۵ تیر ۱۴۰۴',
    time: '۱۸:۱۰',
  },
];

export default function OperationsPage() {
  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            {/* بخش لوگو و عنوان */}
            <div className="flex items-center mb-4 md:mb-0">
              <img src="/img/logo.png" alt="لوگو سازمان امداد و نجات" className="h-16 w-16 ml-4" />
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-gray-800">
                  گزارش آخرین خدمات و مأموریت‌ها
                </h1>
                <p className="text-sm text-gray-600">سازمان امداد و نجات جمعیت هلال احمر</p>
              </div>
            </div>

            {/* بخش شماره ملی */}
            <div className="text-center">
                <div className="bg-red-600 text-white rounded-lg px-6 py-3 shadow-lg">
                    <p className="font-semibold text-lg">شماره ملی امداد و نجات</p>
                    <p className="text-4xl font-extrabold tracking-wider">۱۱۲</p>
                </div>
            </div>
          </div>
        </div>
      </header>
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* بخش فایل صوتی */}
        <section className="mb-12 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">آخرین گزارش صوتی از مرکز فرماندهی عملیات:</h2>
          <audio controls className="w-full">
            {/* آدرس فایل صوتی خود را اینجا قرار دهید */}
            <source src="/path/to/your/audio.mp3" type="audio/mpeg" />
            مرورگر شما از پخش فایل صوتی پشتیبانی نمی‌کند.
          </audio>
        </section>

        {/* بخش کارت‌های عملیات */}
        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {operationsData.map((op) => (
              <div key={op.id} className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out border border-gray-100 group">
                <div className="relative">
                  <img src={op.imageUrl} alt={op.title} className="w-full h-56 object-cover" />
                  <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-colors duration-300"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{op.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">{op.description}</p>
                  
                  <div className="border-t border-gray-200 pt-4 flex items-center justify-between text-sm text-gray-500">
                     <div className="flex items-center">
                        <CalendarIcon className="h-5 w-5 ml-2 text-red-500"/>
                        <span>{op.date}</span>
                     </div>
                     <div className="flex items-center">
                        <ClockIcon className="h-5 w-5 ml-2 text-red-500"/>
                        <span>{op.time}</span>
                     </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}