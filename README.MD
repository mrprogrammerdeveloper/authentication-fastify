# Fastify Authentication API

یک سرویس احراز هویت (Authentication) امن و scalable built شده با **Fastify** که شامل ثبت‌نام، ورود، مدیریت توکن JWT و بازیابی رمز عبور از طریق ایمیل می‌شود. این پروژه از اصول امنیتی مدرن مانند هش کردن با Argon2 و توکن‌های امن استفاده می‌کند.

![Fastify](https://img.shields.io/badge/Fastify-000000?style=for-the-badge&logo=fastify&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens)
![Argon2](https://img.shields.io/badge/Argon2-4B0082?style=for-the-badge)

## ✨ ویژگی‌ها

-   **ثبت‌نام کاربر** - ایجاد حساب کاربری جدید با اعتبارسنجی داده‌های ورودی
-   **ورود کاربر** - احراز هویت و تولید توکن JWT
-   **مدیریت توکن‌ها** - تولید، verify و refresh توکن‌های دسترسی
-   **بازیابی رمز عبور** - ارسال ایمیل حاوی توکن بازیابی یکبارمصرف
-   **هش کردن امن** - استفاده از Argon2 برای هش کردن رمزهای عبور
-   **اعتبارسنجی درخواست‌ها** - validation جامع داده‌های ورودی با قابلیت‌های داخلی Fastify
-   **محیط امن** - پیاده‌سازی best practiceهای امنیتی

## 🛠️ تکنولوژی‌ها

-   **Fastify** - چارچوب وب سریع و کم‌حجم Node.js (همراه با validation داخلی)
-   **MongoDB Native Driver** - درایور رسمی MongoDB برای اتصال به دیتابیس
-   **Argon2** - الگوریتم برتر هش کردن رمزهای عبور
-   **JSON Web Tokens (JWT)** - برای مدیریت session و احراز هویت
-   **Nodemailer** - برای ارسال ایمیل‌های بازیابی رمز عبور

## 🚀 راه‌اندازی و نصب

### پیش‌نیازها

-   Node.js (version 18 یا بالاتر)
-   MongoDB (local یا Atlas)
-   npm

### نصب

1. **کلون کردن ریپازیتوری**
```bash
git clone [your-repo-url]
cd fastify-auth-api