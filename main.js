/* =========================================
   UniServe - Main JavaScript
   Homepage Functionality
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    renderCategories();
    renderFeaturedServices();
    updateStatistics();
    initializeSearch();
    initializeScrollEffects();

});


/* =========================================
   Render Categories
========================================= */

function renderCategories() {

    const categoriesContainer =
        document.getElementById("categoriesContainer");

    if (!categoriesContainer) return;

    categoriesContainer.innerHTML = categories.map(category => `

        <a href="services.html?category=${category.id}"
           class="category-card">

            <div class="category-icon">
                ${category.icon}
            </div>

            <h3>${category.name}</h3>

            <p>${category.description}</p>

            <span class="category-arrow">←</span>

        </a>

    `).join("");

}


/* =========================================
   Render Featured Services
========================================= */

function renderFeaturedServices() {

    const servicesContainer =
        document.getElementById("featuredServices");

    if (!servicesContainer) return;

    const featuredServices = getServices()
        .filter(service => service.featured);

    if (featuredServices.length === 0) {

        servicesContainer.innerHTML = `
            <p class="empty-message">
                لا توجد خدمات متاحة حاليًا.
            </p>
        `;

        return;
    }

    servicesContainer.innerHTML =
        featuredServices.map(service => serviceCard(service)).join("");

}


/* =========================================
   Update Statistics
========================================= */

function updateStatistics() {

    const servicesCount =
        document.getElementById("servicesCount");

    const categoriesCount =
        document.getElementById("categoriesCount");

    const studentsCount =
        document.getElementById("studentsCount");

    const providersCount =
        document.getElementById("providersCount");


    if (servicesCount) {
        servicesCount.textContent = services.length + "+";
    }

    if (categoriesCount) {
        categoriesCount.textContent = categories.length + "+";
    }

    if (studentsCount) {
        studentsCount.textContent = "500+";
    }

    if (providersCount) {
        providersCount.textContent = "100+";
    }

}


/* =========================================
   Search Functionality
========================================= */

function initializeSearch() {

    const searchInput =
        document.getElementById("heroSearch");

    const searchButton =
        document.getElementById("searchButton");

    if (!searchInput) return;


    function performSearch() {

        const query = searchInput.value.trim();

        if (query.length === 0) {

            searchInput.focus();

            return;
        }

        window.location.href =
            "services.html?search=" + encodeURIComponent(query);

    }


    if (searchButton) {

        searchButton.addEventListener("click", performSearch);

    }


    searchInput.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {

            performSearch();

        }

    });

}


/* =========================================
   Scroll Effects
========================================= */

function initializeScrollEffects() {

    const elements = document.querySelectorAll(
        ".category-card, .service-card, .stat-card"
    );

    if (!("IntersectionObserver" in window)) {

        elements.forEach(element => {
            element.classList.add("visible");
        });

        return;
    }

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.1
        }
    );


    elements.forEach(element => {

        observer.observe(element);

    });

}


/* =========================================
   Newsletter Subscription
   Local Demo Only
========================================= */

function subscribeNewsletter(event) {

    event.preventDefault();

    const emailInput =
        document.getElementById("newsletterEmail");

    if (!emailInput) return;

    const email = emailInput.value.trim();

    if (!email) {

        showNotification("من فضلك أدخل البريد الإلكتروني.", "error");

        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        showNotification("البريد الإلكتروني غير صحيح.", "error");

        return;
    }

    const subscribers = JSON.parse(
        localStorage.getItem("uniserve_subscribers") || "[]"
    );

    if (subscribers.includes(email)) {

        showNotification("هذا البريد مسجل بالفعل.", "error");

        return;
    }

    subscribers.push(email);

    localStorage.setItem(
        "uniserve_subscribers",
        JSON.stringify(subscribers)
    );

    emailInput.value = "";

    showNotification(
        "تم التسجيل بنجاح! شكرًا لانضمامك.",
        "success"
    );

}


/* =========================================
   Notification System
========================================= */

function showNotification(message, type = "success") {

    let notification =
        document.getElementById("notification");

    if (!notification) {

        notification = document.createElement("div");

        notification.id = "notification";

        document.body.appendChild(notification);

    }

    notification.className = "notification " + type;

    notification.textContent = message;

    notification.classList.add("show");

    clearTimeout(window.notificationTimer);

    window.notificationTimer = setTimeout(() => {

        notification.classList.remove("show");

    }, 3000);

}
