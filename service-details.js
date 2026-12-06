/* =========================================
   UniServe - Service Details
   Frontend Only / LocalStorage
========================================= */

document.addEventListener("DOMContentLoaded", function () {
    renderServiceDetails();
});


/* =========================================
   Render Service Details
========================================= */

function renderServiceDetails() {

    const container = document.getElementById("serviceDetails");

    if (!container) return;

    const params = new URLSearchParams(window.location.search);

    const serviceId = params.get("id");

    const service = getServiceById(serviceId);

    if (!service) {

        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🔍</div>
                <h2>الخدمة غير موجودة</h2>
                <p>ربما تم حذف الخدمة أو أن الرابط غير صحيح.</p>
                <a href="services.html" class="register-btn">
                    العودة للخدمات
                </a>
            </div>
        `;

        return;
    }

    const category = getCategoryById(service.category);

    container.innerHTML = `

        <div class="details-layout">

            <div class="details-main">

                <div class="details-banner">

                    <div class="details-icon">
                        ${service.icon}
                    </div>

                    <div>
                        <span class="service-category">
                            ${escapeHTML(category?.name || "خدمات أخرى")}
                        </span>

                        <h1>${escapeHTML(service.title)}</h1>

                        <div class="service-rating">
                            ⭐ ${service.rating}
                            <span>(${service.reviews} تقييم)</span>
                        </div>
                    </div>

                </div>


                <section class="details-section">

                    <h2>وصف الخدمة</h2>

                    <p>
                        ${escapeHTML(service.description)}
                    </p>

                    <p>
                        هذه الخدمة مقدمة من أحد أعضاء منصة UniServe.
                        يمكنك إرسال طلب للحصول عليها والتواصل مع مقدمها
                        من خلال بيانات التواصل المتاحة.
                    </p>

                </section>


                <section class="details-section">

                    <h2>معلومات مقدم الخدمة</h2>

                    <div class="provider-information">

                        <div class="provider-avatar">
                            ${escapeHTML(service.provider.charAt(0))}
                        </div>

                        <div>
                            <h3>${escapeHTML(service.provider)}</h3>
                            <p>مقدم خدمة على UniServe</p>
                        </div>

                    </div>

                </section>

            </div>


            <aside class="details-sidebar">

                <div class="booking-card">

                    <span class="booking-label">
                        سعر الخدمة
                    </span>

                    <div class="booking-price">
                        ${service.price}
                        <span>جنيه</span>
                    </div>

                    <div class="booking-divider"></div>

                    <div class="booking-stat">
                        <span>التقييم</span>
                        <strong>⭐ ${service.rating}</strong>
                    </div>

                    <div class="booking-stat">
                        <span>عدد التقييمات</span>
                        <strong>${service.reviews}</strong>
                    </div>

                    <div class="booking-stat">
                        <span>التصنيف</span>
                        <strong>${escapeHTML(category?.name || "أخرى")}</strong>
                    </div>

                    <button
                        class="register-btn booking-button"
                        onclick="requestService(${service.id})">

                        اطلب الخدمة الآن

                    </button>

                    <p class="booking-note">
                        الطلب تجريبي ويتم حفظه على جهازك فقط.
                    </p>

                </div>

            </aside>

        </div>

    `;

}


/* =========================================
   Request Service
========================================= */

function requestService(serviceId) {

    const user = getCurrentUser();

    if (!user) {

        showNotification(
            "يجب تسجيل الدخول أولاً لطلب الخدمة.",
            "error"
        );

        setTimeout(() => {
            window.location.href = "login.html";
        }, 1200);

        return;
    }

    const service = getServiceById(serviceId);

    if (!service) {

        showNotification(
            "الخدمة غير موجودة.",
            "error"
        );

        return;
    }

    const confirmed = confirm(
        `هل تريد طلب خدمة: ${service.title}؟`
    );

    if (!confirmed) return;

    const requests = JSON.parse(
        localStorage.getItem("uniserve_requests") || "[]"
    );

    const newRequest = {

        id: Date.now(),

        serviceId: service.id,

        serviceTitle: service.title,

        provider: service.provider,

        price: service.price,

        userId: user.id,

        userName: user.name,

        status: "pending",

        createdAt: new Date().toISOString()

    };

    requests.push(newRequest);

    localStorage.setItem(
        "uniserve_requests",
        JSON.stringify(requests)
    );

    showNotification(
        "تم إرسال طلب الخدمة بنجاح.",
        "success"
    );

}


/* =========================================
   Get User Requests
========================================= */

function getUserRequests() {

    const user = getCurrentUser();

    if (!user) return [];

    const requests = JSON.parse(
        localStorage.getItem("uniserve_requests") || "[]"
    );

    return requests.filter(
        request => request.userId === user.id
    );

}
