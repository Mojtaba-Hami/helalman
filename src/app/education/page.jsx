"use client"
import React, { useState, useMemo, useRef, useEffect } from 'react';

// --- Mock Data ---
// In a real application, this data would be fetched from an API.
const MOCK_DATA = {
  videos: [
    { id: 'v1', title: 'آموزش احیای قلبی-ریوی (CPR)', category: 'کمک‌های اولیه', duration: '08:12', views: '15.2 هزار', imageUrl: 'https://img.freepik.com/free-photo/first-aid-still-life_23-2150172152.jpg?t=st=1721743604~exp=1721747204~hmac=5066ac0995c25e87a2ab34a8de40bcf3f9d45e9981603586cdcd208579998d40&w=1380', videoUrl: 'https://www.aparat.com/v/Q3v0S', isLiked: true },
    { id: 'v2', title: 'نحوه برخورد با سوختگی', category: 'کمک‌های اولیه', duration: '05:45', views: '8.1 هزار', imageUrl: 'https://img.freepik.com/free-photo/young-man-with-arm-injury-waiting-doctor-appointment_23-2149179093.jpg?t=st=1721743622~exp=1721747222~hmac=34e2ab9cae19315d1134a946b2b712ec3d1a84c6c0b9685a73229b1d7d5ac88c&w=1380', videoUrl: 'https://www.aparat.com/v/O8X9M', isLiked: false },
    { id: 'v3', title: 'کیف آمادگی در برابر زلزله', category: 'آمادگی در برابر مخاطرات', duration: '12:30', views: '22.5 هزار', imageUrl: 'https://img.freepik.com/free-photo/world-humanitarian-day-still-life_23-2150539130.jpg?t=st=1721743644~exp=1721747244~hmac=80214a1a675001a1c360a02f6b1580766113b2e5926ec0d075836c4f34651340&w=1380', videoUrl: 'https://www.aparat.com/v/yZ7uV', isLiked: false },
    { id: 'v4', title: 'آموزش پناه‌گیری صحیح', category: 'آمادگی در برابر مخاطرات', duration: '04:20', views: '11.0 هزار', imageUrl: 'https://img.freepik.com/free-photo/first-aid-kit-with-medicines-white-background_23-2148116930.jpg?t=st=1721743666~exp=1721747266~hmac=f384a8677c744f4544bb4f2603bb9744c80352ff150004924b616422b3117b35&w=1380', videoUrl: 'https://www.aparat.com/v/bF2hJ', isLiked: true },
    { id: 'v5', title: 'آشنایی با وظایف هلال احمر', category: 'آموزش همگانی هلال احمر', duration: '09:55', views: '5.9 هزار', imageUrl: 'https://img.freepik.com/free-photo/world-humanitarian-day-still-life_23-2150539116.jpg?t=st=1721743685~exp=1721747285~hmac=6ed7f7d3a033f6d7ab718ec811e56b461cd184a5113d54407b9a5fef89e1b21c&w=1380', videoUrl: 'https://www.aparat.com/v/9nK8Q', isLiked: false },
    { id: 'v6', title: 'طرح مدرسه آماده', category: 'مدرسه آماده', duration: '15:00', views: '18.3 هزار', imageUrl: 'https://img.freepik.com/free-photo/group-children-studying-school_1139-994.jpg?t=st=1721743703~exp=1721747303~hmac=111e14539655f46255c2f0f4a7c0615965ed40656a1b244793836d9348259441&w=1380', videoUrl: 'https://www.aparat.com/v/J5e4f', isLiked: false },
  ],
  articles: [
    { id: 'a1', title: 'راهنمای کامل کمک‌های اولیه', category: 'کمک های اولیه', author: 'دکتر احمدی', readTime: '۱۲ دقیقه', imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070', content: 'متن کامل مقاله در اینجا قرار می‌گیرد...', isLiked: true },
    { id: 'a2', title: 'چگونه در زمان زلزله ایمن بمانیم؟', category: 'زلزله', author: 'مهندس کریمی', readTime: '۸ دقیقه', imageUrl: 'https://images.unsplash.com/photo-1593941707882-6e845c792116?q=80&w=1932', content: 'متن کامل مقاله در اینجا قرار می‌گیرد...', isLiked: false },
  ],
  podcasts: [
    { id: 'p1', title: 'گفتگو در مورد آمادگی لرزه‌ای', category: 'پادکست زلزله', duration: '25:40', imageUrl: 'https://images.unsplash.com/photo-1590602847861-f357a3186273?q=80&w=1974', isLiked: false },
  ],
  infographics: [
    { id: 'i1', title: 'اینفوگرافیک کمک های اولیه', category: 'کمک های اولیه', imageUrl: 'https://placehold.co/600x800/E84C3D/FFFFFF?text=اینفوگرافیک', isLiked: true },
    { id: 'i2', title: 'اینفوگرافیک آمادگی زلزله', category: 'زلزله', imageUrl: 'https://placehold.co/600x800/E84C3D/FFFFFF?text=اینفوگرافیک', isLiked: false },
  ],
  publications: [
    { id: 'pub1', title: 'شماره ۱۲ - ماه مهربان', category: 'ماه مهربان', fileUrl: '#', imageUrl: 'https://placehold.co/400x500/34495E/FFFFFF?text=نشریه', isLiked: false },
    { id: 'pub2', title: 'فصلنامه هلال - بهار ۱۴۰۳', category: 'نشریه هلال', fileUrl: '#', imageUrl: 'https://placehold.co/400x500/34495E/FFFFFF?text=نشریه', isLiked: true },
  ]
};

const VIDEO_CATEGORIES = ['کمک‌های اولیه', 'آمادگی در برابر مخاطرات', 'آموزش همگانی هلال احمر', 'مدرسه آماده'];
const ARTICLE_FILTERS = ['کمک های اولیه', 'زلزله', 'مخاطرات طبیعی', 'آتشفشان', 'مخاطرات انسان ساخت'];
const PODCAST_FILTERS = ['پادکست زلزله', 'پادکست سلامت'];
const INFOGRAPHIC_FILTERS = ['کمک های اولیه', 'زلزله', 'آمادگی در برابر مخاطرات', 'مدرسه آماده', 'حوادث جاده ای', 'چهارشنبه سوری', 'آتش سوزی', 'معرفی جمعیت', 'آلودگی هوا', 'آنفولزا'];
const PUBLICATION_FILTERS = ['ماه مهربان', 'نشریه هلال'];


// --- Helper Components & Icons ---
const Icon = ({ path, className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path d={path} /></svg>
);
const HeartIcon = ({ isLiked, className }) => <Icon className={`transition-all ${className}`} path={isLiked ? "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" : "M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z"} />;
const BackIcon = () => <Icon className="w-5 h-5" path="M13.293 6.293 7.586 12l5.707 5.707 1.414-1.414L10.414 12l4.293-4.293z"/>;
const ChevronLeftIcon = () => <Icon className="w-5 h-5" path="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12l4.58-4.59z" />;
const ArrowRightIcon = () => <Icon path="M8.59,16.59L13.17,12L8.59,7.41L10,6l6,6l-6,6L8.59,16.59z" />;
const ArrowLeftIcon = () => <Icon path="M15.41,16.59L10.83,12l4.58-4.59L14,6l-6,6l6,6L15.41,16.59z" />;
const PlayIcon = () => <Icon className="w-5 h-5" path="M8 5v14l11-7z"/>;
const TextIcon = () => <Icon className="w-5 h-5" path="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/>
const MicIcon = () => <Icon className="w-5 h-5" path="M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.49 6-3.31 6-6.72h-1.7z"/>
const ImageIcon = () => <Icon className="w-5 h-5" path="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
const PdfIcon = () => <Icon className="w-5 h-5" path="M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8.5 7.5c0 .83-.67 1.5-1.5 1.5H9v2H7.5V7H10c.83 0 1.5.67 1.5 1.5v1zm5 4.5H14v-2h1.5v.5h2v-1h-2v-.5H14v-2h3.5v1.5h-2v1h2V14zm-5-1.5v-1.5h-1.5v1.5H10zm-2-4.5v.5H9v-1h.5c.28 0 .5.22.5.5zM19 12h-2v-1.5h1.5v-1h-1.5V9h2v1.5h-1.5v1H19V12z"/>

// --- Reusable Components ---
const LikeButton = ({ isLiked, onClick }) => (
  <button onClick={onClick} className="absolute top-3 left-3 bg-black/40 p-2 rounded-full backdrop-blur-sm transition-all hover:bg-black/60 focus:outline-none z-10">
    <HeartIcon isLiked={isLiked} className={`w-6 h-6 ${isLiked ? 'text-red-500' : 'text-white'}`} />
  </button>
);

const VideoCard = ({ item, onSelect, onLikeToggle }) => (
    <div onClick={() => onSelect(item)} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col group h-full cursor-pointer">
      <div className="relative">
        <img className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105" src={item.imageUrl} alt={`[تصویری از ${item.title}]`} />
        <LikeButton isLiked={item.isLiked} onClick={(e) => { e.stopPropagation(); onLikeToggle('videos', item.id); }} />
        <div className="absolute bottom-0 right-0 bg-black/60 text-white text-xs font-bold px-2 py-1 rounded-tl-lg">{item.duration}</div>
      </div>
      <div className="p-4 flex-grow flex flex-col">
        <h3 className="text-md font-extrabold text-gray-800 mb-2 flex-grow">{item.title}</h3>
        <p className="text-sm text-gray-400">{item.views} بازدید</p>
      </div>
    </div>
);

const VideoRow = ({ title, items, onSelect, onLikeToggle, onViewAll }) => {
    const scrollRef = useRef(null);

    const scroll = (direction) => {
        const { current } = scrollRef;
        if (current) {
            const scrollAmount = current.offsetWidth * 0.9;
            current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
        }
    };
    
    return (
        <div className="mb-10">
            <div className="flex justify-between items-center mb-4 px-2">
                <h2 className="text-2xl font-black text-gray-800">{title}</h2>
                <button onClick={() => onViewAll(title)} className="text-red-600 font-bold flex items-center gap-1 hover:text-red-800 transition-colors">
                    <span>مشاهده همه</span><ChevronLeftIcon />
                </button>
            </div>
            <div className="relative group">
                 <button onClick={() => scroll('left')} className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white/80 p-2 rounded-full shadow-md transition-all opacity-0 group-hover:opacity-100 hover:scale-110 -translate-x-2"><ArrowRightIcon /></button>
                <div ref={scrollRef} className="flex overflow-x-auto space-x-6 space-x-reverse py-2 scrollbar-hide">
                    {items.map(item => (
                        <div key={item.id} className="w-64 md:w-72 flex-shrink-0">
                           <VideoCard item={item} onSelect={onSelect} onLikeToggle={onLikeToggle} />
                        </div>
                    ))}
                </div>
                <button onClick={() => scroll('right')} className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white/80 p-2 rounded-full shadow-md transition-all opacity-0 group-hover:opacity-100 hover:scale-110 translate-x-2"><ArrowLeftIcon /></button>
            </div>
        </div>
    );
};

// --- Main Content Components for Each Tab ---
const VideoTab = ({ data, onSelect, onLikeToggle }) => {
    const [viewAllCategory, setViewAllCategory] = useState(null);

    if (viewAllCategory) {
        const items = data.filter(item => item.category === viewAllCategory);
        return (
             <div>
                <button onClick={() => setViewAllCategory(null)} className="flex items-center gap-2 text-gray-600 hover:text-red-600 mb-8 font-bold transition-colors group">
                    <BackIcon className="w-6 h-6 transform transition-transform group-hover:-translate-x-1 rotate-180"/>
                    <span>بازگشت به همه دسته‌بندی‌ها</span>
                </button>
                <h2 className="text-3xl font-black text-gray-800 mb-6">{viewAllCategory}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {items.map(item => <VideoCard key={item.id} item={item} onSelect={onSelect} onLikeToggle={onLikeToggle} />)}
                </div>
            </div>
        );
    }

    return (
        <div>
            {VIDEO_CATEGORIES.map(category => {
                const items = data.filter(item => item.category === category);
                if (items.length === 0) return null;
                return <VideoRow key={category} title={category} items={items} onSelect={onSelect} onLikeToggle={onLikeToggle} onViewAll={setViewAllCategory} />;
            })}
        </div>
    );
};

const TextTab = ({ data, onSelect, onLikeToggle }) => {
    const [activeFilter, setActiveFilter] = useState(ARTICLE_FILTERS[0]);
    const filteredData = data.filter(item => item.category === activeFilter);
    return (
        <div>
            <div className="flex flex-wrap gap-3 mb-8 justify-center">
                {ARTICLE_FILTERS.map(filter => (
                    <button key={filter} onClick={() => setActiveFilter(filter)} className={`px-5 py-2 rounded-full font-bold transition-all ${activeFilter === filter ? 'bg-red-600 text-white shadow-md' : 'bg-white text-gray-700 hover:bg-red-50'}`}>
                        {filter}
                    </button>
                ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-fade-in">
                {filteredData.map(item => (
                    <div key={item.id} onClick={() => onSelect(item)} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group cursor-pointer">
                        <div className="relative h-56">
                            <img src={item.imageUrl} alt={`[تصویری از ${item.title}]`} className="w-full h-full object-cover"/>
                            <LikeButton isLiked={item.isLiked} onClick={(e) => { e.stopPropagation(); onLikeToggle('articles', item.id); }} />
                        </div>
                        <div className="p-5">
                            <h3 className="font-extrabold text-lg text-gray-800">{item.title}</h3>
                            <p className="text-sm text-gray-500 mt-2">{item.author} • {item.readTime} مطالعه</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
const PodcastTab = ({ data, onSelect, onLikeToggle }) => {
    const [activeFilter, setActiveFilter] = useState(PODCAST_FILTERS[0]);
    const filteredData = data.filter(item => item.category === activeFilter);
    return (
        <div>
            <div className="flex flex-wrap gap-3 mb-8 justify-center">
                {PODCAST_FILTERS.map(filter => (
                    <button key={filter} onClick={() => setActiveFilter(filter)} className={`px-5 py-2 rounded-full font-bold transition-all ${activeFilter === filter ? 'bg-red-600 text-white shadow-md' : 'bg-white text-gray-700 hover:bg-red-50'}`}>
                        {filter}
                    </button>
                ))}
            </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-fade-in">
                {filteredData.map(item => (
                    <div key={item.id} onClick={() => onSelect(item)} className="bg-white rounded-2xl shadow-lg overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-2xl">
                         <div className="relative">
                            <img src={item.imageUrl} alt={`[تصویری از ${item.title}]`} className="w-full h-60 object-cover"/>
                             <LikeButton isLiked={item.isLiked} onClick={(e) => { e.stopPropagation(); onLikeToggle('podcasts', item.id); }} />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <PlayIcon className="w-16 h-16 text-white"/>
                            </div>
                         </div>
                        <div className="p-4">
                            <h3 className="font-bold text-gray-800">{item.title}</h3>
                            <p className="text-sm text-gray-500">{item.duration}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
const InfographicTab = ({ data, onLikeToggle }) => {
     const [activeFilter, setActiveFilter] = useState(INFOGRAPHIC_FILTERS[0]);
     const filteredData = data.filter(item => item.category === activeFilter);
    return (
         <div>
            <div className="flex flex-wrap gap-x-3 gap-y-2 mb-8 justify-center">
                {INFOGRAPHIC_FILTERS.map(filter => (
                    <button key={filter} onClick={() => setActiveFilter(filter)} className={`px-4 py-1.5 rounded-full font-bold text-sm transition-all ${activeFilter === filter ? 'bg-red-600 text-white shadow-md' : 'bg-white text-gray-700 hover:bg-red-50'}`}>
                        {filter}
                    </button>
                ))}
            </div>
             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 animate-fade-in">
                {filteredData.map(item => (
                     <div key={item.id} className="relative rounded-2xl shadow-lg overflow-hidden group cursor-pointer">
                        <img src={item.imageUrl} alt={`[اینفوگرافیک ${item.title}]`} className="w-full h-full object-cover"/>
                        <LikeButton isLiked={item.isLiked} onClick={(e) => { e.stopPropagation(); onLikeToggle('infographics', item.id); }} />
                    </div>
                ))}
            </div>
        </div>
    );
};
const PublicationTab = ({ data, onLikeToggle }) => {
     const [activeFilter, setActiveFilter] = useState(PUBLICATION_FILTERS[0]);
     const filteredData = data.filter(item => item.category === activeFilter);
     return (
         <div>
            <div className="flex flex-wrap gap-3 mb-8 justify-center">
                {PUBLICATION_FILTERS.map(filter => (
                    <button key={filter} onClick={() => setActiveFilter(filter)} className={`px-5 py-2 rounded-full font-bold transition-all ${activeFilter === filter ? 'bg-red-600 text-white shadow-md' : 'bg-white text-gray-700 hover:bg-red-50'}`}>
                        {filter}
                    </button>
                ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 animate-fade-in">
                {filteredData.map(item => (
                     <a key={item.id} href={item.fileUrl} target="_blank" rel="noopener noreferrer" className="relative rounded-2xl shadow-lg overflow-hidden group transition-transform duration-300 hover:-translate-y-2">
                        <img src={item.imageUrl} alt={`[نشریه ${item.title}]`} className="w-full h-full object-cover"/>
                        <LikeButton isLiked={item.isLiked} onClick={(e) => { e.preventDefault(); e.stopPropagation(); onLikeToggle('publications', item.id); }} />
                         <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity p-4 text-center">
                             <span className="text-white font-bold">{item.title}</span>
                         </div>
                    </a>
                ))}
            </div>
        </div>
     );
};
const FavoritesTab = ({ allData, onLikeToggle }) => {
    const favoriteItems = useMemo(() => {
        const liked = [];
        Object.keys(allData).forEach(key => {
            allData[key].forEach(item => {
                if (item.isLiked) {
                    liked.push({ ...item, type: key });
                }
            });
        });
        return liked;
    }, [allData]);

    if (favoriteItems.length === 0) {
        return <div className="text-center py-20 text-gray-500">
            <h2 className="text-2xl font-bold">هنوز موردی را به علاقه‌مندی‌ها اضافه نکرده‌اید.</h2>
            <p className="mt-2">با کلیک روی آیکون ❤️ محتوای مورد علاقه خود را اینجا ذخیره کنید.</p>
        </div>;
    }
    
    const ICONS = { videos: <PlayIcon/>, articles: <TextIcon/>, podcasts: <MicIcon/>, infographics: <ImageIcon/>, publications: <PdfIcon/> };

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-fade-in">
            {favoriteItems.map(item => (
                <div key={`${item.type}-${item.id}`} className="bg-white rounded-2xl shadow-lg overflow-hidden group">
                    <div className="relative h-56">
                       <img src={item.imageUrl} alt={`[تصویری از ${item.title}]`} className="w-full h-full object-cover"/>
                       <LikeButton isLiked={item.isLiked} onClick={(e) => { e.stopPropagation(); onLikeToggle(item.type, item.id); }} />
                    </div>
                    <div className="p-4">
                        <div className="flex items-center gap-2 text-sm text-red-600 font-bold">
                           {ICONS[item.type]}
                           <span>{item.type}</span>
                        </div>
                        <h3 className="font-bold text-gray-800 mt-1">{item.title}</h3>
                    </div>
                </div>
            ))}
        </div>
    );
};
const SinglePage = ({ item, onBack }) => {
    const getEmbedUrl = (aparatUrl) => {
        const videoId = aparatUrl.split('/').pop();
        return `https://www.aparat.com/video/video/embed/videohash/${videoId}/vt/frame`;
    };

    return (
        <div className="max-w-4xl mx-auto animate-fade-in">
            <button onClick={onBack} className="flex items-center gap-2 text-gray-600 hover:text-red-600 mb-8 font-bold transition-colors group">
                <BackIcon className="w-6 h-6 transform transition-transform group-hover:-translate-x-1"/>
                <span>بازگشت</span>
            </button>
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl">
                <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mb-6">{item.title}</h1>
                {item.videoUrl && (
                    <div className="aspect-w-16 aspect-h-9 rounded-xl overflow-hidden mb-6">
                        <iframe src={getEmbedUrl(item.videoUrl)} title={item.title} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="w-full h-full"></iframe>
                    </div>
                )}
                 {item.content && (
                    <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
                        <img src={item.imageUrl} alt={item.title} className="rounded-xl mb-6" />
                        <p>{item.content}</p>
                         <p>لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.</p>
                    </div>
                )}
                 {item.category.includes('پادکست') && (
                     <div className="text-center">
                         <img src={item.imageUrl} alt={item.title} className="rounded-2xl shadow-lg w-full max-w-sm mx-auto mb-8"/>
                         <audio controls className="w-full max-w-md mx-auto">
                             <source src="#" type="audio/mpeg" />
                             مرورگر شما از پخش صدا پشتیبانی نمی‌کند.
                         </audio>
                     </div>
                 )}
            </div>
        </div>
    );
};


// --- Main App Component ---
export default function TrainingPage() {
    const [activeTab, setActiveTab] = useState('videos');
    const [allData, setAllData] = useState(MOCK_DATA);
    const [currentPage, setCurrentPage] = useState('list'); // 'list' or 'single'
    const [selectedItem, setSelectedItem] = useState(null);

    useEffect(() => {
        const script = document.createElement('script');
        script.type = 'module';
        script.src = 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-element-bundle.min.js';
        document.head.appendChild(script);
        return () => { document.head.contains(script) && document.head.removeChild(script); };
    }, []);

    const handleLikeToggle = (type, id) => {
        setAllData(prevData => ({
            ...prevData,
            [type]: prevData[type].map(item =>
                item.id === id ? { ...item, isLiked: !item.isLiked } : item
            )
        }));
    };
    
    const handleSelect = (item) => {
        setSelectedItem(item);
        setCurrentPage('single');
        window.scrollTo(0,0);
    };

    const handleBack = () => {
        setSelectedItem(null);
        setCurrentPage('list');
    };

    const TABS = {
        videos: { label: "فیلم آموزشی",  component: <VideoTab data={allData.videos} onSelect={handleSelect} onLikeToggle={handleLikeToggle} /> },
        text: { label: "محتوای متنی",  component: <TextTab data={allData.articles} onSelect={handleSelect} onLikeToggle={handleLikeToggle} /> },
        podcasts: { label: "پادکست", component: <PodcastTab data={allData.podcasts} onSelect={handleSelect} onLikeToggle={handleLikeToggle} /> },
        infographics: { label: "اینفوگرافیک",  component: <InfographicTab data={allData.infographics} onLikeToggle={handleLikeToggle} /> },
        publications: { label: "نشریه", component: <PublicationTab data={allData.publications} onLikeToggle={handleLikeToggle} /> },
        favorites: { label: "علاقه‌مندی‌ها", icon: <HeartIcon isLiked={true}/>, component: <FavoritesTab allData={allData} onLikeToggle={handleLikeToggle} /> }
    };

    return (
        <div dir="rtl" className="bg-gray-50 min-h-screen">
             <style jsx global>{`
                @font-face { font-family: 'Yekan Bakh'; src: url('https://cdn.jsdelivr.net/gh/rastikerdar/yekan-bakh-font@v7.3.0/fonts/woff/YekanBakh-Regular.woff') format('woff'); font-weight: normal; }
                @font-face { font-family: 'Yekan Bakh'; src: url('https://cdn.jsdelivr.net/gh/rastikerdar/yekan-bakh-font@v7.3.0/fonts/woff/YekanBakh-Bold.woff') format('woff'); font-weight: bold; }
                @font-face { font-family: 'Yekan Bakh'; src: url('https://cdn.jsdelivr.net/gh/rastikerdar/yekan-bakh-font@v7.3.0/fonts/woff/YekanBakh-ExtraBold.woff') format('woff'); font-weight: 800; }
                @font-face { font-family: 'Yekan Bakh'; src: url('https://cdn.jsdelivr.net/gh/rastikerdar/yekan-bakh-font@v7.3.0/fonts/woff/YekanBakh-Black.woff') format('woff'); font-weight: 900; }
                body { font-family: 'Yekan Bakh', sans-serif; }
                .animate-fade-in { animation: fadeIn 0.5s ease-in-out; }
                @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
                .aspect-w-16 { position: relative; padding-bottom: 56.25%; } .aspect-h-9 { }
                .aspect-w-16 > * { position: absolute; top: 0; left: 0; width: 100%; height: 100%; }
            `}</style>
            
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {currentPage === 'list' ? (
                    <>
                        <header className="text-center mb-12">
                            <h1 className="text-4xl font-black text-gray-900 sm:text-5xl tracking-tight">مرکز آموزش و اطلاع‌رسانی</h1>
                            <p className="mt-4 text-xl text-gray-500 max-w-3xl mx-auto">جدیدترین و کاربردی‌ترین منابع آموزشی برای داوطلبان و عموم مردم.</p>
                        </header>

                        <div className="sticky top-0 z-20 bg-gray-50/80 backdrop-blur-sm py-4 mb-8">
                            <div className="bg-white p-2 rounded-xl shadow-sm flex space-x-1 space-x-reverse overflow-x-auto justify-center">
                                {Object.keys(TABS).map(key => (
                                    <button key={key} onClick={() => setActiveTab(key)} className={`flex items-center gap-2 whitespace-nowrap py-2.5 px-5 rounded-lg font-bold text-sm transition-all duration-200 ${activeTab === key ? 'bg-red-600 text-white shadow' : 'text-gray-600 hover:bg-red-50 hover:text-red-600'}`}>
                                        {/* {React.cloneElement(TABS[key].icon, { className: "w-5 h-5" })} */}
                                        <span>{TABS[key].label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="animate-fade-in">
                            {TABS[activeTab].component}
                        </div>
                    </>
                ) : (
                    <SinglePage item={selectedItem} onBack={handleBack} />
                )}
            </div>
             <footer className="bg-gray-800 text-white text-center p-6 mt-12">
                <p>&copy; ۱۴۰۳ - تمامی حقوق برای سازمان هلال احمر محفوظ است.</p>
            </footer>
        </div>
    );
}

