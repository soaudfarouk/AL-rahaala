// ========== سكريبتات الصفحة الرئيسية فقط ==========
// أنيميشن دخول الخدمات
function animateServices() {
    const serviceItems = document.querySelectorAll('.service-item');
    
    serviceItems.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        const isInViewport = rect.top < window.innerHeight * 0.8 && rect.bottom >= 0;
        
        if (isInViewport && !item.classList.contains('animated')) {
            setTimeout(() => {
                item.classList.add('animated');
                item.classList.add(`animate__${item.getAttribute('data-animation')}`);
            }, index * 200);
        }
    });
}

// أنيميشن المقالات
function animateArticles() {
    const articleCards = document.querySelectorAll('.article-card');
    
    articleCards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const isInViewport = rect.top < window.innerHeight * 0.8 && rect.bottom >= 0;
        
        if (isInViewport && !card.classList.contains('animated')) {
            const delay = card.getAttribute('data-delay') || 0;
            setTimeout(() => {
                card.classList.add('animated');
                card.classList.add('animate__fadeInUp');
            }, parseInt(delay));
        }
    });
}

// تحديث الرابط النشط في النافبار
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}


// تفعيل أزرار الصفحة الرئيسية
function setupHomeButtons() {
    // زر عرض جميع الخدمات - هيودينا لصفحة الخدمات
    document.querySelector('.btn-all-services')?.addEventListener('click', function() {
        window.location.href = 'pages/services.html';
    });

    // زر عرض جميع الفروع - هيودينا لصفحة الفروع
    document.querySelector('.btn-all-branches')?.addEventListener('click', function() {
        window.location.href = 'pages/branches.html';
    });

    // زر عرض جميع المقالات - هيودينا لصفحة المقالات
    document.querySelector('.btn-all-articles')?.addEventListener('click', function() {
        window.location.href = 'pages/articles.html';
    });

    // أزرار اعرف المزيد في الخدمات (الصفحة الرئيسية)
    document.querySelectorAll('.service-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            window.location.href = 'pages/services.html';
        });
    });

    // أزرار اقرأ المزيد في المقالات - هتفتح المقال نفسه
    document.querySelectorAll('.article-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const articleTitle = this.closest('.article-content').querySelector('.article-title').textContent;
            
            // هنعمل redirect لصفحة المقالات مع باراميتر علشان نعرف أي مقال نفتح
            window.location.href = `pages/articles.html?article=${encodeURIComponent(articleTitle)}`;
        });
    });

    // زر فتح الخريطة - هيودينا لخريطة الفروع
    document.querySelector('.btn-open-map')?.addEventListener('click', function() {
        window.location.href = 'pages/branches.html#map-section';
    });

    // أزرار اتصل بنا في الهيدر والفوتر
    document.querySelectorAll('.btn-contact').forEach(btn => {
        btn.addEventListener('click', function() {
            window.location.href = 'pages/contact.html';
        });
    });
}

// ندعي الفنكشن لما الصفحة تحمل
document.addEventListener('DOMContentLoaded', function() {
    setupHomeButtons();
});
// تفعيل كل دوال الصفحة الرئيسية
document.addEventListener('DOMContentLoaded', function() {
    setupHomeButtons();
    
    // متابعة التمرير للأنيميشن
    window.addEventListener('scroll', function() {
        updateActiveNavLink();
        checkCountersAnimation();
        animateServices();
        animateArticles();
    });

    // تفعيل مرة واحدة عند التحميل
    window.addEventListener('load', function() {
        checkCountersAnimation();
        animateServices();
        animateArticles();
    });
    
    console.log('Home page JS loaded successfully!');
});

 document.addEventListener('DOMContentLoaded', function() {
    setupHomeButtons();
    
    // كود الموديل مباشرة هنا
    document.querySelectorAll('.service-read-more')?.forEach(btn => {
        btn.addEventListener('click', function() {
            const modalId = this.getAttribute('data-modal');
            document.getElementById(modalId)?.classList.add('active');
        });
    });

    document.querySelectorAll('.close-btn')?.forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.service-modal')?.classList.remove('active');
        });
    });

    document.querySelectorAll('.modal-overlay')?.forEach(overlay => {
        overlay.addEventListener('click', function() {
            this.closest('.service-modal')?.classList.remove('active');
        });
    });
});
// كود تجريبي للتأكد
function testModals() {
    console.log('عدد أزرار اقرأ المزيد:', document.querySelectorAll('.service-read-more').length);
    console.log('عدد الموديلات:', document.querySelectorAll('.service-modal').length);
    
    // نتأكد من كل زر وموديل
    document.querySelectorAll('.service-read-more').forEach(btn => {
        const modalId = btn.getAttribute('data-modal');
        const modal = document.getElementById(modalId);
        console.log(`الزر ${modalId} -> الموديل ${modal ? 'موجود' : 'مش موجود'}`);
    });
}

// نستدعيها بعد تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    testModals();
});
// نظام الأكورديون لصفحة المقالات
function setupArticlesAccordion() {
    document.querySelectorAll('.article-header').forEach(header => {
        header.addEventListener('click', function() {
            const articleItem = this.parentElement;
            const content = articleItem.querySelector('.article-content');
            const icon = this.querySelector('.article-icon');
            
            // إغلاق كل المقالات الأخرى
            document.querySelectorAll('.article-content').forEach(item => {
                if (item !== content) {
                    item.classList.remove('active');
                    item.previousElementSibling.classList.remove('active');
                }
            });
            
            // فتح/غلق المقال الحالي
            this.classList.toggle('active');
            content.classList.toggle('active');
        });
    });
}

// نظام الإعجابات
function setupLikeButtons() {
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const countSpan = this.querySelector('.like-count');
            let count = parseInt(countSpan.textContent);
            const icon = this.querySelector('i');
            
            if (this.classList.contains('liked')) {
                count--;
                this.classList.remove('liked');
                icon.className = 'far fa-heart';
            } else {
                count++;
                this.classList.add('liked');
                icon.className = 'fas fa-heart';
            }
            
            countSpan.textContent = count;
        });
    });
}

// نظام البحث
function setupSearch() {
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase().trim();
            document.querySelectorAll('.article-item').forEach(item => {
                const title = item.querySelector('.article-title').textContent.toLowerCase();
                const content = item.querySelector('.article-content').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || content.includes(searchTerm)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }
}

// تشغيل كل الأنظمة عندما تحمل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    setupArticlesAccordion();
    setupLikeButtons();
    setupSearch();
});
// نظام الأكورديون مع أنيميشنز
function setupArticlesAccordion() {
    document.querySelectorAll('.article-header').forEach(header => {
        header.addEventListener('click', function() {
            const articleItem = this.parentElement;
            const content = articleItem.querySelector('.article-content');
            const icon = this.querySelector('.article-icon i');
            
            // أنيميشن الأيقونة
            icon.style.transform = 'rotate(180deg)';
            
            // إغلاق المقالات الأخرى
            document.querySelectorAll('.article-content').forEach(item => {
                if (item !== content) {
                    item.classList.remove('active');
                    item.previousElementSibling.classList.remove('active');
                    item.previousElementSibling.querySelector('.article-icon i').style.transform = 'rotate(0deg)';
                }
            });
            
            // فتح/غلق المقال الحالي
            this.classList.toggle('active');
            content.classList.toggle('active');
            
            if (!content.classList.contains('active')) {
                icon.style.transform = 'rotate(0deg)';
            }
        });
    });
}

// نظام الظهور عند التمرير
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, observerOptions);

    // مراقبة العناصر التي لها أنيميشن
    document.querySelectorAll('.article-item').forEach(item => {
        observer.observe(item);
    });
}
// تحسينات للشاشات الصغيرة
function setupMobileOptimizations() {
    // منع zoom على input focus في الموبايل
    if (window.innerWidth <= 768) {
        document.querySelectorAll('input, select, textarea').forEach(element => {
            element.addEventListener('focus', () => {
                element.style.fontSize = '16px'; // يمنع zoom في iOS
            });
        });
    }
    
    // تحسين scroll smooth للشاشات الصغيرة
    if ('scrollBehavior' in document.documentElement.style) {
        // المتصفح يدعم smooth scroll natively
    } else {
        // fallback للقدم
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }
}

// إضافة touch events للكروت
function setupTouchInteractions() {
    document.querySelectorAll('.step-card, .achievement-card').forEach(card => {
        card.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        card.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// تشغيل التحسينات
document.addEventListener('DOMContentLoaded', function() {
    setupMobileOptimizations();
    setupTouchInteractions();
});
