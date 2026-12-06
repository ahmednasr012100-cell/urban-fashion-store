/* =========================================
   UniServe - Main Data File
   HTML + CSS + JavaScript
========================================= */

// =========================================
// 1. Categories
// =========================================

const categories = [
    {
        id: "programming",
        name: "البرمجة والتطوير",
        icon: "💻",
        short: "برمجة وتطوير المواقع والتطبيقات",
        description: "خدمات البرمجة وتطوير المواقع والتطبيقات."
    },
    {
        id: "design",
        name: "التصميم والجرافيك",
        icon: "🎨",
        short: "تصميمات إبداعية واحترافية",
        description: "خدمات التصميم والجرافيك والهوية البصرية."
    },
    {
        id: "translation",
        name: "الترجمة",
        icon: "🌍",
        short: "ترجمة النصوص والملفات",
        description: "خدمات الترجمة والتدقيق اللغوي."
    },
    {
        id: "education",
        name: "التعليم والتدريب",
        icon: "📚",
        short: "شرح ومساعدة أكاديمية",
        description: "خدمات التعليم والتدريب والمساعدة الدراسية."
    },
    {
        id: "marketing",
        name: "التسويق الإلكتروني",
        icon: "📈",
        short: "تسويق وإدارة صفحات",
        description: "خدمات التسويق الرقمي وإدارة المحتوى."
    },
    {
        id: "other",
        name: "خدمات أخرى",
        icon: "⚡",
        short: "مهارات وخدمات متنوعة",
        description: "مجموعة متنوعة من الخدمات الطلابية."
    }
];


// =========================================
// 2. Default Services
// =========================================

const defaultServices = [
    {
        id: 1,
        title: "تصميم وتطوير موقع إلكتروني",
        category: "programming",
        description: "تصميم موقع إلكتروني متجاوب يعمل على الهاتف والكمبيوتر بتصميم عصري.",
        price: 500,
        provider: "أحمد",
        rating: 4.9,
        reviews: 12,
        icon: "🌐",
        featured: true
    },
    {
        id: 2,
        title: "تصميم شعار احترافي",
        category: "design",
        description: "تصميم شعار مميز يعبر عن هوية مشروعك أو علامتك التجارية.",
        price: 150,
        provider: "محمد",
        rating: 4.8,
        reviews: 8,
        icon: "🎨",
        featured: true
    },
    {
        id: 3,
        title: "ترجمة ملفات ومستندات",
        category: "translation",
        description: "ترجمة النصوص والمستندات من العربية إلى الإنجليزية والعكس.",
        price: 100,
        provider: "سارة",
        rating: 4.7,
        reviews: 6,
        icon: "🌍",
        featured: true
    },
    {
        id: 4,
        title: "شرح أساسيات البرمجة",
        category: "education",
        description: "شرح مبسط لأساسيات البرمجة ومساعدة المبتدئين على التعلم.",
        price: 120,
        provider: "عمر",
        rating: 4.9,
        reviews: 10,
        icon: "👨‍💻",
        featured: false
    },
    {
        id: 5,
        title: "إدارة صفحات التواصل الاجتماعي",
        category: "marketing",
        description: "إدارة صفحات التواصل الاجتماعي وتجهيز المنشورات والمحتوى.",
        price: 250,
        provider: "مريم",
        rating: 4.6,
        reviews: 5,
        icon: "📱",
        featured: false
    },
    {
        id: 6,
        title: "إعداد العروض التقديمية",
        category: "other",
        description: "إنشاء عروض تقديمية منظمة واحترافية للمشروعات الجامعية.",
        price: 100,
        provider: "يوسف",
        rating: 4.8,
        reviews: 7,
        icon: "📊",
        featured: false
    }
];


// =========================================
// 3. Storage
// =========================================

const SERVICES_STORAGE_KEY = "uniserve_admin_services";

function getServices() {
    try {
        const savedServices = localStorage.getItem(SERVICES_STORAGE_KEY);

        if (savedServices) {
            const parsedServices = JSON.parse(savedServices);

            if (Array.isArray(parsedServices)) {
                return parsedServices;
            }
        }
    } catch (error) {
        console.error("Error loading services:", error);
    }

    return defaultServices;
}


// =========================================
// 4. Get Service By ID
// =========================================

function getServiceById(id) {
    return getServices().find(service => String(service.id) === String(id));
}


// =========================================
// 5. Get Category By ID
// =========================================

function getCategoryById(id) {
    return categories.find(category => category.id === id);
}


// =========================================
// 6. Escape HTML
// =========================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[char];
    });
}


// =========================================
// 7. Service Card
// =========================================

function serviceCard(service) {
    const category = getCategoryById(service.category);

    return `
        <article class="service-card">

            <div class="service-card-top">

                <div class="service-icon">
                    ${escapeHTML(service.icon || "⚡")}
                </div>

                <span class="service-category">
                    ${escapeHTML(category ? category.name : "خدمات أخرى")}
                </span>

            </div>

            <div class="service-card-content">

                <h3>
                    ${escapeHTML(service.title)}
                </h3>

                <p>
                    ${escapeHTML(service.description)}
                </p>

                <div class="service-rating">
                    ⭐ ${escapeHTML(service.rating || 0)}
                    <span>
                        (${escapeHTML(service.reviews || 0)} تقييم)
                    </span>
                </div>

            </div>

            <div class="service-card-footer">

                <div class="service-price">
                    <strong>
                        ${escapeHTML(service.price || 0)}
                    </strong>
                    <span>جنيه
