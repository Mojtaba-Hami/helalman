import React from 'react';
import { contactData } from '@/data/contactData';
import ContactCard from '@/components/contact/ContactCard';


export const metadata = {
  title: "تماس با ما - هلال احمر جمهوری اسلامی ایران",
  description: "راه‌های ارتباطی با بخش‌های مختلف جمعیت هلال احمر جمهوری اسلامی ایران",
  keywords: "تماس، هلال احمر، شماره تماس، آدرس، ارتباط",
};

export default function ContactPage() {
  return (
    <>
       
        <div dir="rtl" className="bg-gradient-to-br from-red-50 via-gray-50 to-red-100 min-h-screen text-gray-800">
            <div className="container mx-auto px-4 py-16 sm:py-24">
                
                <header className="text-center mb-16">
                    <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-900 mb-4 tracking-tight">
                       تماس با هلال احمر
                    </h1>
                    <p className="max-w-3xl mx-auto text-lg text-gray-600">
                       راه‌های ارتباطی با بخش‌های مختلف جمعیت هلال احمر. ما همیشه آماده پاسخگویی به شما هستیم.
                    </p>
                </header>

                <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {contactData.map(contact => (
                        <ContactCard key={contact.id} name={contact.name} iconName={contact.icon} details={contact.details} />
                    ))}
                </main>
                
                <footer className="text-center mt-20 text-gray-500">
                    <p>&copy; ۱۴۰۳ - تمامی حقوق برای جمعیت هلال احمر جمهوری اسلامی ایران محفوظ است.</p>
                </footer>

            </div>
        </div>
    </>
  );
}

