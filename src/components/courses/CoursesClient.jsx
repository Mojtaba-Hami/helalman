"use client";
import React, { useState, useMemo, useRef } from 'react';
import CourseCard from './CourseCard';
import { courseCategories, courseTabs } from '@/data/coursesData';

// Helper Components & Icons
const Icon = ({ path, className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" clipRule="evenodd" d={path} />
  </svg>
);

const BackIcon = () => <Icon className="w-5 h-5" path="M13.293 6.293 7.586 12l5.707 5.707 1.414-1.414L10.414 12l4.293-4.293z"/>;
const ChevronLeftIcon = () => <Icon className="w-5 h-5" path="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12l4.58-4.59z" />
const PlayIcon = () => <Icon className="w-6 h-6 mr-2" path="M8 5v14l11-7z"/>
const ClockIcon = () => <Icon className="w-5 h-5 text-gray-400" path="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm1-13h-2v6h6v-2h-4V7z" />;
const UserIcon = () => <Icon className="w-5 h-5 text-gray-400" path="M12 2a5 5 0 1 0 5 5 5 5 0 0 0-5-5zm0 8a3 3 0 1 1 3-3 3 3 0 0 1-3 3zm9 11v-1a7 7 0 0 0-7-7h-4a7 7 0 0 0-7 7v1h2v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1z" />;
const LevelIcon = () => <Icon className="w-5 h-5 text-gray-400" path="M3 19h18v2H3zm1-6h16v2H4zm-1-6h18v2H3zm1-6h16v2H4z" />;
const FormatIcon = () => <Icon className="w-5 h-5 text-gray-400" path="M4 6h2v12H4zm14 0h2v12h-2zm-5-4h2v20h-2zm-4 4h2v12h-2z" />;

// Course Row/Slider Component
const CourseRow = ({ title, courses, onSelect, onLikeToggle, onViewAll }) => {
    const scrollRef = useRef(null);

    const scroll = (direction) => {
        const { current } = scrollRef;
        if (current) {
            const scrollAmount = current.offsetWidth * 0.9;
            current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <div className="mb-12">
            <div className="flex justify-between items-center mb-4 px-2">
                <h2 className="text-2xl font-black text-gray-800">{title}</h2>
                <button 
                    onClick={() => onViewAll(title)} 
                    className="text-red-600 font-bold flex items-center gap-1 hover:text-red-800 transition-colors"
                >
                    <span>مشاهده همه</span>
                    <ChevronLeftIcon />
                </button>
            </div>
            <div className="relative group">
                <div ref={scrollRef} className="flex overflow-x-auto !space-x-8 space-x-reverse py-4 px-2 scrollbar-hide">
                    {courses.map(course => (
                        <div key={course.id} className="w-80 flex-shrink-0">
                           <CourseCard course={course} onSelect={onSelect} onLikeToggle={onLikeToggle} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// Course List Page
const CourseListPage = ({ courses, onSelectCourse, onLikeToggle }) => {
  const [activeTab, setActiveTab] = useState('all');
  const [fullViewCategory, setFullViewCategory] = useState(null);

  const filteredCourses = useMemo(() => {
    if (activeTab === 'all') return courses;
    if (activeTab === 'completed') return courses.filter(c => c.isCompleted);
    if (activeTab === 'favorites') return courses.filter(c => c.isLiked);
    return courses.filter(c => c.type === activeTab);
  }, [activeTab, courses]);

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    setFullViewCategory(null);
  };

  const renderContent = () => {
    if (fullViewCategory) {
        const categoryCourses = courses.filter(c => c.category === fullViewCategory);
        return (
            <div>
                <div className="flex items-center gap-4 mb-8">
                    <button onClick={() => setFullViewCategory(null)} className="flex items-center gap-2 text-gray-600 hover:text-red-600 font-bold transition-colors group">
                        <BackIcon className="w-6 h-6 transform transition-transform group-hover:-translate-x-1 rotate-180"/>
                        <span>بازگشت</span>
                    </button>
                    <h2 className="text-3xl font-black text-gray-800">{fullViewCategory}</h2>
                </div>
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categoryCourses.map(course => (
                      <CourseCard key={course.id} course={course} onSelect={onSelectCourse} onLikeToggle={onLikeToggle} />
                    ))}
                </div>
            </div>
        );
    }
    
    if (activeTab === 'all') {
        return (
            <div>
                {courseCategories.map(category => {
                    const categoryCourses = courses.filter(c => c.category === category.title);
                    if (categoryCourses.length === 0) return null;
                    return (
                        <CourseRow 
                            key={category.id} 
                            title={category.title} 
                            courses={categoryCourses}
                            onSelect={onSelectCourse}
                            onLikeToggle={onLikeToggle}
                            onViewAll={setFullViewCategory}
                        />
                    );
                })}
            </div>
        );
    }

    return (
      <>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map(course => (
              <CourseCard key={course.id} course={course} onSelect={onSelectCourse} onLikeToggle={onLikeToggle} />
            ))}
        </div>
        {filteredCourses.length === 0 && (
              <div className="col-span-full text-center py-20 bg-white rounded-2xl shadow-sm">
                  <p className="text-gray-500 text-xl font-semibold">در این دسته‌بندی، دوره‌ای برای نمایش وجود ندارد.</p>
              </div>
            )}
      </>
    );
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-black text-gray-900 sm:text-5xl tracking-tight">مرکز آموزش داوطلبان</h1>
        <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto">دانش، مهارت و آمادگی خود را برای خدمت به جامعه در بحران‌ها افزایش دهید.</p>
      </header>
      
      <div className="mb-10 sticky top-0 bg-gray-100/80 backdrop-blur-sm z-10 py-4">
        <div className="bg-white p-2 rounded-xl shadow-sm flex space-x-2 space-x-reverse overflow-x-auto justify-center" aria-label="Tabs">
            {courseTabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`${
                  activeTab === tab.id
                    ? 'bg-red-600 text-white shadow-md'
                    : 'text-gray-600 hover:bg-red-50 hover:text-red-600'
                } whitespace-nowrap py-2.5 px-6 rounded-lg font-bold text-sm transition-all duration-200`}
              >
                {tab.label}
              </button>
            ))}
        </div>
      </div>

      {renderContent()}
    </div>
  );
};

// Course Detail Page
const CourseDetailPage = ({ course, onBack }) => {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-600 hover:text-red-600 mb-8 font-bold transition-colors group">
            <BackIcon className="w-6 h-6 transform transition-transform group-hover:-translate-x-1"/>
            <span>بازگشت به لیست دوره‌ها</span>
        </button>

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative lg:h-full h-72">
                 <img className="absolute h-full w-full object-cover" src={course.imageUrl} alt={`[تصویری از دوره ${course.title}]`} />
            </div>
          <div className="p-8 flex flex-col">
            <div>
                <span className="text-sm font-bold text-red-600">{course.type}</span>
                <h1 className="text-4xl font-black text-gray-900 mt-2">{course.title}</h1>
                <p className="mt-6 text-gray-600 leading-relaxed text-base">{course.description}</p>
                
                <div className="mt-8">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">مشخصات دوره</h3>
                    <div className="space-y-4">
                        <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl"><div className="bg-red-100 p-2 rounded-full"><LevelIcon /></div><div><p className="font-bold text-gray-800">سطح دوره</p><p className="text-gray-600">{course.level}</p></div></div>
                        <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl"><div className="bg-red-100 p-2 rounded-full"><FormatIcon /></div><div><p className="font-bold text-gray-800">نحوه برگزاری</p><p className="text-gray-600">{course.format}</p></div></div>
                        <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl"><div className="bg-red-100 p-2 rounded-full"><ClockIcon /></div><div><p className="font-bold text-gray-800">مدت زمان</p><p className="text-gray-600">{course.duration} ساعت</p></div></div>
                        <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl"><div className="bg-red-100 p-2 rounded-full"><UserIcon /></div><div><p className="font-bold text-gray-800">مدرس</p><p className="text-gray-600">{course.instructor}</p></div></div>
                    </div>
                </div>
            </div>
            
            <div className="mt-10 pt-6 border-t">
              <button className="w-full bg-red-600 text-white font-extrabold py-4 px-6 rounded-xl hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 transition-all text-lg shadow-lg hover:shadow-red-500/50 flex items-center justify-center">
                <PlayIcon />
                شروع یادگیری دوره
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Courses Client Component
export default function CoursesClient({ initialCourses }) {
  const [currentPage, setCurrentPage] = useState('list');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [courses, setCourses] = useState(initialCourses);

  const handleLikeToggle = (courseId) => {
    setCourses(prevCourses => 
      prevCourses.map(course => 
        course.id === courseId ? { ...course, isLiked: !course.isLiked } : course
      )
    );
  };

  const handleSelectCourse = (course) => {
    setSelectedCourse(course);
    setCurrentPage('detail');
    window.scrollTo(0, 0);
  };

  const handleBackToList = () => {
    setSelectedCourse(null);
    setCurrentPage('list');
  };

  return (
    <div dir="rtl" className="bg-gray-100 min-h-screen">
      <style jsx global>{`
        @font-face {
          font-family: 'Yekan Bakh';
          src: url('https://cdn.jsdelivr.net/gh/rastikerdar/yekan-bakh-font@v7.3.0/fonts/woff/YekanBakh-Regular.woff') format('woff');
          font-weight: normal;
          font-style: normal;
        }
        @font-face {
          font-family: 'Yekan Bakh';
          src: url('https://cdn.jsdelivr.net/gh/rastikerdar/yekan-bakh-font@v7.3.0/fonts/woff/YekanBakh-Bold.woff') format('woff');
          font-weight: bold;
          font-style: normal;
        }
        @font-face {
          font-family: 'Yekan Bakh';
          src: url('https://cdn.jsdelivr.net/gh/rastikerdar/yekan-bakh-font@v7.3.0/fonts/woff/YekanBakh-ExtraBold.woff') format('woff');
          font-weight: 800;
          font-style: normal;
        }
        @font-face {
          font-family: 'Yekan Bakh';
          src: url('https://cdn.jsdelivr.net/gh/rastikerdar/yekan-bakh-font@v7.3.0/fonts/woff/YekanBakh-Black.woff') format('woff');
          font-weight: 900;
          font-style: normal;
        }

        body {
          font-family: 'Yekan Bakh', sans-serif;
        }
        .font-sans {
             font-family: 'Yekan Bakh', sans-serif;
        }
        .animate-fade-in {
            animation: fadeIn 0.5s ease-in-out;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
      `}</style>
      <main>
        {currentPage === 'list' ? (
          <CourseListPage courses={courses} onSelectCourse={handleSelectCourse} onLikeToggle={handleLikeToggle} />
        ) : (
          <CourseDetailPage course={selectedCourse} onBack={handleBackToList} />
        )}
      </main>
       <footer className="bg-gray-800 text-white text-center p-6 mt-12">
          <p>&copy; ۱۴۰۳ - تمامی حقوق برای سازمان هلال احمر محفوظ است.</p>
        </footer>
    </div>
  );
}
