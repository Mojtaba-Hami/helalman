import React from 'react';

// This is a React Server Component for a Next.js App Router project.
// It defines the Terms and Conditions page for the Red Crescent Society.

export default function TermsAndConditionsPage() {
  return (
    // The main container sets the background color, minimum height, font, and layout.
    // `dir="rtl"` ensures the page is rendered correctly for the Persian language (Right-to-Left).
    <div dir="rtl" className="bg-slate-50 min-h-screen font-['Vazirmatn'] flex items-center justify-center p-4 sm:p-6 lg:p-8">
      
      {/* The <head> tag is used here to import the 'Vazirmatn' Google Font for better Persian typography.
          Next.js will handle deduplicating head tags. */}
      <div>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;700&display=swap" rel="stylesheet" />
      </div>

      {/* The main content is wrapped in a card with padding, rounded corners, and a shadow for a modern look. */}
      <main className="bg-white rounded-2xl shadow-lg max-w-3xl w-full p-8 md:p-12 space-y-8">
        
        {/* Header section containing the logo and page titles. */}
        <div className="text-center space-y-4">
          
          {/* Red Crescent Logo SVG. Using an inline SVG is efficient and scalable. */}
          <div className="flex justify-center items-center">
             <svg className="w-20 h-20 text-red-600" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
             </svg>
          </div>
          
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">
            قوانین و مقررات عضویت داوطلبانه
          </h1>
          <p className="text-slate-500 text-base sm:text-lg">
            تعهدنامه عضویت در جمعیت هلال احمر جمهوری اسلامی ایران
          </p>
        </div>

        {/* A simple horizontal line to visually separate the header from the content. */}
        <div className="border-t border-gray-200"></div>

        {/* The main body of the terms and conditions text. */}
        {/* The text is broken into paragraphs for improved readability. */}
        <div className="text-gray-700 text-base sm:text-lg leading-relaxed text-justify space-y-4">
          <p>
            اینجانب با آگاهی کامل و در کمال صحت و سلامت جسمی و روانی، با اراده و اختیار کامل و بدون هیچگونه چشم‌داشتی، درخواست عضویت داوطلبانه در جمعیت هلال احمر را دارم.
          </p>
          <p>
            ضمن پذیرش و اذعان به <strong className="font-semibold text-gray-900">اصول هفتگانه نهضت بین‌المللی صلیب سرخ و هلال احمر</strong> (انسانیت، بی‌غرضی، بی‌طرفی، استقلال، خدمات داوطلبانه، یگانگی و جهان‌شمولی) و اهداف چهارگانه آن، التزام کامل خود را به رعایت مفاد قانون اساسنامه و سایر مقررات جمعیت هلال احمر اعلام می‌دارم.
          </p>
          <p>
            متعهد می‌گردم که تمامی تلاش و مساعی خود را در راستای تعالی جایگاه این جمعیت عام‌المنفعه به کار گرفته و از هیچ کوششی در جهت انجام مأموریت‌های محوله این جمعیت دریغ ننمایم. همچنین، در رعایت ارزش‌های اخلاقی و انسانی، حفظ و نگهداری اقلام هویتی و تجهیزات تحویلی، و محرمانگی اطلاعات در دسترس، کوشا خواهم بود.
          </p>
          <p>
            می‌پذیرم که هر زمان به تشخیص جمعیت هلال احمر، رفتار و گفتاری برخلاف این اصول از اینجانب سر زد و یا ادامه فعالیت برای من میسر نبود، عضویت اینجانب لغو گردد و هیچ‌گونه اعتراضی نخواهم داشت.
          </p>
        </div>

      </main>
    </div>
  );
}

