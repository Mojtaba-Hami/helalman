import React from 'react';
import CoursesClient from '@/components/courses/CoursesClient';
import { initialCoursesData } from '@/data/coursesData';

export const metadata = {
  title: "دوره‌های آموزشی - هلال احمر جمهوری اسلامی ایران",
  description: "مرکز آموزش داوطلبان هلال احمر - دوره‌های کمک‌های اولیه، آمادگی در حوادث و سایر دوره‌های تخصصی",
  keywords: "آموزش، دوره، کمک‌های اولیه، امداد، نجات، داوطلب، هلال احمر",
};

export default function CoursesPage() {
  return <CoursesClient initialCourses={initialCoursesData} />;
}

