/* =========================================
   UniServe - Layout System
========================================= */

// =========================================
// 1. Navbar
// =========================================

function renderNavbar() {
    const navbar = document.getElementById("navbar");

    if (!navbar) return;

    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    navbar.innerHTML = `
        <div class="container nav-container">

            <a href="index.html" class="logo">
                <span class="logo-icon">U</span>
                <span>Uni<span class="logo-highlight">Serve</span></span>
            </a>

            <button class="menu-toggle" id="menuToggle"
                aria-label="فتح القائمة"
                aria-expanded="false">
                <span></span>
                <span></span>
                <span></span>
            </button>

            <nav class="nav-links" id="navLinks">

                <a href="index.html" class="${currentPage === "index.html" ? "active" : ""}">
                    الرئيسية
                </a>

                <a href="services.html" class="${currentPage === "services.html" ? "active" : ""}">
                    الخدمات
                </a>

                <a href="add-service.html" class="${currentPage === "add-service.html" ? "active" : ""}">
                    أضف خدمتك
                </a>

                <a href="about.html" class="${currentPage === "about.html" ? "active" : ""}">
                    من نحن
                </a>

                <a href="contact.html" class="${currentPage === "contact.html" ? "active" : ""}">
                    تواصل معنا
                </a>

                <div class="nav-auth" id="navAuth">

                    <a href="login.html" class="btn btn-outline">
                        تسجيل الدخول
                    </a>

                    <a href="register.html" class="btn btn-primary">
                        إنشاء حساب
                    </a>

                </div>

            </nav>

        </div>
    `;

    initializeMobileMenu();
    updateAuthUI();
}


// =========================================
// 2. Footer
// =========================================

function renderFooter() {
    const footer = document.getElementById("footer");

    if (!footer) return;

    footer.innerHTML = `

        <div class="container">

            <div class="footer-grid">

                <div class="footer-about">

                    <a href="index.html" class="logo footer-logo">
                        <span class="logo-icon">U</span>
                        <span>Uni<span class="logo-highlight">Serve</span></span>
                    </a>

                    <p>
                        منصة UniServe تجمع مهارات الطلاب وخدماتهم
                        في مكان واحد، وتساعدهم على تبادل الخبرات
                        وبناء فرص جديدة.
                    </p>

                </div>

                <div class="footer-links">

                    <h3>روابط سريعة</h3>

                    <a href="index.html">الرئيسية</a>
                    <a href="services.html">تصفح الخدمات</a>
                    <a href="add-service.html">أضف خدمتك</a>
                    <a href="about.html">من نحن</a>

                </div>

                <div class="footer-links">

                    <h3>المساعدة</h3>

                    <a href="contact.html">تواصل معنا</a>
                    <a href="login.html">تسجيل الدخول</a>
                    <a href="register.html">إنشاء حساب</a>

                </div>

            </div>

            <div class="footer-bottom">

                <p>
                    © ${new Date().getFullYear()} UniServe.
                    جميع الحقوق محفوظة.
                </p>

                <span>صُنع لخدمة المجتمع الطلابي ❤️</span>

            </div>

        </div>
    `;
}


// =========================================
// 3. Mobile Menu
// =========================================

function initializeMobileMenu() {
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (!menuToggle || !navLinks) return;

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


// =========================================
// 4. Authentication UI
// =========================================

function updateAuthUI() {

    const navAuth = document.getElementById("navAuth");

    if (!navAuth) return;

    let session = null;

    try {
        session = JSON.parse(
            localStorage.getItem("uniserve_current_user")
        );
    } catch (error) {
        session = null;
    }

    if (session && session.email) {

        navAuth.innerHTML = `

            <a href="profile.html" class="btn btn-outline">
                حسابي
            </a>

            <button class="btn btn-primary" id="logoutButton">
                تسجيل الخروج
            </button>

        `;

        const logoutButton = document.getElementById("logoutButton");

        logoutButton.addEventListener("click", () => {

            localStorage.removeItem("uniserve_current_user");

            window.location.href = "index.html";

        });

    } else {

        navAuth.innerHTML = `

            <a href="login.html" class="btn btn-outline">
                تسجيل الدخول
            </a>

            <a href="register.html" class="btn btn-primary">
                إنشاء حساب
            </a>

        `;

    }

}


// =========================================
// 5. Initialize Layout
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    renderNavbar();

    renderFooter();

});
