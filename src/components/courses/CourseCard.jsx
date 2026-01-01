"use client";
import React from 'react';

// Helper Components & Icons
const Icon = ({ path, className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" clipRule="evenodd" d={path} />
  </svg>
);

const ClockIcon = () => <Icon className="w-5 h-5 text-gray-400" path="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm1-13h-2v6h6v-2h-4V7z" />;
const UserIcon = () => <Icon className="w-5 h-5 text-gray-400" path="M12 2a5 5 0 1 0 5 5 5 5 0 0 0-5-5zm0 8a3 3 0 1 1 3-3 3 3 0 0 1-3 3zm9 11v-1a7 7 0 0 0-7-7h-4a7 7 0 0 0-7 7v1h2v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1z" />;
const EyeIcon = () => <Icon className="w-5 h-5" path="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5C21.27 7.61 17 4.5 12 4.5zm0 13C8.24 17.5 5.19 15.43 3.58 12c1.61-3.43 4.66-5.5 8.42-5.5s6.81 2.07 8.42 5.5c-1.61 3.43-4.66 5.5-8.42 5.5zM12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />;
const LevelIcon = () => <Icon className="w-5 h-5 text-gray-400" path="M3 19h18v2H3zm1-6h16v2H4zm-1-6h18v2H3zm1-6h16v2H4z" />;
const FormatIcon = () => <Icon className="w-5 h-5 text-gray-400" path="M4 6h2v12H4zm14 0h2v12h-2zm-5-4h2v20h-2zm-4 4h2v12h-2z" />;
const ChevronLeftIcon = () => <Icon className="w-5 h-5" path="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12l4.58-4.59z" />
const HeartIcon = ({ isLiked }) => (
    <Icon 
        className={`w-6 h-6 transition-all duration-200 ${isLiked ? 'text-red-500' : 'text-white'}`} 
        path="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
    />
);

const CourseCard = ({ course, onSelect, onLikeToggle }) => {
  const getTagColor = (type) => {
    switch (type) {
      case 'عمومی': return 'bg-blue-100 text-blue-800';
      case 'اختصاصی': return 'bg-green-100 text-green-800';
      case 'همگانی': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col group h-full">
      <div className="relative">
        <img className="h-52 w-full object-cover transition-transform duration-300 group-hover:scale-105" src={course.imageUrl} alt={`[تصویری از دوره ${course.title}]`} />
         <div className="absolute top-3 right-3 flex flex-col items-end gap-2">
           {course.isMandatory && (
            <span className="bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">الزامی</span>
           )}
        </div>
        <button 
            onClick={(e) => { e.stopPropagation(); onLikeToggle(course.id); }}
            className="absolute top-3 left-3 bg-black/40 p-2 rounded-full backdrop-blur-sm transition-all hover:bg-black/60"
            aria-label="Add to favorites"
        >
            <HeartIcon isLiked={course.isLiked} />
        </button>
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <div className="flex items-center justify-between mb-3">
            <span className={`${getTagColor(course.type)} text-xs font-bold px-3 py-1 rounded-full`}>{course.type}</span>
        </div>
        <h3 className="text-xl font-extrabold text-gray-800 mb-4 h-14">{course.title}</h3>
        <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-gray-500 mb-4 flex-grow border-t border-b py-4">
          <div className="flex items-center gap-2"><LevelIcon /><span className="font-semibold text-gray-700">سطح:</span> {course.level}</div>
          <div className="flex items-center gap-2"><FormatIcon /><span className="font-semibold text-gray-700">نحوه:</span> {course.format}</div>
          <div className="flex items-center gap-2"><ClockIcon /><span className="font-semibold text-gray-700">ساعت:</span> {course.duration}</div>
          <div className="flex items-center gap-2"><UserIcon /><span className="font-semibold text-gray-700">مدرس:</span> {course.instructor}</div>
        </div>
         <div className="pt-4 mt-auto">
             <div className="flex justify-between items-center">
                <div className="flex items-center text-sm text-gray-400 gap-1">
                    <EyeIcon />
                    <span>{course.views.toLocaleString('fa-IR')}</span>
                </div>
                <button 
                    onClick={() => onSelect(course)}
                    className="bg-red-600 text-white font-bold py-2.5 px-5 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 transition-all flex items-center gap-1 group-hover:gap-2"
                >
                    <span>مشاهده دوره</span>
                    <ChevronLeftIcon />
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
