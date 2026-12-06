/* =========================================
   UniServe - Contact System
   Frontend Only / LocalStorage
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    initializeContactForm();

});


/* =========================================
   Initialize Contact Form
========================================= */

function initializeContactForm() {

    const form = document.getElementById("contactForm");

    if (!form) return;

    form.addEventListener("submit", submitContactMessage);

}


/* =========================================
   Submit Contact Message
========================================= */

function submitContactMessage(event) {

    event.preventDefault();

    const name = document.getElementById("contactName")?.value.trim();

    const email = document.getElementById("contactEmail")?.value.trim().toLowerCase();

    const subject = document.getElementById("contactSubject")?.value.trim();

    const message = document.getElementById("contactMessage")?.value.trim();


    if (!name || !email || !subject || !message) {

        showNotification(
            "من فضلك أكمل جميع البيانات المطلوبة.",
            "error"
        );

        return;

    }


    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        showNotification(
            "البريد الإلكتروني غير صحيح.",
            "error"
        );

        return;

    }


    if (message.length < 10) {

        showNotification(
            "يجب أن تحتوي الرسالة على 10 أحرف على الأقل.",
            "error"
        );

        return;

    }


    const messages = JSON.parse(

        localStorage.getItem("uniserve_messages") || "[]"

    );


    const newMessage = {

        id: Date.now(),

        name,

        email,

        subject,

        message,

        createdAt: new Date().toISOString(),

        status: "new"

    };


    messages.push(newMessage);


    localStorage.setItem(

        "uniserve_messages",

        JSON.stringify(messages)

    );


    const form = document.getElementById("contactForm");

    if (form) form.reset();


    showNotification(

        "تم حفظ رسالتك بنجاح. شكرًا لتواصلك معنا.",

        "success"

    );

}


/* =========================================
   Get Contact Messages
========================================= */

function getContactMessages() {

    return JSON.parse(

        localStorage.getItem("uniserve_messages") || "[]"

    );

}


/* =========================================
   Clear Contact Messages
========================================= */

function clearContactMessages() {

    const confirmed = confirm(

        "هل أنت متأكد من حذف جميع الرسائل المحفوظة؟"

    );

    if (!confirmed) return;

    localStorage.removeItem("uniserve_messages");

    showNotification(

        "تم حذف الرسائل.",

        "success"

    );

}
