import { MapPin, Phone, Printer, Mail, Globe, Pill, Building, School, Hospital, Factory, ShoppingCart, Stethoscope, BriefcaseMedical } from 'lucide-react';

// Data for all contact points
export const contactData = [
  {
    id: 1,
    category: 'مرکزی',
    name: 'ارتباط با جمعیت هلال احمر',
    icon: 'BriefcaseMedical',
    details: [
      { type: 'address', text: 'خیابان ولیعصر، بالاتر از میرداماد، نبش خیابان رشید یاسمی، جمعیت هلال احمر جمهوری اسلامی ایران', icon: 'MapPin' },
      { type: 'phone', text: '۹-۸۸۲۰۰۰۰۰ (۰۲۱)', value: '+982188201000', icon: 'Phone' },
      { type: 'email', text: 'info@rcs.ir', value: 'mailto:info@rcs.ir', icon: 'Mail' },
    ],
  },
  {
    id: 2,
    category: 'سازمان‌ها',
    name: 'سازمان امداد و نجات',
    icon: 'Hospital',
    details: [
      { type: 'address', text: 'جاده قدیم کرج (کیلومتر ۷) - خیابان خلیج فارس - پایین‌تر از بیمارستان فیاض‌بخش', icon: 'MapPin' },
      { type: 'phone', text: '۶۴۰۴۲۰۰۰ (۰۲۱)', value: '+982164042000', icon: 'Phone' },
      { type: 'fax', text: '۶۴۰۴۲۶۳۵ (۰۲۱)', icon: 'Printer' },
      { type: 'website', text: 'www.raro.rcs.ir', value: 'http://www.raro.rcs.ir', icon: 'Globe' },
    ],
  },
  {
    id: 3,
    category: 'سازمان‌ها',
    name: 'سازمان داوطلبان',
    icon: 'Building',
    details: [
      { type: 'address', text: 'خیابان آیت الله طالقانی - نبش سپهبد قرنی - جنب داروخانه هلال احمر - شماره ۲۸۸', icon: 'MapPin' },
      { type: 'phone', text: '۹-۸۸۸۰۰۷۳۶ (۰۲۱)', value: '+982188800736', icon: 'Phone' },
      { type: 'fax', text: '۸۸۸۰۵۲۵۰ (۰۲۱)', icon: 'Printer' },
      { type: 'postal', text: 'کد پستی: ۱۵۹۹۸۴۵۳۱۳', icon: 'Mail' },
      { type: 'website', text: 'www.volunteers.rcs.ir', value: 'http://www.volunteers.rcs.ir', icon: 'Globe' },
    ],
  },
  {
    id: 4,
    category: 'سازمان‌ها',
    name: 'سازمان جوانان',
    icon: 'Building',
    details: [
        { type: 'address', text: 'خیابان ولیعصر - بالاتر از میرداماد - خیابان رشید یاسمی - پلاک ۳', icon: 'MapPin' },
        { type: 'phone', text: '۸۸۲۰۱۰۴۰ (۰۲۱)', value: '+982188201040', icon: 'Phone' },
        { type: 'fax', text: '۸۸۶۷۰۷۲۶ (۰۲۱)', icon: 'Printer' },
        { type: 'postal', text: 'کدپستی: ۱۹۹۶۸۳۵۶۱۱', icon: 'Mail' },
        { type: 'website', text: 'www.javanan.rcs.ir', value: 'http://www.javanan.rcs.ir', icon: 'Globe' },
    ],
  },
  {
    id: 5,
    category: 'تدارکات و پزشکی',
    name: 'سازمان تدارکات پزشکی (دفتر مرکزی)',
    icon: 'Pill',
    details: [
        { type: 'address', text: 'خیابان آیت‌الله طالقانی، تقاطع سپهبد قرنی، پلاک ۲۹۰', icon: 'MapPin' },
        { type: 'phone', text: '۹-۸۸۸۰۳۸۷۶ (۰۲۱)', value: '+982188803876', icon: 'Phone' },
        { type: 'fax', text: '۸۸۸۰۸۶۶۵ (۰۲۱)', icon: 'Printer' },
        { type: 'phone', text: 'اطلاعات دارویی: ۸۳۷۰۳۰۹۰ / ۸۳۷۰۳۰۵۰ (۰۲۱)', value: '+982183703090', icon: 'Phone' },
        { type: 'website', text: 'www.mpo-helal.org', value: 'http://www.mpo-helal.org', icon: 'Globe' },
    ],
  },
  {
    id: 6,
    category: 'مراکز',
    name: 'مرکز پزشکی حج و زیارت',
    icon: 'Stethoscope',
    details: [
        { type: 'address', text: 'خیابان ولیعصر(عج) - بالاتر از ظفر - روبروی برج کیان - پلاک ۲۶۵۸', icon: 'MapPin' },
        { type: 'phone', text: '۰۲۱-۸۶۷۴۴۰۰۰', value: '+982186744000', icon: 'Phone' },
        { type: 'fax', text: '۰۲۱-۸۸۶۷۸۷۸۷', icon: 'Printer' },
        { type: 'postal', text: 'کدپستی: ۱۹۹۶۸۳۵۱۱۱', icon: 'Mail' },
        { type: 'website', text: 'www.hmc.ir', value: 'http://www.hmc.ir', icon: 'Globe' },
    ],
  },
  {
    id: 7,
    category: 'مراکز',
    name: 'موسسه آموزش عالی هلال ایران',
    icon: 'School',
    details: [
        { type: 'address', text: 'خیابان فلسطین، خیابان ایتالیا، پلاک یک', icon: 'MapPin' },
        { type: 'phone', text: '۸۸۹۹۳۹۵۹ (۰۲۱)', value: '+982188993959', icon: 'Phone' },
        { type: 'fax', text: '۸۸۹۵۴۰۰۷ (۰۲۱)', icon: 'Printer' },
        { type: 'website', text: 'www.uast.rcs.ir', value: 'http://www.uast.rcs.ir', icon: 'Globe' },
    ],
  },
  {
    id: 8,
    category: 'شرکت‌ها',
    name: 'شرکت نساجی هلال ایران',
    icon: 'Factory',
    details: [
        { type: 'address', text: 'کیلومتر ۱۸ جاده مخصوص کرج جنب خیابان ۶۵', icon: 'MapPin' },
        { type: 'phone', text: '۴۴۹۸۴۰۰۱ (۰۲۱)', value: '+982144984001', icon: 'Phone' },
        { type: 'fax', text: '۴۴۹۸۶۲۴۹ (۰۲۱)', icon: 'Printer' },
        { type: 'website', text: 'www.helaliran.ir', value: 'http://www.helaliran.ir', icon: 'Globe' },
    ],
  },
  {
    id: 9,
    category: 'مراکز',
    name: 'بیمارستان فوق‌تخصصی نورافشار',
    icon: 'Hospital',
    details: [
        { type: 'address', text: 'میدان شهید باهنر (نیاوران)، خیابان شهید پورابتهاج، خیابان شهید خداوردی، انتهای خیابان شهید صادقین', icon: 'MapPin' },
        { type: 'phone', text: '۲۲۸۲۴۰۵۴ (۰۲۱)', value: '+982122824054', icon: 'Phone' },
        { type: 'fax', text: '۲۲۸۲۴۰۶۰ (۰۲۱)', icon: 'Printer' },
        { type: 'website', text: 'www.noor-afshar.ir', value: 'http://www.noor-afshar.ir', icon: 'Globe' },
    ],
  },
  {
    id: 10,
    category: 'مراکز',
    name: 'مجتمع دارویی-درمانی هلال ایران',
    icon: 'Pill',
    details: [
        { type: 'address', text: 'تهرانپارس - خیابان جشنواره - بعد از چهارراه سید الشهدا - مجتمع دارویی درمانی هلال ایران', icon: 'MapPin' },
        { type: 'phone', text: '۷۳۰۸۴۰۰۰ (۰۲۱)', value: '+982173084000', icon: 'Phone' },
        { type: 'fax', text: '۷۷۳۴۵۸۱۳ (۰۲۱)', icon: 'Printer' },
        { type: 'website', text: 'www.helalclinic.com', value: 'http://www.helalclinic.com', icon: 'Globe' },
    ],
  },
  {
    id: 11,
    category: 'شرکت‌ها',
    name: 'شرکت تجهیزات پزشکی هلال (سها)',
    icon: 'Stethoscope',
    details: [
        { type: 'address', text: 'کارخانه: کیلومتر ۵۲ اتوبان تهران-قزوین، نرسیده به پل کردان، جنب شرکت سوپا', icon: 'MapPin' },
        { type: 'phone', text: '۱۹-۹۲۱۰۸۶۱۵ (۰۲۶)', value: '+982692108615', icon: 'Phone' },
        { type: 'fax', text: '۹۲۰۸۶۳۰ (۰۲۶)', icon: 'Printer' },
    ],
  },
   {
    id: 12,
    category: 'شرکت‌ها',
    name: 'شرکت داروسازی سها',
    icon: 'Pill',
    details: [
        { type: 'address', text: 'کارخانه ۱: جاده قدیم کرج-قزوین، ابتدای شهر چهار باغ، خیابان صفا', icon: 'MapPin' },
        { type: 'address', text: 'کارخانه ۲: کیلومتر ۱۹ جاده مخصوص کرج، روبروی وردآورد', icon: 'MapPin' },
        { type: 'phone', text: '۷-۳۴۷۱۵۰۸۶ (۰۲۶)', value: '+982634715086', icon: 'Phone' },
        { type: 'fax', text: '۳۴۷۰۶۴۰۰ (۰۲۶)', icon: 'Printer' },
    ],
  },
  {
    id: 13,
    category: 'شرکت‌ها',
    name: 'شرکت پخش سها (دفتر مرکزی)',
    icon: 'ShoppingCart',
    details: [
        { type: 'address', text: 'خیابان طالقانی، نبش خیابان سپهبد قرنی، پلاک ۲۸۶', icon: 'MapPin' },
        { type: 'phone', text: '۱۸-۸۳۷۰۳۰۱۷ و ۱-۸۳۷۰۳۰۰۰ (۰۲۱)', value: '+982183703017', icon: 'Phone' },
        { type: 'fax', text: '۸۸۸۰۶۲۳۲ (۰۲۱)', icon: 'Printer' },
    ],
  },
];

// Icon mapping helper
export const iconMap = {
  MapPin,
  Phone,
  Printer,
  Mail,
  Globe,
  Pill,
  Building,
  School,
  Hospital,
  Factory,
  ShoppingCart,
  Stethoscope,
  BriefcaseMedical
};
