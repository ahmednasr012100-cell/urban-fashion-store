/* =========================================
   UniServe - Admin Dashboard
   Frontend Only / LocalStorage
========================================= */

const ADMIN_SERVICES_KEY = "uniserve_admin_services";


document.addEventListener("DOMContentLoaded", function () {

    initializeAdmin();

});


/* =========================================
   Initialize Admin
========================================= */

function initializeAdmin() {

    const dashboard = document.getElementById("adminDashboard");

    if (!dashboard) return;

    loadAdminServices();

    renderAdminStats();

    renderAdminServices();

    renderAdminRequests();

    renderAdminMessages();

    initializeAdminServiceForm();

}


/* =========================================
   Load Admin Services
========================================= */

function loadAdminServices() {

    const savedServices = localStorage.getItem(ADMIN_SERVICES_KEY);

    if (!savedServices) {

        localStorage.setItem(
            ADMIN_SERVICES_KEY,
            JSON.stringify(getServices())
        );

    }

}


/* =========================================
   Get Admin Services
========================================= */

function getAdminServices() {

    return JSON.parse(
        localStorage.getItem(ADMIN_SERVICES_KEY) || "[]"
    );

}


/* =========================================
   Save Admin Services
========================================= */

function saveAdminServices(servicesList) {

    localStorage.setItem(
        ADMIN_SERVICES_KEY,
        JSON.stringify(servicesList)
    );

}


/* =========================================
   Dashboard Statistics
========================================= */

function renderAdminStats() {

    const services = getAdminServices();

    const requests = JSON.parse(
        localStorage.getItem("uniserve_requests") || "[]"
    );

    const messages = JSON.parse(
        localStorage.getItem("uniserve_messages") || "[]"
    );

    const users = getUsers();

    const elements = {

        services: document.getElementById("adminServicesCount"),

        users: document.getElementById("adminUsersCount"),

        requests: document.getElementById("adminRequestsCount"),

        messages: document.getElementById("adminMessagesCount")

    };

    if (elements.services) {
        elements.services.textContent = services.length;
    }

    if (elements.users) {
        elements.users.textContent = users.length;
    }

    if (elements.requests) {
        elements.requests.textContent = requests.length;
    }

    if (elements.messages) {
        elements.messages.textContent = messages.length;
    }

}


/* =========================================
   Render Services
========================================= */

function renderAdminServices() {

    const container = document.getElementById("adminServices");

    if (!container) return;

    const services = getAdminServices();

    if (services.length === 0) {

        container.innerHTML = `
            <div class="empty-state">
                <h3>لا توجد خدمات</h3>
                <p>لم تتم إضافة أي خدمات حتى الآن.</p>
            </div>
        `;

        return;

    }

    container.innerHTML = services.map(service => `

        <div class="admin-service-card">

            <div class="admin-service-info">

                <div class="service-icon">
                    ${escapeHTML(service.icon || "🛠️")}
                </div>

                <div>

                    <h3>${escapeHTML(service.title)}</h3>

                    <p>
                        ${escapeHTML(service.provider)}
                    </p>

                    <strong>
                        ${service.price} جنيه
                    </strong>

                </div>

            </div>

            <button
                class="delete-btn"
                onclick="deleteAdminService(${service.id})">

                حذف الخدمة

            </button>

        </div>

    `).join("");

}


/* =========================================
   Add New Service
========================================= */

function initializeAdminServiceForm() {

    const form = document.getElementById("adminServiceForm");

    if (!form) return;

    form.addEventListener("submit", addAdminService);

}


function addAdminService(event) {

    event.preventDefault();

    const title = document.getElementById("adminServiceTitle")?.value.trim();

    const description = document.getElementById("adminServiceDescription")?.value.trim();

    const category = document.getElementById("adminServiceCategory")?.value;

    const provider = document.getElementById("adminServiceProvider")?.value.trim();

    const price = Number(document.getElementById("adminServicePrice")?.value);

    if (!title || !description || !category || !provider || price <= 0) {

        showNotification(
            "يرجى إدخال بيانات الخدمة بشكل صحيح.",
            "error"
        );

        return;

    }

    const services = getAdminServices();

    const newService = {

        id: Date.now(),

        title,

        description,

        category,

        provider,

        price,

        rating: 0,

        reviews: 0,

        icon: "🛠️",

        featured: false,

        popular: false

    };

    services.push(newService);

    saveAdminServices(services);

    event.target.reset();

    renderAdminServices();

    renderAdminStats();

    showNotification(
        "تمت إضافة الخدمة بنجاح.",
        "success"
    );

}


/* =========================================
   Delete Service
========================================= */

function deleteAdminService(serviceId) {

    const confirmed = confirm(
        "هل أنت متأكد من حذف هذه الخدمة؟"
    );

    if (!confirmed) return;

    const services = getAdminServices();

    const updatedServices = services.filter(
        service => service.id !== serviceId
    );

    saveAdminServices(updatedServices);

    renderAdminServices();

    renderAdminStats();

    showNotification(
        "تم حذف الخدمة.",
        "success"
    );

}


/* =========================================
   Render Requests
========================================= */

function renderAdminRequests() {

    const container = document.getElementById("adminRequests");

    if (!container) return;

    const requests = JSON.parse(
        localStorage.getItem("uniserve_requests") || "[]"
    );

    if (requests.length === 0) {

        container.innerHTML = `
            <p class="empty-message">
                لا توجد طلبات حتى الآن.
            </p>
        `;

        return;

    }

    container.innerHTML = requests.map(request => `

        <div class="admin-request-card">

            <h3>
                ${escapeHTML(request.serviceTitle)}
            </h3>

            <p>
                العميل: ${escapeHTML(request.userName)}
            </p>

            <p>
                مقدم الخدمة: ${escapeHTML(request.provider)}
            </p>

            <p>
                السعر: ${request.price} جنيه
            </p>

            <span class="request-status ${getStatusClass(request.status)}">
                ${getStatusText(request.status)}
            </span>

            <div class="admin-request-actions">

                <button
                    onclick="updateRequestStatus(${request.id}, 'accepted')">

                    قبول

                </button>

                <button
                    onclick="updateRequestStatus(${request.id}, 'completed')">

                    مكتمل

                </button>

                <button
                    onclick="updateRequestStatus(${request.id}, 'cancelled')">

                    إلغاء

                </button>

            </div>

        </div>

    `).join("");

}


/* =========================================
   Update Request Status
========================================= */

function updateRequestStatus(requestId, status) {

    const validStatuses = [
        "pending",
        "accepted",
        "completed",
        "cancelled"
    ];

    if (!validStatuses.includes(status)) return;

    const requests = JSON.parse(
        localStorage.getItem("uniserve_requests") || "[]"
    );

    const updatedRequests = requests.map(request => {

        if (request.id === requestId) {

            return {
                ...request,
                status
            };

        }

        return request;

    });

    localStorage.setItem(
        "uniserve_requests",
        JSON.stringify(updatedRequests)
    );

    renderAdminRequests();

    showNotification(
        "تم تحديث حالة الطلب.",
        "success"
    );

}


/* =========================================
   Render Messages
========================================= */

function renderAdminMessages() {

    const container = document.getElementById("adminMessages");

    if (!container) return;

    const messages = JSON.parse(
        localStorage.getItem("uniserve_messages") || "[]"
    );

    if (messages.length === 0) {

        container.innerHTML = `
            <p class="empty-message">
                لا توجد رسائل واردة.
            </p>
        `;

        return;

    }

    container.innerHTML = messages.map(message => `

        <div class="admin-message-card">

            <h3>${escapeHTML(message.subject)}</h3>

            <p>
                الاسم: ${escapeHTML(message.name)}
            </p>

            <p>
                البريد: ${escapeHTML(message.email)}
            </p>

            <p>
                ${escapeHTML(message.message)}
            </p>

            <small>
                ${new Date(message.createdAt).toLocaleDateString("ar-EG")}
            </small>

        </div>

    `).join("");

}
