/* =========================================
   UniServe - User Profile
   Frontend Only
========================================= */


/* =========================================
   Initialize Profile Page
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const profileContainer =
        document.getElementById("profileContainer");

    if (!profileContainer) return;

    const user = getCurrentUser();

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    renderProfile(user);

});


/* =========================================
   Render Profile
========================================= */

function renderProfile(user) {

    const container =
        document.getElementById("profileContainer");

    if (!container) return;

    const initial = user.name
        ? user.name.trim().charAt(0).toUpperCase()
        : "U";

    container.innerHTML = `

        <div class="profile-card">

            <div class="profile-header">

                <div class="profile-avatar">
                    ${escapeHTML(initial)}
                </div>

                <div class="profile-heading">

                    <h2>${escapeHTML(user.name)}</h2>

                    <p>عضو في منصة UniServe</p>

                    <span class="profile-role">
                        ${user.role === "provider"
                            ? "مقدم خدمة"
                            : "طالب"}
                    </span>

                </div>

            </div>


            <div class="profile-information">

                <div class="profile-info-item">

                    <span>الاسم بالكامل</span>

                    <strong>
                        ${escapeHTML(user.name)}
                    </strong>

                </div>


                <div class="profile-info-item">

                    <span>البريد الإلكتروني</span>

                    <strong>
                        ${escapeHTML(user.email)}
                    </strong>

                </div>


                <div class="profile-info-item">

                    <span>رقم الهاتف</span>

                    <strong>
                        ${escapeHTML(user.phone || "غير مضاف")}
                    </strong>

                </div>

            </div>


            <button class="register-btn"
                    onclick="openEditProfile()">

                تعديل البيانات

            </button>

        </div>


        <div id="editProfileContainer"></div>

    `;

}


/* =========================================
   Open Edit Profile
========================================= */

function openEditProfile() {

    const user = getCurrentUser();

    if (!user) return;

    const container =
        document.getElementById("editProfileContainer");

    if (!container) return;

    container.innerHTML = `

        <div class="edit-profile-card">

            <h3>تعديل الملف الشخصي</h3>

            <form id="editProfileForm">

                <div class="form-group">

                    <label for="editName">
                        الاسم بالكامل
                    </label>

                    <input
                        type="text"
                        id="editName"
                        value="${escapeHTML(user.name)}"
                        required
                    >

                </div>


                <div class="form-group">

                    <label for="editPhone">
                        رقم الهاتف
                    </label>

                    <input
                        type="tel"
                        id="editPhone"
                        value="${escapeHTML(user.phone || "")}"
                    >

                </div>


                <div class="profile-actions">

                    <button type="submit"
                            class="register-btn">

                        حفظ التغييرات

                    </button>

                    <button type="button"
                            class="login-btn"
                            onclick="closeEditProfile()">

                        إلغاء

                    </button>

                </div>

            </form>

        </div>

    `;


    document.getElementById("editProfileForm")
        .addEventListener("submit", saveProfileChanges);

}


/* =========================================
   Save Profile Changes
========================================= */

function saveProfileChanges(event) {

    event.preventDefault();

    const user = getCurrentUser();

    if (!user) return;

    const name =
        document.getElementById("editName").value.trim();

    const phone =
        document.getElementById("editPhone").value.trim();

    if (!name) {

        showNotification("الاسم مطلوب.", "error");

        return;

    }

    const users = getUsers();

    const updatedUsers = users.map(item => {

        if (item.id === user.id) {

            return {
                ...item,
                name,
                phone
            };

        }

        return item;

    });


    const updatedUser = {
        ...user,
        name,
        phone
    };


    saveUsers(updatedUsers);

    localStorage.setItem(
        AUTH_SESSION_KEY,
        JSON.stringify(updatedUser)
    );


    renderProfile(updatedUser);

    updateAuthUI();

    showNotification(
        "تم تحديث بياناتك بنجاح.",
        "success"
    );

}


/* =========================================
   Close Edit Profile
========================================= */

function closeEditProfile() {

    const container =
        document.getElementById("editProfileContainer");

    if (container) {

        container.innerHTML = "";

    }

}
