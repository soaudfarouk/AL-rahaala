// ========== الدوال المشتركة بين كل الصفحات ==========

// تفعيل الوضع الليلي/النهاري
function setupThemeToggle() {
    const themeBtn = document.querySelector('.theme-btn');
    const body = document.body;

    if (themeBtn) {
        themeBtn.addEventListener('click', function() {
            body.setAttribute('data-theme', 
                body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'
            );
            
            // تغيير الأيقونة
            const icon = this.querySelector('i');
            if (body.getAttribute('data-theme') === 'dark') {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            } else {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            }
        });
    }
}
// العداد المتحرك - علشان يشتغل في كل الصفحات
function animateCounter(counter) {
    const target = parseInt(counter.getAttribute('data-count'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        counter.textContent = Math.floor(current).toLocaleString();
    }, 16);
}

function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8 &&
        rect.bottom >= 0
    );
}

let countersAnimated = false;

function checkCountersAnimation() {
    const counters = document.querySelectorAll('.achievement-number');
    const aboutSection = document.getElementById('about') || document.querySelector('.services-achievements');
    
    if (aboutSection && !countersAnimated && isElementInViewport(aboutSection)) {
        counters.forEach(counter => {
            animateCounter(counter);
        });
        countersAnimated = true;
    }
}

// نضيف متابعة التمرير للعداد في الـ global
window.addEventListener('scroll', checkCountersAnimation);
window.addEventListener('load', checkCountersAnimation);

// زر الرجوع للأعلى
function setupScrollTop() {
    const scrollTopBtn = document.querySelector('.scroll-top-btn');

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // إظهار/إخفاء زر الرجوع للأعلى
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollTopBtn.style.display = 'flex';
            } else {
                scrollTopBtn.style.display = 'none';
            }
        });
    }
}

// الأزرار العائمة
function setupFloatingButtons() {
    // زر الواتساب
    document.querySelector('.whatsapp-btn')?.addEventListener('click', function() {
        window.open('https://wa.me/966551234567', '_blank');
    });

    // زر الفيسبوك
    document.querySelector('.facebook-btn')?.addEventListener('click', function() {
        window.open('https://facebook.com/alrahaala', '_blank');
    });

    // زر الهاتف
    document.querySelector('.phone-btn')?.addEventListener('click', function() {
        window.location.href = 'tel:+966171234567';
    });
}

// تأثيرات التمرير السلس للروابط
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// تفعيل رابط مصمم الموقع في الفوتر
function setupDesignerLink() {
    document.querySelector('.designer-link')?.addEventListener('click', function(e) {
        e.preventDefault();
        window.location.href = 'mailto:designer@alrahaala.com?subject=تصميم الموقع - استفسار';
    });
}

// تفعيل كل الدوال المشتركة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    setupThemeToggle();
    setupScrollTop();
    setupFloatingButtons();
    setupSmoothScroll();
    setupDesignerLink();
    
    console.log('Global JS loaded successfully!');
});