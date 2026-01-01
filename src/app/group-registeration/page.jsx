"use client";

import React, { useState, useMemo } from 'react';
import { useForm, Controller } from 'react-hook-form';
import * as XLSX from 'xlsx';

// Shadcn UI Components - (مطمئن شوید این کامپوننت‌ها را با CLI اضافه کرده‌اید)
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Lucide Icons
import { UserPlus, Upload, CheckCircle, XCircle, List, FileSpreadsheet } from 'lucide-react';

// --- داده‌های نمونه برای استان‌ها و شهرستان‌ها ---
const iranProvincesData = {
  "تهران": ["تهران", "شهریار", "اسلامشهر", "قدس", "ورامین"],
  "اصفهان": ["اصفهان", "کاشان", "خمینی شهر", "نجف آباد", "شاهین شهر"],
  "فارس": ["شیراز", "کازرون", "مرودشت", "جهرم", "فسا"],
  "خراسان رضوی": ["مشهد", "سبزوار", "نیشابور", "تربت حیدریه"],
  "آذربایجان شرقی": ["تبریز", "مراغه", "مرند", "اهر"],
  // سایر استان‌ها را به همین شکل می‌توانید اضافه کنید
};

const provinces = Object.keys(iranProvincesData);
const countries = ["ایران"]; // در صورت نیاز کشورهای دیگر را اضافه کنید

// کامپوننت اصلی صفحه
export default function GroupRegistrationPage() {
  const [successfulRegistrations, setSuccessfulRegistrations] = useState([]);
  const [unsuccessfulRegistrations, setUnsuccessfulRegistrations] = useState([]);
  const [modalContent, setModalContent] = useState({ title: '', data: [] });

  const { register, handleSubmit, control, watch, formState: { errors }, reset } = useForm();
  
  const selectedProvince = watch("province");

  const cities = useMemo(() => {
    return selectedProvince ? iranProvincesData[selectedProvince] || [] : [];
  }, [selectedProvince]);

  // --- مدیریت ثبت نام تکی ---
  const onSingleSubmit = (data) => {
    // شبیه‌سازی اعتبارسنجی
    if (data.nationalId && data.firstName && data.lastName) {
      setSuccessfulRegistrations(prev => [...prev, { ...data, id: prev.length + 1, registrationType: 'تکی' }]);
      alert('ثبت نام با موفقیت انجام شد.');
      reset(); // ریست کردن فرم
    } else {
      setUnsuccessfulRegistrations(prev => [...prev, { ...data, id: prev.length + 1, reason: 'فیلدهای ضروری پر نشده است' }]);
      alert('خطا در ثبت نام. لطفاً اطلاعات را بررسی کنید.');
    }
  };

  // --- مدیریت آپلود فایل اکسل ---
  const handleExcelUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array', cellDates: true });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const json = XLSX.utils.sheet_to_json(worksheet);
      
      processExcelData(json);
    };
    reader.readAsArrayBuffer(file);
    event.target.value = ''; // Reset file input
  };

  const processExcelData = (data) => {
    const success = [];
    const failed = [];

    data.forEach((row, index) => {
      const mappedRow = {
        // نام ستون‌های اکسل باید با این کلیدها مطابقت داشته باشد
        firstName: row['نام'],
        lastName: row['نام خانوادگی'],
        gender: row['جنسیت'],
        nationalId: row['کد ملی / شماره پاسپورت'],
        householdCode: row['کد خانوار'],
        mobile: row['شماره همراه'],
        country: row['کشور'],
        province: row['استان'],
        city: row['شهرستان'],
        birthDate: row['تاریخ تولد'],
        registrationType: 'گروهی (اکسل)'
      };
      
      // اعتبارسنجی ساده
      if (mappedRow.nationalId && mappedRow.firstName && mappedRow.lastName) {
        success.push({ ...mappedRow, id: successfulRegistrations.length + success.length + 1 });
      } else {
        failed.push({ ...mappedRow, id: unsuccessfulRegistrations.length + failed.length + 1, reason: 'داده‌های ضروری ناقص است' });
      }
    });

    setSuccessfulRegistrations(prev => [...prev, ...success]);
    setUnsuccessfulRegistrations(prev => [...prev, ...failed]);
    alert(`${success.length} نفر با موفقیت و ${failed.length} نفر با خطا ثبت شدند.`);
  };

  // --- مدیریت نمایش مودال ---
  const showModal = (type) => {
    if (type === 'success') {
      setModalContent({ title: 'لیست ثبت نام های موفق', data: successfulRegistrations });
    } else {
      setModalContent({ title: 'لیست ثبت نام های ناموفق', data: unsuccessfulRegistrations });
    }
  };
  
  const registrationColumns = [
    { header: 'ردیف', accessor: 'id' },
    { header: 'نام', accessor: 'firstName' },
    { header: 'نام خانوادگی', accessor: 'lastName' },
    { header: 'جنسیت', accessor: 'gender' },
    { header: 'کد ملی / پاسپورت', accessor: 'nationalId' },
    { header: 'کد خانوار', accessor: 'householdCode' },
    { header: 'شماره همراه', accessor: 'mobile' },
    { header: 'کشور', accessor: 'country' },
    { header: 'استان', accessor: 'province' },
    { header: 'شهرستان', accessor: 'city' },
    { header: 'تاریخ تولد', accessor: 'birthDate' },
    { header: 'نوع ثبت', accessor: 'registrationType' },
  ];

  return (
    <div className="bg-gray-50  min-h-screen p-4 sm:p-6 lg:p-8" dir="rtl">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-red-700">سامانه ثبت نام گروهی هلال احمر</h1>
          <p className="text-gray-600 mt-2">ثبت نام اعضای جدید به صورت تکی یا گروهی از طریق فایل اکسل</p>
        </header>

        <main>
            <Card className="overflow-hidden shadow-lg">
                <Tabs defaultValue="single" className="w-[95%] mx-auto">
                    <TabsList className="grid !w-[95%] mx-auto grid-cols-2   p-1 h-auto">
                        <TabsTrigger value="group" className="py-2 data-[state=active]:bg-red-600 data-[state=active]:text-white">
                            <Upload className="me-2 h-5 w-5" />
                            ثبت نام گروهی (با اکسل)
                        </TabsTrigger>
                        <TabsTrigger value="single" className="py-2 data-[state=active]:bg-red-600 data-[state=active]:text-white">
                            <UserPlus className="ml-2 h-5 w-5" />
                            ثبت نام تکی
                        </TabsTrigger>
                    </TabsList>
                    <TabsContent value="single" className="p-6">
                        <form onSubmit={handleSubmit(onSingleSubmit)} className="space-y-6">
                            <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                               <Input dir="rtl" {...register("firstName", { required: true })} placeholder="نام*" />
                               <Input dir="rtl" {...register("lastName", { required: true })} placeholder="نام خانوادگی*" />
                               <Controller
                                   name="gender"
                                   control={control}
                                   render={({ field }) => (
                                    <Select  onValueChange={field.onChange} value={field.value}>
                                        <SelectTrigger dir="rtl" className="w-full"><SelectValue placeholder="جنسیت" /></SelectTrigger>
                                        <SelectContent dir="rtl"><SelectItem value="مرد">مرد</SelectItem><SelectItem value="زن">زن</SelectItem></SelectContent>
                                    </Select>
                                   )}
                               />
                               <Input dir="rtl"  {...register("nationalId", { required: true })} placeholder="کد ملی / شماره پاسپورت*" />
                               <Input dir="rtl" {...register("householdCode")} placeholder="کد خانوار" />
                               <Input dir="rtl" {...register("mobile")} type="tel" placeholder="شماره همراه" />
                               <Input dir="rtl" {...register("birthDate")} type="text" onFocus={(e) => e.target.type='date'} onBlur={(e) => e.target.type='text'} placeholder="تاریخ تولد" />
                               
                               <Controller
                                   name="country"
                                   control={control}
                                   render={({ field }) => (
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <SelectTrigger dir="rtl"  className="w-full"><SelectValue placeholder="کشور" /></SelectTrigger>
                                        <SelectContent dir="rtl">{countries.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                                    </Select>
                                   )}
                               />

                               <Controller
                                   name="province"
                                   control={control}
                                   render={({ field }) => (
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <SelectTrigger  dir="rtl" className="w-full"><SelectValue placeholder="استان" /></SelectTrigger>
                                        <SelectContent dir="rtl">{provinces.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
                                    </Select>
                                   )}
                               />

                               <Controller
                                   name="city"
                                   control={control}
                                   render={({ field }) => (
                                    <Select onValueChange={field.onChange} value={field.value} disabled={!selectedProvince}>
                                        <SelectTrigger dir="rtl"  className="w-full"><SelectValue placeholder="شهرستان" /></SelectTrigger>
                                        <SelectContent>{cities.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                                    </Select>
                                   )}
                               />

                               <Controller
                                   name="registrar"
                                   control={control}
                                   render={({ field }) => (
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <SelectTrigger dir="rtl"  className="w-full"><SelectValue placeholder="ثبت نام کننده" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem dir="rtl" value="ولی">ولی</SelectItem>
                                            <SelectItem dir="rtl" value="مربی">مربی</SelectItem>
                                            <SelectItem dir="rtl" value="رئیس شعبه">رئیس شعبه</SelectItem>
                                            <SelectItem dir="rtl" value="مسئول خانه هلال">مسئول خانه هلال</SelectItem>
                                            <SelectItem dir="rtl" value="دبیر">دبیر</SelectItem>
                                            <SelectItem dir="rtl" value="سایر">سایر</SelectItem>
                                        </SelectContent>
                                    </Select>
                                   )}
                               />
                            </div>
                             <Textarea dir="rtl" {...register("description")} placeholder="توضیحات..." className="min-h-[100px]" />
                            <Button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-lg py-6">ثبت</Button>
                        </form>
                    </TabsContent>
                    <TabsContent value="group" className="p-6">
                        <div className="text-center border-2 border-dashed border-gray-300 rounded-lg p-8">
                             <FileSpreadsheet className="mx-auto h-12 w-12 text-gray-400" />
                            <h3 className="mt-2 text-lg font-medium text-gray-900">فایل اکسل خود را بارگذاری کنید</h3>
                            <p className="mt-1 text-sm text-gray-500">فایل باید شامل ستون‌های مورد نیاز (نام، نام خانوادگی و ...) باشد.</p>
                            <div className="mt-6">
                               <Input id="excel-upload" type="file" accept=".xlsx, .xls" className="sr-only" onChange={handleExcelUpload} />
                               <label htmlFor="excel-upload" className="cursor-pointer inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700">
                                  <Upload className="ml-2 h-5 w-5" />
                                  انتخاب فایل
                               </label>
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>
            </Card>

            <div className="mt-8 grid md:grid-cols-2 grid-cols-1 w-fit mx-auto justify-center gap-4">
                 <Dialog>
                    <DialogTrigger asChild>
                        <Button variant="outline" className="border-green-500 text-green-600 hover:bg-green-50 hover:text-green-700" onClick={() => showModal('success')}>
                            <CheckCircle className="ml-2 h-5 w-5"/>
                            لیست ثبت نام های موفق ({successfulRegistrations.length})
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl" style={{ direction: 'rtl' }}>
                        <DialogHeader>
                            <DialogTitle>{modalContent.title}</DialogTitle>
                        </DialogHeader>
                        <div className="max-h-[60vh] overflow-y-auto">
                           <Table>
                            <TableHeader>
                                <TableRow>
                                    {registrationColumns.map(col => <TableHead key={col.accessor}>{col.header}</TableHead>)}
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {modalContent.data.map(item => (
                                    <TableRow key={item.id}>
                                        {registrationColumns.map(col => <TableCell key={col.accessor}>{item[col.accessor]}</TableCell>)}
                                    </TableRow>
                                ))}
                            </TableBody>
                           </Table>
                        </div>
                    </DialogContent>
                </Dialog>

                <Dialog>
                    <DialogTrigger asChild>
                         <Button variant="outline" className="border-red-500 text-red-600 hover:bg-red-50 hover:text-red-700" onClick={() => showModal('failure')}>
                            <XCircle className="ml-2 h-5 w-5"/>
                            لیست ثبت نام های ناموفق ({unsuccessfulRegistrations.length})
                        </Button>
                    </DialogTrigger>
                     <DialogContent className="max-w-4xl" style={{ direction: 'rtl' }}>
                        <DialogHeader>
                            <DialogTitle>{modalContent.title}</DialogTitle>
                        </DialogHeader>
                        <div className="max-h-[60vh] overflow-y-auto">
                           <Table>
                            <TableHeader>
                                <TableRow>
                                     {registrationColumns.map(col => <TableHead key={col.accessor}>{col.header}</TableHead>)}
                                     <TableHead>دلیل خطا</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {modalContent.data.map(item => (
                                    <TableRow key={item.id}>
                                         {registrationColumns.map(col => <TableCell key={col.accessor}>{item[col.accessor]}</TableCell>)}
                                         <TableCell>{item.reason}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                           </Table>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>
        </main>
      </div>
    </div>
  );
}
