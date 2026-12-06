/* =========================================
   UniServe - Layout
   Navbar & Footer
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    renderNavbar();
    renderFooter();
    initializeMobileMenu();

});


/* =========================================
   Navbar
========================================= */

function renderNavbar() {

    const navbar = document.getElementById("navbar");

    if (!navbar) return;

    const currentPage = window.location.pathname.split("/").pop();

    navbar.innerHTML = `

        <header class="main-header">

            <div class="container navbar-container">

                <a href="index.html" class="logo">
                    <span class="logo-icon">U</span>

                    <span class="logo-text">
                        Uni<span>Serve</span>
                    </span>
                </a>


                <button class="menu-toggle"
                        id="menuToggle"
                        aria-label="فتح القائمة">
                    ☰
                </button>


                <nav class="nav-links" id="navLinks">

                    <a href="index.html"
                       class="${currentPage === "index.html" || currentPage === "" ? "active" : ""}">
                        الرئيسية
                    </a>

                    <a href="services.html"
                       class="${currentPage === "services.html" ? "active" : ""}">
                        الخدمات
                    </a>

                    <a href="about.html"
                       class="${currentPage === "about.html" ? "active" : ""}">
                        من نحن
                    </a>

                    <a href="contact.html"
                       class="${currentPage === "contact.html" ? "active" : ""}">
                        تواصل معنا
                    </a>

                </nav>


                <div class="nav-actions">

                    <a href="login.html" class="login-btn">
                        تسجيل الدخول
                    </a>

                    <a href="register.html" class="register-btn">
                        ابدأ الآن
                    </a>

                </div>

            </div>

        </header>

    `;

}


/* =========================================
   Footer
========================================= */

function renderFooter() {

    const footer = document.getElementById("footer");

    if (!footer) return;

    footer.innerHTML = `

        <footer class="main-footer">

            <div class="container">

                <div class="footer-content">


                    <div class="footer-about">

                        <a href="index.html" class="logo footer-logo">

                            <span class="logo-icon">U</span>

                            <span class="logo-text">
                                Uni<span>Serve</span>
                            </span>

                        </a>

                        <p>
                            منصة UniServe تجمع الطلاب ومقدمي الخدمات
                            في مكان واحد، لتبادل المهارات وتقديم
                            الخدمات الجامعية بسهولة.
                        </p>

                    </div>



                    <div class="footer-links">

                        <h3>روابط سريعة</h3>

                        <a href="index.html">الرئيسية</a>
                        <a href="services.html">الخدمات</a>
                        <a href="about.html">من نحن</a>
                        <a href="contact.html">تواصل معنا</a>

                    </div>



                    <div class="footer-links">

                        <h3>حسابك</h3>

                        <a href="login.html">تسجيل الدخول</a>
                        <a href="register.html">إنشاء حساب</a>
                        <a href="profile.html">الملف الشخصي</a>

                    </div>



                    <div class="footer-links">

                        <h3>تواصل معنا</h3>

                        <a href="mailto:info@uniserve.com">
                            البريد الإلكتروني
                        </a>

                        <a href="contact.html">
                            الدعم والمساعدة
                        </a>

                    </div>


                </div>


                <div class="footer-bottom">

                    <p>
                        © ${new Date().getFullYear()} UniServe.
                        جميع الحقوق محفوظة.
                    </p>

                    <p>
                        صُنع لخدمة المجتمع الجامعي ❤️
                    </p>

                </div>

            </div>

        </footer>

    `;

}


/* =========================================
   Mobile Menu
========================================= */

function initializeMobileMenu() {

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (!menuToggle || !navLinks) return;

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("show");

        menuToggle.textContent =
            navLinks.classList.contains("show") ? "✕" : "☰";

    });


    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function () {

            navLinks.classList.remove("show");
            menuToggle.textContent = "☰";

        });

    });

}
