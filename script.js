// ===== شاشة التحميل =====
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 1500);
});

// ===== التنقل والقائمة =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.getElementById('navbar');

// فتح/إغلاق القائمة في الموبايل
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// إغلاق القائمة عند النقر على رابط
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// تأثير شريط التنقل عند التمرير
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // إظهار زر العودة للأعلى
    const scrollToTop = document.getElementById('scrollToTop');
    if (window.scrollY > 300) {
        scrollToTop.classList.add('visible');
    } else {
        scrollToTop.classList.remove('visible');
    }
});

// ===== التمرير السلس =====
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

// ===== عداد الأرقام المتحرك =====
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// تشغيل العدادات عند الوصول للقسم
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                animateCounter(stat, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// ===== تأثيرات التمرير للعناصر =====
const fadeElements = document.querySelectorAll('.about-card, .service-card, .ai-tool-card, .activity-item, .testimonial-card, .video-card');

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in', 'visible');
            fadeObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px'
});

fadeElements.forEach(element => {
    element.classList.add('fade-in');
    fadeObserver.observe(element);
});

// ===== Particles Animation =====
function createParticles() {
    const particles = document.getElementById('particles');
    if (!particles) return;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 10 + 5 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = 'rgba(255, 255, 255, 0.3)';
        particle.style.borderRadius = '50%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animation = `floatRandom ${Math.random() * 10 + 10}s infinite`;
        particle.style.animationDelay = Math.random() * 5 + 's';
        particles.appendChild(particle);
    }
}

createParticles();

// ===== بيانات الخدمات التفصيلية =====
const servicesData = {
    academic: {
        title: 'الدعم الأكاديمي',
        description: 'نوفر برامج دعم أكاديمي شاملة لضمان تفوق ونجاح الطلاب ذوي الهمم في مسيرتهم التعليمية',
        image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800',
        details: [
            'جلسات تدريس فردية وجماعية مع معلمين متخصصين ذوي خبرة',
            'توفير المواد التعليمية بصيغ ميسرة (برايل، صوتية، مرئية، رقمية)',
            'مكتبة رقمية متخصصة تحتوي على آلاف الكتب والمراجع العلمية',
            'برامج تقوية في المواد الدراسية الصعبة مع متابعة دورية',
            'ورش عمل لتطوير المهارات الدراسية والبحثية والتفكير النقدي',
            'خدمات الترجمة للغة الإشارة في المحاضرات والندوات',
            'تسجيلات صوتية للمحاضرات والدروس بجودة عالية',
            'مساعدة في إعداد البحوث والمشاريع الجامعية والتخرج'
        ],
        features: [
            {
                title: 'جلسات فردية',
                description: 'تدريس خاص يراعي احتياجات كل طالب بشكل فردي'
            },
            {
                title: 'مواد ميسرة',
                description: 'محتوى تعليمي بصيغ متعددة تناسب جميع الاحتياجات'
            },
            {
                title: 'دعم مستمر',
                description: 'متابعة أكاديمية على مدار العام الدراسي'
            }
        ],
        stats: [
            { number: '200', label: 'طالب مستفيد' },
            { number: '50', label: 'جلسة شهرية' },
            { number: '95', label: 'نسبة النجاح %' }
        ],
        gallery: [
            'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400',
            'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400',
            'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=400',
            'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400'
        ]
    },
    accessibility: {
        title: 'تسهيل الوصول',
        description: 'نعمل على تحسين البنية التحتية للحرم الجامعي لضمان سهولة التنقل والوصول لجميع المرافق',
        image: 'https://images.unsplash.com/photo-1581594549595-35f6edc7b762?w=800',
        details: [
            'مسارات خاصة ومنحدرات للكراسي المتحركة في جميع المباني',
            'مصاعد حديثة مجهزة بأزرار برايل وإعلانات صوتية واضحة',
            'ممرات واسعة ومضاءة جيداً لسهولة التنقل والأمان',
            'لافتات إرشادية بلغة برايل في جميع أنحاء الحرم الجامعي',
            'أنظمة إرشاد صوتية في المباني الرئيسية والمكتبات',
            'مواقف سيارات مخصصة قريبة من المداخل الرئيسية',
            'دورات مياه مجهزة بالكامل لذوي الهمم بمعايير عالمية',
            'قاعات دراسية مجهزة بأنظمة صوتية متطورة وإضاءة مناسبة'
        ],
        features: [
            {
                title: 'بنية تحتية متطورة',
                description: 'مرافق حديثة تراعي جميع الاحتياجات الخاصة'
            },
            {
                title: 'تقنيات مساعدة',
                description: 'أنظمة ذكية لتسهيل التنقل والوصول'
            },
            {
                title: 'صيانة دورية',
                description: 'متابعة مستمرة لضمان الجودة والأمان'
            }
        ],
        stats: [
            { number: '15', label: 'مبنى تم تطويره' },
            { number: '30', label: 'مصعد مجهز' },
            { number: '100', label: 'لافتة برايل' }
        ],
        gallery: [
            'https://images.unsplash.com/photo-1581594549595-35f6edc7b762?w=400',
            'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?w=400',
            'https://images.unsplash.com/photo-1581594549595-35f6edc7b762?w=400',
            'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?w=400'
        ]
    },
    counseling: {
        title: 'الإرشاد النفسي',
        description: 'نقدم خدمات إرشاد نفسي واجتماعي متخصصة لدعم الصحة النفسية والتكيف الجامعي',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800',
        details: [
            'جلسات إرشاد نفسي فردية مع أخصائيين معتمدين ومتخصصين',
            'ورش عمل جماعية للصحة النفسية والعافية والتوازن',
            'برامج تطوير الثقة بالنفس والمهارات الاجتماعية والقيادية',
            'مجموعات دعم للطلاب وأسرهم للتواصل وتبادل الخبرات',
            'استشارات أسرية لتعزيز الدعم المنزلي والتفاهم',
            'برامج إدارة التوتر والقلق بتقنيات حديثة',
            'جلسات تأهيل نفسي بعد الأزمات والصدمات',
            'خدمات الإرشاد المهني والتوجيه الوظيفي المتخصص'
        ],
        features: [
            {
                title: 'أخصائيون معتمدون',
                description: 'فريق متخصص في الإرشاد النفسي والاجتماعي'
            },
            {
                title: 'سرية تامة',
                description: 'خصوصية وأمان في جميع الجلسات'
            },
            {
                title: 'برامج متنوعة',
                description: 'خدمات تناسب جميع الاحتياجات النفسية'
            }
        ],
        stats: [
            { number: '100', label: 'جلسة شهرية' },
            { number: '8', label: 'أخصائي نفسي' },
            { number: '90', label: 'رضا المستفيدين %' }
        ],
        gallery: [
            'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
            'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400',
            'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
            'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400'
        ]
    },
    training: {
        title: 'التدريب المهني',
        description: 'نوفر برامج تدريبية متخصصة لتنمية المهارات المهنية والإعداد لسوق العمل',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
        details: [
            'دورات تدريبية في المهارات الرقمية والحاسوبية المتقدمة',
            'ورش عمل لتطوير المهارات القيادية والإدارية والتنظيمية',
            'برامج ريادة الأعمال وإنشاء المشاريع الصغيرة والمتوسطة',
            'تدريب على كتابة السيرة الذاتية والمقابلات الشخصية الناجحة',
            'دورات في اللغات الأجنبية والتواصل الفعال والعرض',
            'شراكات مع الشركات لفرص التدريب العملي والتطبيقي',
            'برامج التوظيف والربط مع سوق العمل المحلي والدولي',
            'ورش عمل في المهارات الحرفية والفنية والإبداعية'
        ],
        features: [
            {
                title: 'دورات معتمدة',
                description: 'شهادات معترف بها من جهات رسمية'
            },
            {
                title: 'تدريب عملي',
                description: 'خبرة حقيقية في بيئة العمل الفعلية'
            },
            {
                title: 'فرص توظيف',
                description: 'ربط مباشر مع أصحاب العمل والشركات'
            }
        ],
        stats: [
            { number: '30', label: 'دورة سنوياً' },
            { number: '150', label: 'متدرب' },
            { number: '70', label: 'نسبة التوظيف %' }
        ],
        gallery: [
            'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400',
            'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400',
            'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400',
            'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400'
        ]
    },
    social: {
        title: 'الأنشطة الاجتماعية',
        description: 'ننظم فعاليات وأنشطة اجتماعية متنوعة لتعزيز التفاعل والاندماج المجتمعي',
        image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800',
        details: [
            'رحلات ترفيهية وتعليمية داخل وخارج المحافظة',
            'حفلات ومناسبات احتفالية بالأعياد والمناسبات الوطنية',
            'أنشطة جماعية لبناء الصداقات والعلاقات الاجتماعية',
            'برامج تبادل ثقافي مع جامعات أخرى محلية ودولية',
            'مسابقات وجوائز في مختلف المجالات الأكاديمية والفنية',
            'معسكرات صيفية وشتوية للتدريب والترفيه',
            'فعاليات خيرية وتطوعية لخدمة المجتمع',
            'أمسيات ثقافية وفنية وموسيقية متنوعة'
        ],
        features: [
            {
                title: 'تنوع الفعاليات',
                description: 'أنشطة تناسب جميع الاهتمامات والأعمار'
            },
            {
                title: 'بيئة آمنة',
                description: 'فعاليات منظمة ومؤمنة بالكامل'
            },
            {
                title: 'مشاركة واسعة',
                description: 'فرص للتفاعل مع المجتمع الجامعي'
            }
        ],
        stats: [
            { number: '20', label: 'فعالية سنوياً' },
            { number: '300', label: 'مشارك' },
            { number: '15', label: 'رحلة' }
        ],
        gallery: [
            'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400',
            'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400',
            'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400',
            'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400'
        ]
    },
    technology: {
        title: 'التكنولوجيا المساعدة',
        description: 'نوفر أحدث الأدوات والبرامج التكنولوجية المساعدة لتسهيل التعلم والمشاركة',
        image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800',
        details: [
            'أجهزة قراءة الشاشة للمكفوفين وضعاف البصر بتقنيات حديثة',
            'لوحات مفاتيح خاصة ومعدلة حسب الاحتياجات الفردية',
            'برامج تحويل النص إلى كلام بجودة عالية وأصوات طبيعية',
            'تطبيقات الذكاء الاصطناعي للتعلم والتواصل والترجمة',
            'أدوات التواصل البديل والمعزز (AAC) المتطورة',
            'أجهزة تكبير الشاشة والنصوص بدقة عالية',
            'برامج التعرف على الصوت والإملاء بدقة 99%',
            'تقنيات التحكم بالعين والحركة للأشخاص ذوي الإعاقة الحركية'
        ],
        features: [
            {
                title: 'تقنيات حديثة',
                description: 'أحدث الأجهزة والبرامج المساعدة'
            },
            {
                title: 'تدريب متخصص',
                description: 'دورات لاستخدام التقنيات بكفاءة'
            },
            {
                title: 'دعم فني',
                description: 'مساعدة تقنية على مدار الساعة'
            }
        ],
        stats: [
            { number: '50', label: 'جهاز متاح' },
            { number: '20', label: 'برنامج مساعد' },
            { number: '100', label: 'مستخدم نشط' }
        ],
        gallery: [
            'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400',
            'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400',
            'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400',
            'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400'
        ]
    }
};

// ===== بيانات الأنشطة التفصيلية =====
const activitiesData = {
    workshops: {
        title: 'ورش العمل التدريبية',
        description: 'نقدم ورش عمل متنوعة لتنمية المهارات الشخصية والمهنية والإبداعية',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
        details: [
            'ورش المهارات الحياتية اليومية والاستقلالية والتنظيم',
            'دورات الحاسب الآلي من المستوى الأساسي للمتقدم والاحترافي',
            'تدريب شامل على لغة الإشارة للصم وضعاف السمع',
            'ورش الفنون والحرف اليدوية والإبداعية المتنوعة',
            'برامج تعليم اللغات الأجنبية (إنجليزي، فرنسي، ألماني)',
            'ورش الكتابة الإبداعية والتعبير الأدبي والشعري',
            'دورات التصوير الفوتوغرافي والفيديو والمونتاج',
            'ورش الموسيقى والعزف على الآلات الموسيقية المختلفة'
        ],
        schedule: [
            { day: 'الأحد', time: '10:00 ص - 12:00 م', workshop: 'الحاسب الآلي' },
            { day: 'الاثنين', time: '2:00 م - 4:00 م', workshop: 'لغة الإشارة' },
            { day: 'الثلاثاء', time: '10:00 ص - 12:00 م', workshop: 'الفنون والحرف' },
            { day: 'الأربعاء', time: '2:00 م - 4:00 م', workshop: 'اللغة الإنجليزية' },
            { day: 'الخميس', time: '10:00 ص - 12:00 م', workshop: 'الكتابة الإبداعية' }
        ],
        achievements: [
            '150+ طالب أكمل ورش العمل بنجاح وحصل على شهادات',
            '25 ورشة عمل متخصصة على مدار العام الدراسي',
            '95% نسبة رضا المشاركين عن جودة الورش',
            '10 شهادات معتمدة تم منحها من جهات رسمية'
        ],
        stats: [
            { number: '150', label: 'مشارك' },
            { number: '25', label: 'ورشة عمل' },
            { number: '95', label: 'رضا المشاركين %' }
        ],
        gallery: [
            'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400',
            'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400',
            'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400',
            'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400'
        ]
    },
    events: {
        title: 'الفعاليات التوعوية',
        description: 'ننظم فعاليات توعوية شاملة لنشر الوعي بقضايا ذوي الهمم في المجتمع الجامعي',
        image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800',
        details: [
            'محاضرات توعوية مع خبراء ومتخصصين دوليين ومحليين',
            'معارض تثقيفية تفاعلية حول حقوق ذوي الهمم',
            'حملات على وسائل التواصل الاجتماعي للتوعية',
            'ندوات مع قصص نجاح ملهمة لذوي الهمم',
            'أيام مفتوحة للتعريف بالمبادرة وخدماتها',
            'مؤتمرات سنوية حول الدمج والشمول الاجتماعي',
            'ورش عمل للتوعية بلغة الإشارة للمجتمع',
            'فعاليات اليوم العالمي لذوي الهمم بمشاركة واسعة'
        ],
        upcomingEvents: [
            { date: '15 يناير 2025', title: 'محاضرة: التكنولوجيا المساعدة', speaker: 'د. أحمد محمود - خبير دولي' },
            { date: '22 يناير 2025', title: 'معرض: إنجازات ذوي الهمم', location: 'القاعة الكبرى - مبنى الإدارة' },
            { date: '5 فبراير 2025', title: 'ندوة: قصص نجاح ملهمة', speaker: 'مجموعة من الخريجين المتميزين' },
            { date: '20 فبراير 2025', title: 'يوم مفتوح: تعرف على المبادرة', location: 'الحرم الجامعي - كلية الآداب' }
        ],
        impact: [
            '1000+ شخص حضر الفعاليات التوعوية خلال العام',
            '15 محاضرة توعوية مع خبراء محليين ودوليين',
            '5 معارض تثقيفية كبرى بمشاركة واسعة',
            'تغطية إعلامية في 10 منصات محلية ودولية'
        ],
        stats: [
            { number: '1000', label: 'حضور' },
            { number: '15', label: 'محاضرة' },
            { number: '5', label: 'معرض' }
        ],
        gallery: [
            'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400',
            'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400',
            'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400',
            'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400'
        ]
    },
    sports: {
        title: 'الأنشطة الرياضية',
        description: 'نشجع على ممارسة الرياضة من خلال أنشطة ومسابقات رياضية متنوعة ومناسبة',
        image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800',
        details: [
            'كرة السلة على الكراسي المتحركة مع فريق محترف ومدرب',
            'ألعاب القوى المعدلة حسب القدرات الفردية',
            'السباحة العلاجية والترفيهية في مسبح مجهز بالكامل',
            'اليوجا والتأمل لتحسين الصحة النفسية والجسدية',
            'تنس الطاولة والريشة الطائرة بمعدات احترافية',
            'رياضة المشي والجري في مسارات آمنة ومجهزة',
            'تمارين اللياقة البدنية المخصصة مع مدربين',
            'مسابقات رياضية دورية مع جوائز قيمة ومحفزة'
        ],
        teams: [
            { sport: 'كرة السلة', members: '15 لاعب', achievements: '3 ميداليات ذهبية' },
            { sport: 'ألعاب القوى', members: '20 لاعب', achievements: '2 ميداليات فضية' },
            { sport: 'السباحة', members: '12 سباح', achievements: '5 أرقام قياسية جديدة' },
            { sport: 'تنس الطاولة', members: '10 لاعبين', achievements: 'بطولة الجامعة 2024' }
        ],
        achievements: [
            '5 ميداليات في بطولات إقليمية ودولية',
            '50+ رياضي نشط في المبادرة على مدار العام',
            '3 أرقام قياسية جديدة على مستوى الجامعات',
            'مشاركة في 8 بطولات خارجية محلية ودولية'
        ],
        stats: [
            { number: '50', label: 'رياضي' },
            { number: '5', label: 'ميداليات' },
            { number: '8', label: 'بطولة' }
        ],
        gallery: [
            'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400',
            'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=400',
            'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400',
            'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=400'
        ]
    },
    cultural: {
        title: 'الأنشطة الثقافية',
        description: 'نوفر منصات للتعبير الفني والإبداعي من خلال أنشطة ثقافية متنوعة',
        image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800',
        details: [
            'معارض فنية لعرض أعمال الطلاب الإبداعية والمتميزة',
            'عروض مسرحية تفاعلية ومسرح الظل والعرائس',
            'حفلات موسيقية وعروض غنائية بمشاركة فنانين محترفين',
            'مسابقات أدبية في الشعر والقصة القصيرة والرواية',
            'ورش الرسم والنحت والفنون التشكيلية المتنوعة',
            'أمسيات شعرية وأدبية شهرية مع شعراء معروفين',
            'عروض الأفلام الوثائقية والنقاشات الثقافية',
            'مهرجانات ثقافية سنوية كبرى بمشاركة دولية'
        ],
        exhibitions: [
            { title: 'معرض الفنون التشكيلية السنوي', date: 'مارس 2025', artists: '25 فنان مشارك' },
            { title: 'عرض مسرحي: أحلامنا لا تنتهي', date: 'أبريل 2025', participants: '30 ممثل موهوب' },
            { title: 'حفل موسيقي: ألحان الأمل والتفاؤل', date: 'مايو 2025', musicians: '15 موسيقي محترف' },
            { title: 'مسابقة الشعر والأدب الكبرى', date: 'يونيو 2025', participants: '50 مشارك متميز' }
        ],
        achievements: [
            '150+ فنان شارك في الأنشطة الثقافية المختلفة',
            '12 معرض فني خلال العام بمشاركة واسعة',
            '8 عروض مسرحية ناجحة حظيت بإشادة كبيرة',
            '5 جوائز في مسابقات خارجية محلية ودولية'
        ],
        stats: [
            { number: '150', label: 'فنان' },
            { number: '12', label: 'معرض' },
            { number: '8', label: 'عرض مسرحي' }
        ],
        gallery: [
            'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400',
            'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400',
            'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400',
            'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400'
        ]
    }
};

// ===== عرض تفاصيل الخدمة =====
function showServiceDetails(serviceId) {
    const service = servicesData[serviceId];
    if (!service) return;

    const modal = document.getElementById('serviceModal');
    const modalContent = document.getElementById('serviceModalContent');

    let detailsHTML = `
        <h2>${service.title}</h2>
        <img src="${service.image}" alt="${service.title}" class="modal-image">
        <p>${service.description}</p>
        
        <h3>ما نقدمه:</h3>
        <ul>
            ${service.details.map(detail => `<li>${detail}</li>`).join('')}
        </ul>
        
        <h3>مميزات الخدمة:</h3>
        <div class="modal-stats">
            ${service.features.map(feature => `
                <div class="modal-stat">
                    <h4>${feature.title}</h4>
                    <p>${feature.description}</p>
                </div>
            `).join('')}
        </div>
        
        <h3>إحصائيات الخدمة:</h3>
        <div class="modal-stats">
            ${service.stats.map(stat => `
                <div class="modal-stat">
                    <div class="modal-stat-number">${stat.number}+</div>
                    <div class="modal-stat-label">${stat.label}</div>
                </div>
            `).join('')}
        </div>
        
        <h3>معرض الصور:</h3>
        <div class="modal-gallery">
            ${service.gallery.map(img => `<img src="${img}" alt="${service.title}">`).join('')}
        </div>
    `;

    modalContent.innerHTML = detailsHTML;
    modal.classList.add('active');
}

// ===== عرض تفاصيل النشاط =====
function showActivityDetails(activityId) {
    const activity = activitiesData[activityId];
    if (!activity) return;

    const modal = document.getElementById('activityModal');
    const modalContent = document.getElementById('activityModalContent');

    let detailsHTML = `
        <h2>${activity.title}</h2>
        <img src="${activity.image}" alt="${activity.title}" class="modal-image">
        <p>${activity.description}</p>
        
        <h3>أنشطتنا:</h3>
        <ul>
            ${activity.details.map(detail => `<li>${detail}</li>`).join('')}
        </ul>
    `;

    // إضافة محتوى خاص لكل نشاط
    if (activity.schedule) {
        detailsHTML += `
            <h3>الجدول الزمني:</h3>
            <ul>
                ${activity.schedule.map(item => `
                    <li><strong>${item.day}:</strong> ${item.time} - ${item.workshop}</li>
                `).join('')}
            </ul>
        `;
    }

    if (activity.upcomingEvents) {
        detailsHTML += `
            <h3>الفعاليات القادمة:</h3>
            <ul>
                ${activity.upcomingEvents.map(event => `
                    <li><strong>${event.date}:</strong> ${event.title} ${event.speaker ? '- ' + event.speaker : ''} ${event.location ? '- ' + event.location : ''}</li>
                `).join('')}
            </ul>
        `;
    }

    if (activity.teams) {
        detailsHTML += `
            <h3>فرقنا الرياضية:</h3>
            <ul>
                ${activity.teams.map(team => `
                    <li><strong>${team.sport}:</strong> ${team.members} - ${team.achievements}</li>
                `).join('')}
            </ul>
        `;
    }

    if (activity.exhibitions) {
        detailsHTML += `
            <h3>الفعاليات القادمة:</h3>
            <ul>
                ${activity.exhibitions.map(exhibition => `
                    <li><strong>${exhibition.title}</strong> - ${exhibition.date} (${exhibition.artists || exhibition.participants || exhibition.musicians})</li>
                `).join('')}
            </ul>
        `;
    }

    if (activity.achievements || activity.impact) {
        const achievementsList = activity.achievements || activity.impact;
        detailsHTML += `
            <h3>إنجازاتنا:</h3>
            <ul>
                ${achievementsList.map(achievement => `<li>${achievement}</li>`).join('')}
            </ul>
        `;
    }

    if (activity.stats) {
        detailsHTML += `
            <h3>إحصائيات النشاط:</h3>
            <div class="modal-stats">
                ${activity.stats.map(stat => `
                    <div class="modal-stat">
                        <div class="modal-stat-number">${stat.number}+</div>
                        <div class="modal-stat-label">${stat.label}</div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    if (activity.gallery) {
        detailsHTML += `
            <h3>معرض الصور:</h3>
            <div class="modal-gallery">
                ${activity.gallery.map(img => `<img src="${img}" alt="${activity.title}">`).join('')}
            </div>
        `;
    }

    modalContent.innerHTML = detailsHTML;
    modal.classList.add('active');
}

// ===== إغلاق Modal =====
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('active');
}

// إغلاق Modal عند النقر خارج المحتوى
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});

// إغلاق Modal بزر Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('active');
        });
    }
});

// ===== معالجة النماذج =====
const volunteerForm = document.getElementById('volunteerForm');
const contactForm = document.getElementById('contactForm');

volunteerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(volunteerForm);
    const data = Object.fromEntries(formData);
    
    // هنا يمكن إرسال البيانات إلى الخادم
    console.log('بيانات التطوع:', data);
    
    // عرض رسالة نجاح
    alert('شكراً لاهتمامك بالتطوع معنا! سنتواصل معك قريباً عبر البريد الإلكتروني أو الهاتف.');
    volunteerForm.reset();
});

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // هنا يمكن إرسال البيانات إلى الخادم
    console.log('بيانات التواصل:', data);
    
    // عرض رسالة نجاح
    alert('تم إرسال رسالتك بنجاح! سنرد عليك في أقرب وقت ممكن خلال 24-48 ساعة.');
    contactForm.reset();
});

// ===== زر العودة للأعلى =====
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ===== مشغل YouTube - فتح في نافذة جديدة =====
// الحل البديل: فتح الفيديوهات مباشرة على يوتيوب في نافذة جديدة
function initYouTubePlayers() {
    console.log('🎬 تهيئة روابط الفيديو...');
    
    const videoWrappers = document.querySelectorAll('.video-wrapper[data-video-id]');
    console.log(`📹 تم العثور على ${videoWrappers.length} فيديو`);
    
    videoWrappers.forEach((wrapper, index) => {
        const videoId = wrapper.dataset.videoId;
        const title = wrapper.dataset.title || 'فيديو يوتيوب';
        const thumbBtn = wrapper.querySelector('.video-thumb');

        if (!thumbBtn || !videoId) {
            console.warn(`⚠️ فيديو ${index + 1}: بيانات ناقصة`);
            return;
        }

        console.log(`✅ فيديو ${index + 1}: ${videoId} - ${title}`);

        // تحويل الزر إلى رابط يفتح في نافذة جديدة
        thumbBtn.style.cursor = 'pointer';
        
        thumbBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;
            console.log(`▶️ فتح الفيديو: ${youtubeUrl}`);
            window.open(youtubeUrl, '_blank');
        });

        // دعم لوحة المفاتيح
        thumbBtn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;
                console.log(`⌨️ فتح الفيديو بلوحة المفاتيح: ${youtubeUrl}`);
                window.open(youtubeUrl, '_blank');
            }
        });
    });
    
    console.log('✅ اكتمل تهيئة جميع روابط الفيديو');
}

// تهيئة روابط الفيديو عند تحميل DOM
document.addEventListener('DOMContentLoaded', () => {
    console.log('📄 DOM تم تحميله - تهيئة الفيديوهات...');
    initYouTubePlayers();
});

// تهيئة روابط الفيديو عند تحميل النافذة
window.addEventListener('load', () => {
    console.log('🌐 النافذة تم تحميلها - إعادة تهيئة الفيديوهات...');
    initYouTubePlayers();
});

// ===== جعل الوظائف متاحة عالمياً =====
window.showServiceDetails = showServiceDetails;
window.showActivityDetails = showActivityDetails;
window.closeModal = closeModal;
window.scrollToTop = scrollToTop;

console.log('✅ تم تحميل جميع السكريبتات بنجاح - الموقع جاهز!');