/* =========================================
   UniServe - My Requests
   Frontend Only / LocalStorage
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const container = document.getElementById("myRequests");

    if (!container) return;

    if (!isLoggedIn()) {
        window.location.href = "login.html";
        return;
    }

    renderMyRequests();

});


/* =========================================
   Render My Requests
========================================= */

function renderMyRequests() {

    const container = document.getElementById("myRequests");

    if (!container) return;

    const requests = getUserRequests();

    if (requests.length === 0) {

        container.innerHTML = `

            <div class="empty-state">

                <div class="empty-icon">📋</div>

                <h2>لا توجد طلبات حتى الآن</h2>

                <p>
                    لم تقم بطلب أي خدمة حتى الآن.
                    استكشف الخدمات المتاحة وابدأ الآن.
                </p>

                <a href="services.html" class="register-btn">
                    استكشف الخدمات
                </a>

            </div>

        `;

        return;

    }

    const sortedRequests = [...requests].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    container.innerHTML = sortedRequests.map(request => `

        <div class="request-card">

            <div class="request-header">

                <div class="request-icon">
                    📦
                </div>

                <div class="request-title">

                    <h3>
                        ${escapeHTML(request.serviceTitle)}
                    </h3>

                    <p>
                        مقدم الخدمة: ${escapeHTML(request.provider)}
                    </p>

                </div>

                <span class="request-status ${getStatusClass(request.status)}">

                    ${getStatusText(request.status)}

                </span>

            </div>


            <div class="request-information">

                <div>
                    <span>رقم الطلب</span>
                    <strong>#${request.id}</strong>
                </div>

                <div>
                    <span>السعر</span>
                    <strong>${request.price} جنيه</strong>
                </div>

                <div>
                    <span>تاريخ الطلب</span>
                    <strong>${formatRequestDate(request.createdAt)}</strong>
                </div>

            </div>


            <div class="request-actions">

                <button
                    class="cancel-request-btn"
                    onclick="cancelRequest(${request.id})"
                    ${request.status !== "pending" ? "disabled" : ""}>

                    إلغاء الطلب

                </button>

            </div>

        </div>

    `).join("");

}


/* =========================================
   Status Text
========================================= */

function getStatusText(status) {

    const statuses = {

        pending: "قيد الانتظار",

        accepted: "تم القبول",

        completed: "مكتمل",

        cancelled: "ملغي"

    };

    return statuses[status] || "غير معروف";

}


/* =========================================
   Status CSS Class
========================================= */

function getStatusClass(status) {

    const classes = {

        pending: "status-pending",

        accepted: "status-accepted",

        completed: "status-completed",

        cancelled: "status-cancelled"

    };

    return classes[status] || "";

}


/* =========================================
   Format Date
========================================= */

function formatRequestDate(date) {

    return new Date(date).toLocaleDateString("ar-EG", {

        year: "numeric",

        month: "long",

        day: "numeric"

    });

}


/* =========================================
   Cancel Request
========================================= */

function cancelRequest(requestId) {

    const confirmed = confirm(
        "هل أنت متأكد من إلغاء هذا الطلب؟"
    );

    if (!confirmed) return;

    const requests = JSON.parse(
        localStorage.getItem("uniserve_requests") || "[]"
    );

    const updatedRequests = requests.map(request => {

        if (
            request.id === requestId &&
            request.status === "pending"
        ) {

            return {
                ...request,
                status: "cancelled"
            };

        }

        return request;

    });

    localStorage.setItem(
        "uniserve_requests",
        JSON.stringify(updatedRequests)
    );

    showNotification(
        "تم تحديث حالة الطلب.",
        "success"
    );

    renderMyRequests();

}
