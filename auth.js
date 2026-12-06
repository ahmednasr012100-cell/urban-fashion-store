/* =========================================
   UniServe - Authentication System
   Frontend Only / LocalStorage
========================================= */

const AUTH_USERS_KEY = "uniserve_users";
const AUTH_SESSION_KEY = "uniserve_current_user";


/* =========================================
   Get All Users
========================================= */

function getUsers() {
    return JSON.parse(
        localStorage.getItem(AUTH_USERS_KEY) || "[]"
    );
}


/* =========================================
   Save Users
========================================= */

function saveUsers(users) {
    localStorage.setItem(
        AUTH_USERS_KEY,
        JSON.stringify(users)
    );
}


/* =========================================
   Register New User
========================================= */

function registerUser(event) {

    if (event) event.preventDefault();

    const name = document.getElementById("registerName")?.value.trim();
    const email = document.getElementById("registerEmail")?.value.trim().toLowerCase();
    const phone = document.getElementById("registerPhone")?.value.trim();
    const password = document.getElementById("registerPassword")?.value;
    const confirmPassword = document.getElementById("confirmPassword")?.value;

    if (!name || !email || !password) {
        showNotification("يرجى إدخال جميع البيانات المطلوبة.", "error");
        return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showNotification("البريد الإلكتروني غير صحيح.", "error");
        return false;
    }

    if (password.length < 8) {
        showNotification("كلمة المرور يجب أن تكون 8 أحرف على الأقل.", "error");
        return false;
    }

    if (password !== confirmPassword) {
        showNotification("كلمتا المرور غير متطابقتين.", "error");
        return false;
    }

    const users = getUsers();

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        showNotification("هذا البريد الإلكتروني مسجل بالفعل.", "error");
        return false;
    }

    const newUser = {
        id: Date.now(),
        name,
        email,
        phone: phone || "",
        password,
        createdAt: new Date().toISOString(),
        role: "student"
    };

    users.push(newUser);

    saveUsers(users);

    showNotification("تم إنشاء حسابك بنجاح.", "success");

    setTimeout(() => {
        window.location.href = "login.html";
    }, 1200);

    return true;
}


/* =========================================
   Login
========================================= */

function loginUser(event) {

    if (event) event.preventDefault();

    const email = document.getElementById("loginEmail")?.value.trim().toLowerCase();

    const password = document.getElementById("loginPassword")?.value;

    if (!email || !password) {
        showNotification("أدخل البريد الإلكتروني وكلمة المرور.", "error");
        return false;
    }

    const users = getUsers();

    const user = users.find(item =>
        item.email === email &&
        item.password === password
    );

    if (!user) {
        showNotification("بيانات تسجيل الدخول غير صحيحة.", "error");
        return false;
    }

    const sessionUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
    };

    localStorage.setItem(
        AUTH_SESSION_KEY,
        JSON.stringify(sessionUser)
    );

    showNotification("تم تسجيل الدخول بنجاح.", "success");

    setTimeout(() => {
        window.location.href = "index.html";
    }, 1000);

    return true;
}


/* =========================================
   Logout
========================================= */

function logoutUser() {

    localStorage.removeItem(AUTH_SESSION_KEY);

    showNotification("تم تسجيل الخروج.", "success");

    setTimeout(() => {
        window.location.href = "index.html";
    }, 800);

}


/* =========================================
   Get Current User
========================================= */

function getCurrentUser() {

    const user = localStorage.getItem(AUTH_SESSION_KEY);

    return user ? JSON.parse(user) : null;

}


/* =========================================
   Check Authentication
========================================= */

function isLoggedIn() {

    return getCurrentUser() !== null;

}


/* =========================================
   Protect Pages
========================================= */

function requireLogin() {

    if (!isLoggedIn()) {

        window.location.href = "login.html";

        return false;

    }

    return true;

}


/* =========================================
   Update Navbar Authentication
========================================= */

function updateAuthUI() {

    const navActions = document.querySelector(".nav-actions");

    if (!navActions) return;

    const user = getCurrentUser();

    if (!user) return;

    navActions.innerHTML = `

        <a href="profile.html" class="login-btn">
            مرحباً، ${escapeHTML(user.name)}
        </a>

        <button onclick="logoutUser()" class="register-btn">
            تسجيل الخروج
        </button>

    `;

}


/* =========================================
   Safe HTML Output
========================================= */

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];

    });

}


/* =========================================
   Initialize Authentication
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    updateAuthUI();

});
