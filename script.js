// تشغيل مكتبة الأنيميشن
AOS.init({
    duration: 1000,
    once: true
});

// نظام الدارك واللايت مود
const themeBtn = document.getElementById('theme-btn');
const body = document.body;
const icon = themeBtn.querySelector('i');

themeBtn.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    
    if (body.classList.contains('dark-theme')) {
        icon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('portfolio-theme', 'dark');
    } else {
        icon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('portfolio-theme', 'light');
    }
});

// حفظ الثيم المفضل للمستخدم
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light') {
    body.classList.remove('dark-theme');
    icon.classList.replace('fa-moon', 'fa-sun');
}