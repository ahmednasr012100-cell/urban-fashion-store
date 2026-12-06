/* =========================================
   UniServe - Main Data
   Frontend Only - No Database
========================================= */

const categories = [
    {
        id: "design",
        name: "التصميم والجرافيك",
        icon: "🎨",
        description: "تصميمات احترافية ومشاريع إبداعية"
    },
    {
        id: "programming",
        name: "البرمجة والتطوير",
        icon: "💻",
        description: "مواقع وتطبيقات وحلول تقنية"
    },
    {
        id: "education",
        name: "التعليم والدروس",
        icon: "📚",
        description: "مساعدة تعليمية وشرح المواد"
    },
    {
        id: "writing",
        name: "الكتابة والترجمة",
        icon: "✍️",
        description: "كتابة المحتوى والترجمة والتدقيق"
    },
    {
        id: "marketing",
        name: "التسويق الإلكتروني",
        icon: "📈",
        description: "إدارة الصفحات والتسويق الرقمي"
    },
    {
        id: "other",
        name: "خدمات أخرى",
        icon: "🛠️",
        description: "خدمات متنوعة يحتاجها الطلاب"
    }
];


/* =========================================
   Services Data
========================================= */

const services = [
    {
        id: 1,
        title: "تصميم موقع إلكتروني احترافي",
        description: "تصميم وتطوير مواقع إلكترونية متجاوبة تناسب جميع الأجهزة.",
        category: "programming",
        provider: "أحمد محمد",
        price: 500,
        rating: 4.9,
        reviews: 24,
        icon: "💻",
        featured: true,
        popular: true
    },

    {
        id: 2,
        title: "تصميم لوجو وهوية بصرية",
        description: "تصميم شعار احترافي يعبر عن نشاطك التجاري أو مشروعك.",
        category: "design",
        provider: "محمد علي",
        price: 150,
        rating: 4.8,
        reviews: 18,
        icon: "🎨",
        featured: true,
        popular: false
    },

    {
        id: 3,
        title: "شرح مواد البرمجة",
        description: "شرح مبسط لمواد البرمجة ومساعدة في فهم الأكواد والتطبيقات.",
        category: "education",
        provider: "محمود خالد",
        price: 100,
        rating: 5.0,
        reviews: 32,
        icon: "📚",
        featured: true,
        popular: true
    },

    {
        id: 4,
        title: "كتابة الأبحاث والتقارير",
        description: "تنسيق وإعداد الأبحاث والتقارير الجامعية بشكل منظم.",
        category: "writing",
        provider: "سارة أحمد",
        price: 120,
        rating: 4.7,
        reviews: 15,
        icon: "✍️",
        featured: false,
        popular: false
    },

    {
        id: 5,
        title: "إدارة صفحات التواصل الاجتماعي",
        description: "إدارة صفحات السوشيال ميديا وإنشاء محتوى جذاب.",
        category: "marketing",
        provider: "عمر حسن",
        price: 300,
        rating: 4.9,
        reviews: 21,
        icon: "📱",
        featured: true,
        popular: true
    },

    {
        id: 6,
        title: "تصميم عروض PowerPoint",
        description: "إعداد عروض تقديمية احترافية للمشاريع والمحاضرات.",
        category: "design",
        provider: "نور محمد",
        price: 100,
        rating: 4.8,
        reviews: 12,
        icon: "📊",
        featured: false,
        popular: false
    },

    {
        id: 7,
        title: "ترجمة الملفات والمستندات",
        description: "ترجمة النصوص والمستندات من الإنجليزية إلى العربية والعكس.",
        category: "writing",
        provider: "يوسف أحمد",
        price: 80,
        rating: 4.6,
        reviews: 9,
        icon: "🌍",
        featured: false,
        popular: false
    },

    {
        id: 8,
        title: "حل المشكلات التقنية",
        description: "مساعدة في حل المشكلات التقنية وإعداد الأجهزة والبرامج.",
        category: "other",
        provider: "كريم محمود",
        price: 75,
        rating: 4.9,
        reviews: 17,
        icon: "🛠️",
        featured: false,
        popular: true
    }
];


/* =========================================
   Get Services
========================================= */

function getServices() {
    return services;
}


/* =========================================
   Get Service By ID
========================================= */

function getServiceById(id) {
    return services.find(service => service.id === Number(id));
}


/* =========================================
   Get Category By ID
========================================= */

function getCategoryById(id) {
    return categories.find(category => category.id === id);
}


/* =========================================
   Service Card Component
========================================= */

function serviceCard(service) {

    return `
        <div class="service-card">

            <div class="service-card-top">

                <div class="service-icon">
                    ${service.icon}
                </div>

                ${service.featured
                    ? '<span class="featured-badge">مميز</span>'
                    : ''
                }

            </div>

            <div class="service-card-content">

                <span class="service-category">
                    ${getCategoryById(service.category)?.name || "خدمات أخرى"}
                </span>

                <h3>${service.title}</h3>

                <p>${service.description}</p>

                <div class="service-provider">
                    <span>👤</span>
                    <span>${service.provider}</span>
                </div>

                <div class="service-rating">
                    ⭐ ${service.rating}
                    <span>(${service.reviews} تقييم)</span>
                </div>

            </div>

            <div class="service-card-footer">

                <div class="service-price">
                    <strong>${service.price}</strong>
                    <span>جنيه</span>
                </div>

                <a href="service-details.html?id=${service.id}"
                   class="service-btn">
                    عرض التفاصيل
                </a>

            </div>

        </div>
    `;
}
