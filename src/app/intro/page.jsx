'use client';

import React, { useState, useEffect } from 'react';

// --- Icon Components ---
const IconChevronDown = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>;

// --- Icons for Duties Section ---
const DutyIcon = ({ children }) => <div className="flex-shrink-0 w-10 h-10 text-red-600">{children}</div>;
const IconLifeBuoy = () => <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="4.93" y1="4.93" x2="9.17" y2="9.17"/><line x1="14.83" y1="9.17" x2="19.07" y2="4.93"/><line x1="14.83" y1="14.83" x2="19.07" y2="19.07"/><line x1="4.93" y1="19.07" x2="9.17" y2="14.83"/></svg>;
const IconStethoscope = () => <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v5a2 2 0 0 0 2 2h3l1 1-1 1H5a2 2 0 0 0-2 2v2.5"/><path d="M10 6.5a2.5 2.5 0 0 1 5 0V17a7 7 0 0 0 7-7h-1a6 6 0 0 1-6 6V6.5"/><circle cx="6" cy="20" r="2"/><circle cx="18" cy="20" r="2"/></svg>;
const IconBookUser = () => <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v16H6.5a2.5 2.5 0 0 1 0-5H20"/><circle cx="12" cy="10" r="2"/><path d="M18 18c-3.07-2.14-3-3.5-3-5V6"/></svg>;
const IconPlane = () => <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>;
const IconWheelchair = () => <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 8a3 3 0 1 0-3-3 3 3 0 0 0 3 3z"/><path d="M11 18a7 7 0 1 0 0-14H4v11a2 2 0 0 0 2 2h3"/><path d="m14 20-3-4-4 2"/></svg>;
const IconShieldHeart = () => <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 15.5a2.5 2.5 0 0 0-3.5-3.5 2.5 2.5 0 0 0-3.4 3.5 2.5 2.5 0 0 0 3.4 3.5 2.5 2.5 0 0 0 3.5-3.5z"/></svg>;
const IconUsersRound = () => <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 16.5c-3.31 0-6-1.57-6-3.5s2.69-3.5 6-3.5 6 1.57 6 3.5-2.69 3.5-6 3.5zM2 13h2"/><path d="M20 13h2"/><path d="M17.5 19.5c2.5-1.5 4.5-4.5 4.5-8.5 0-4-2-7-4.5-8.5"/><path d="M6.5 19.5c-2.5-1.5-4.5-4.5-4.5-8.5 0-4 2-7 4.5-8.5"/><circle cx="10" cy="8.5" r="2.5"/><path d="M14.5 11.5c1.33 1 2.5 2.5 2.5 4.5V18h-10v-2c0-2 1.17-3.5 2.5-4.5"/></svg>;
const IconFlaskConical = () => <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 22h4"/><path d="M8.5 22a1.5 1.5 0 0 1-1.5-1.5v-2.28a1.5 1.5 0 0 1 .51-1.1L10 15H4a1 1 0 0 1 0-2h16a1 1 0 1 1 0 2h-6l2.49-2.62a1.5 1.5 0 0 1 .51-1.1V18a1.5 1.5 0 0 1-1.5 1.5h-1"/><path d="M8.5 2a1.5 1.5 0 0 1 1.5 1.5v3.28a1.5 1.5 0 0 1-.51 1.1L7 11h10l-2.49-2.62a1.5 1.5 0 0 1-.51-1.1V3.5A1.5 1.5 0 0 1 15.5 2h-7z"/></svg>;


// --- Main Page Component ---
export default function RedCrescentPage() {
    const [openAccordion, setOpenAccordion] = useState(null);

    useEffect(() => {
        const fontLink = document.createElement('link');
        fontLink.href = 'https://cdn.jsdelivr.net/gh/rastikerdar/yekan-bakh-web@v7.0.0/YekanBakh-font-face.css';
        fontLink.rel = 'stylesheet';
        document.head.appendChild(fontLink);
        return () => {
            document.head.removeChild(fontLink);
        };
    }, []);

    const handleAccordionToggle = (id) => {
        setOpenAccordion(openAccordion === id ? null : id);
    };

    const organizations = {
        rescue: {
            title: "سازمان امداد و نجات",
            content: "سازمان امداد و نجات با سیاست گذاری برای توسعه آگاهی‌های همگانی و ارائه خدمات امداد و نجات به آسیب‌دیدگان، نقش موثری در تسکین آلام بشری ایفا می‌کند. این سازمان با بهره‌گیری از تجهیزات کارآمد و منابع انسانی متخصص، در عرصه‌های ملی و بین‌المللی حضور فعال دارد.",
            details: "این سازمان با کسب آمادگی برای پاسخگویی به حوادث و سوانح تلاش دارد تا به موقع‌ترین، بهترین، موثرترین و فراگیرترین خدمات امداد و نجات را جهت کاهش اثرات و عوارض ناشی از آنها ارائه دهد.",
            values: ["نوع دوستی و حفظ کرامت انسان‌ها", "تکریم کارکنان و نیروهای داوطلب", "صداقت و فداکاری", "دانش محوری", "مسئولیت پذیری", "عدالت اجتماعی", "تعالی و پویایی", "شایسته سالاری", "تسکین آلام بشری"]
        },
        volunteers: {
            title: "سازمان داوطلبان",
            content: "سازمان داوطلبان بزرگترین شبکه داوطلبی برای ارائه خدمات انساندوستانه است که وظیفه دارد از ظرفیت توانمندان برای رفع نیاز نیازمندان بهره برد و آن‌ها را نسبت به مسائل اجتماعی و نیازهای همنوعان حساس نماید.",
            details: "این سازمان با تکیه بر اصول اشاعه و ترویج فرهنگ داوطلبی، شفافیت و پاسخگویی، توانسته همواره تصویر روشنی از فعالیت‌های خود ارائه دهد و به اذعان فدراسیون بین‌المللی، یکی از جمعیت‌های مقتدر در دنیا محسوب می‌شود."
        },
        youth: {
            title: "سازمان جوانان",
            content: "سازمان جوانان از کودکان ۴ ساله تا جوانان ۳۵ ساله دعوت می‌کند تا با عضویت در امور بشردوستانه مشارکت داشته باشند. این سازمان با هدف جذب، سازماندهی و آموزش، روحیه بشردوستی، ایثار و تعاون را در نسل جوان ترویج می‌کند.",
            details: "هم اکنون سازمان جوانان در کانون‌های غنچه‌های هلال، دانش آموزی، جوانان آزاد، طلاب، دانشجویی و روستایی در حال ترویج روحیه بشردوستی و سازگاری اجتماعی، یاریگر هلال احمر هستند."
        },
        medical: {
            title: "سازمان تدارکات پزشکی",
            content: "این سازمان با راهبری فعالیت‌های مرتبط با امور دارویی و تجهیزات پزشکی در راستای رفع نیازهای درمانی کشور و از طریق خودکفایی ملی در زمینه تولید مواد اولیه، دارو و تجهیزات پزشکی فعالیت می‌نماید.",
            details: "وظایف اصلی این سازمان شامل کمک به تأمین داروی مورد نیاز جامعه، تأمین مواد اولیه، ایجاد و توسعه واحدهای تولیدی و انجام فعالیت‌های تحقیقاتی-پژوهشی مرتبط می‌باشد."
        }
    };

    const duties = [
      { icon: <IconLifeBuoy/>, title: "خدمات امدادی", description: "ارائه خدمات امدادی در هنگام بروز حوادث و سوانح طبیعی مثل زلزله و سیل در داخل و خارج از کشور." },
      { icon: <IconStethoscope/>, title: "کمک‌های اولیه", description: "ارائه کمک های اولیه در حوادث غیر مترقبه به وسیله ی امدادگران." },
      { icon: <IconBookUser/>, title: "آمادگی و آموزش", description: "برنامه ریزی و اقدام در جهت آمادگی مقابله با حوادث و آموزش عمومی در این زمینه." },
      { icon: <IconPlane/>, title: "اعزام نیرو", description: "ارسال کمک و اعزام عوامل امدادی و درمانی به سایر کشورها در صورت لزوم." },
      { icon: <IconWheelchair/>, title: "توانبخشی و خدمات اجتماعی", description: "کمک به امر توانبخشی و ارائه خدمات اجتماعی جهت تسکین آلام آوارگان و پناهندگان." },
      { icon: <IconShieldHeart/>, title: "تسکین آلام بشری", description: "تلاش در جهت کمک به امر سلامت جامعه و دفاع از ارزشهای انسانی." },
      { icon: <IconUsersRound/>, title: "امور جوانان", description: "اداره امور جوانان جمعیت و توسعه مشارکت آنان در فعالیت‌های امدادی و عام المنفعه." },
      { icon: <IconFlaskConical/>, title: "تدارکات پزشکی", description: "کمک به تهیه دارو و وسایل و تجهیزات پزشکی مورد نیاز مراکز بهداشتی و درمانی." },
    ];

    return (
        <div className="bg-slate-50 min-h-screen text-slate-700" style={{ fontFamily: "'Yekan Bakh', sans-serif" }} dir="rtl">
            

            <main className="container mx-auto p-4 md:p-8">
                {/* Hero Section */}
                <section className="text-center py-12 md:py-20 px-4">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-red-600 mb-4 leading-tight">جمعیت هلال احمر جمهوری اسلامی ایران</h2>
                    <p className="text-lg md:text-xl text-slate-500 max-w-4xl mx-auto">
                        مؤسسه‌ای خیریه، غیرانتفاعی و مستقل برای تسکین آلام بشری، حمایت از زندگی و سلامت انسان‌ها و کوشش در جهت برقراری صلح پایدار میان ملت‌ها.
                    </p>
                </section>
                
                {/* About & Objectives Section */}
                 <section className="max-w-5xl mx-auto bg-white p-8 md:p-10 rounded-2xl border border-slate-200 mb-16">
                    <div className="grid md:grid-cols-2 gap-x-10 gap-y-8">
                        <div>
                            <h3 className="text-2xl font-bold text-slate-800 mb-3">تعریف جمعیت</h3>
                            <p className="text-slate-600 leading-relaxed">
                                جمعیت هلال احمر (شیر و خورشید سرخ سابق)، مؤسسه‌ای خیریه، غیر انتفاعی و دارای شخصیت حقوقی مستقل می‌باشد که به تعهدات بین‌المللی پایبند بوده و در راستای سیاست‌های دولت عمل می‌کند.
                            </p>
                        </div>
                        <div className="md:border-r md:border-slate-200 md:pr-10">
                            <h3 className="text-2xl font-bold text-slate-800 mb-3">اهداف جمعیت</h3>
                            <p className="text-slate-600 leading-relaxed">
                                تلاش برای تسکین آلام بشری، تأمین احترام انسان‌ها، کوشش برای برقراری دوستی و صلح پایدار میان ملت‌ها و حمایت از زندگی و سلامت انسان‌ها بدون هیچگونه تبعیض.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Duties Section */}
                <section className="mb-16">
                    <h2 className="text-3xl font-bold text-center text-slate-800 mb-10">وظایف اصلی جمعیت</h2>
                    <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
                        {duties.map(duty => (
                             <div key={duty.title} className="flex items-start gap-4">
                                <DutyIcon>{duty.icon}</DutyIcon>
                                <div>
                                    <h4 className="font-bold text-lg text-slate-800 mb-1">{duty.title}</h4>
                                    <p className="text-slate-500 text-sm leading-relaxed">{duty.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Organizations Section */}
                <section className="mb-16">
                    <h2 className="text-3xl font-bold text-center text-slate-800 mb-10">سازمان‌های زیرمجموعه</h2>
                    <div className="max-w-4xl mx-auto space-y-8">
                        {Object.values(organizations).map(org => (
                            <div key={org.title} className="bg-white rounded-xl p-6 md:p-8 border border-slate-200">
                                <h3 className="text-2xl font-bold text-slate-800 mb-3">{org.title}</h3>
                                <p className="text-slate-600 mb-4 leading-relaxed">{org.content}</p>
                                <p className="text-slate-500 italic text-sm bg-slate-50 p-4 rounded-md border border-slate-200">{org.details}</p>
                                {org.values && (
                                    <div className="mt-6">
                                        <h4 className="font-semibold text-slate-700 mb-3">ارزش‌های کلیدی:</h4>
                                        <ul className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-2">
                                            {org.values.map(value => (
                                                <li key={value} className="flex items-center gap-2 text-sm text-slate-600">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                                                    {value}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>

                {/* Accordion Section for Structure, Roles, etc. */}
                <section className="max-w-4xl mx-auto mb-16">
                     <div className="space-y-3">
                        {[{id: 1, title: 'جمعیت در زمان جنگ و ارتباط با سایر ارگان‌ها', content: <div className="p-5 border-t border-slate-200"><h4 className="font-bold mb-2">در زمان جنگ:</h4><p className="text-slate-600 mb-4">جمعیت و عوامل امدادی آن طبق مقررات ملی و بین‌المللی، بی‌طرفانه به کمک مجروحین، آسیب‌دیدگان، پناهندگان و اسرا شتافته و طرفین متخاصم مکلف به احترام و همکاری با جمعیت می‌باشند.</p><h4 className="font-bold mb-2">ارتباط با سایر ارگان‌ها:</h4><p className="text-slate-600">کلیه وزارتخانه‌ها، سازمان‌ها و شرکت‌های دولتی موظفند خصوصاً به هنگام بروز حوادث یا در زمان جنگ، در اجرای وظایف جمعیت، همکاری لازم را بنمایند.</p></div>},
                          {id: 2, title: 'ارکان و معاونت‌های جمعیت', content: <div className="p-5 border-t border-slate-200 grid md:grid-cols-2 gap-6"><div className="space-y-4"><div><h4 className="font-bold mb-2">ارکان جمعیت:</h4><ul className="list-disc list-inside space-y-1 text-slate-600 text-sm"><li><strong>کشور:</strong> مجمع عمومی، شورای عالی، رییس، دبیرکل، نمایندگی ولی فقیه، بازرسان.</li><li><strong>استان:</strong> مجمع استان، هیات مدیره، مدیر عامل، بازرسان، مسئول دفتر نمایندگی ولی فقیه.</li><li><strong>شهرستان:</strong> مجمع شهرستان، شورای اجرائی، ‌رییس شعبه، بازرسان.</li></ul></div></div><div className="space-y-4"><div><h4 className="font-bold mb-2">معاونت‌های زیرمجموعه:</h4><ul className="list-disc list-inside space-y-1 text-slate-600 text-sm"><li>توسعه منابع انسانی و پشتیبانی</li><li>حقوقی و امور مجلس</li><li>امور بین‌الملل</li><li>آموزش، پژوهش و فناوری</li><li>بهداشت، درمان و توانبخشی</li></ul></div></div></div>}
                        ].map(item => (
                            <div key={item.id} className="bg-white rounded-lg border border-slate-200 overflow-hidden transition-all duration-300">
                                <button onClick={() => handleAccordionToggle(item.id)} className="w-full flex justify-between items-center p-5 text-right font-semibold text-lg text-slate-800 hover:bg-slate-50">
                                    <span>{item.title}</span>
                                    <IconChevronDown className={`w-6 h-6 transition-transform duration-300 text-slate-500 ${openAccordion === item.id ? 'transform rotate-180 text-red-600' : ''}`} />
                                </button>
                                <div className={`transition-all duration-500 ease-in-out ${openAccordion === item.id ? 'max-h-[1000px]' : 'max-h-0'} overflow-hidden`}>
                                    {item.content}
                                </div>
                            </div>
                        ))}
                     </div>
                </section>
                
                {/* Membership Section */}
                <section id="membership" className="bg-red-600 text-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
                    <h2 className="text-3xl font-bold mb-4">به ما بپیوندید</h2>
                    <p className="max-w-2xl mx-auto mb-6 text-red-100">
                        هر کس از زن و مرد و کوچک و بزرگ، بدون ملاحظات سیاسی، مذهبی و نژادی، با رعایت اساسنامه و آیین‌نامه عضویت می‌تواند عضو جمعیت هلال احمر گردد و در این حرکت انسان‌دوستانه سهیم باشد.
                    </p>
                    <button className="bg-white text-red-600 font-bold px-8 py-3 rounded-lg hover:bg-red-50 transition-colors duration-300 text-lg shadow-md">
                        ثبت‌نام برای عضویت
                    </button>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-slate-800 text-white mt-16">
                <div className="container mx-auto p-6 text-center text-slate-400">
                    <p>&copy; ۱۴۰۳ - کلیه حقوق این سایت متعلق به جمعیت هلال احمر جمهوری اسلامی ایران است.</p>
                </div>
            </footer>
        </div>
    );
}


