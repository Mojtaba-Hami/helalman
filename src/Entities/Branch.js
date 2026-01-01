// src/Entities/Branch.js

// ۱. داده‌ها را از فایل JSON تمیز شده خود وارد می‌کنیم
import branchesData from './Branch.json';

class Branch {
  // سازنده کلاس که پراپرتی‌ها را بر اساس داده‌های JSON مقداردهی می‌کند
  constructor({ id, name, province, city, address, phone, emergency_phone, services, coordinates, working_hours }) {
    this.id = id;
    this.name = name;
    this.province = province;
    this.city = city;
    this.address = address;
    this.phone = phone;
    this.emergency_phone = emergency_phone;
    this.services = services;
    this.coordinates = coordinates;
    this.working_hours = working_hours;
  }

  /**
   * این متد لیستی از تمام شعب را از فایل محلی Branch.json برمی‌گرداند.
   * @returns {Promise<Branch[]>}
   */
  static async list() {
    // ما با یک Promise شبیه‌سازی می‌کنیم که انگار داده‌ها از یک API گرفته می‌شوند
    // تا ساختار کد شما در آینده قابل تغییر به API باشد.
    return new Promise(resolve => {
      // فایل JSON ما حالا مستقیماً یک آرایه از شعب است
      const branchInstances = branchesData.map(
        branchData => new Branch(branchData)
      );
      resolve(branchInstances);
    });
  }
}

// کلاس Branch را به عنوان خروجی پیش‌فرض فایل قرار می‌دهیم
export default Branch;

