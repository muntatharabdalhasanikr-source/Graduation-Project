// =========================================
// 1. تحميل بيانات الطالب عند فتح الصفحة
// =========================================
document.addEventListener("DOMContentLoaded", function() {
        // قراءة البرنامج وتعيينه في قائمة المركبات (غير قابلة للتغيير)
    let savedProgram = localStorage.getItem("studentProgram");
    if (savedProgram) {
        let carSelect = document.getElementById("carType");
        if (savedProgram.includes("صالون")) carSelect.value = "private";
        else if (savedProgram.includes("شاحنة")) carSelect.value = "truck";
        else if (savedProgram.includes("باص")) carSelect.value = "bus";
        else if (savedProgram.includes("حمل")) carSelect.value = "pickup";
        else if (savedProgram.includes("دراجة")) carSelect.value = "motorcycle";
        carSelect.disabled = true; // تثبيت الخيار
    }
    // استرجاع البيانات من الذاكرة
    let studentName = localStorage.getItem("studentName");
    let studentProgram = localStorage.getItem("studentProgram");
    let studentTotal = localStorage.getItem("studentTotal");

    // التحقق من وجود البيانات لتجنب الأخطاء
    if (studentName) {
        document.getElementById("welcomeMessage").innerText = "أهلاً بك يا " + studentName + " 👋";
        document.getElementById("programDisplay").innerText = studentProgram;
        document.getElementById("totalDisplay").innerText = Number(studentTotal).toLocaleString();
    } else {
        // إذا دخل شخص للصفحة بدون تسجيل
        document.getElementById("welcomeMessage").innerText = "مرحباً بك، يرجى التسجيل أولاً.";
        document.getElementById("programDisplay").innerText = "غير محدد";
        document.getElementById("totalDisplay").innerText = "0";
    }
});

// =========================================
// 2. إظهار / إخفاء نموذج حجز الحصة العملية
// =========================================
// دالة إظهار / إخفاء نموذج حجز الحصة العملية
function togglePracticalForm() {
    // 1. التحقق من نتيجة الاختبار النظري في الذاكرة
    let examScore = localStorage.getItem("examScore");

    // إذا لم يكن هناك نتيجة (لم يختبر)، أو كانت النتيجة أقل من 7 (أي أقل من 70%)
    if (examScore === null || Number(examScore) < 7) {
        // إظهار رسالة تنبيه تمنع الحجز
        alert("عذراً، يجب أن تكمل الاختبار النظري وتنجح فيه أولاً، ومن بعدها يمكنك حجز الاختبار العملي.");
        return; // إيقاف تنفيذ الدالة (لن يفتح النموذج)
    }

    // 2. إذا كان الطالب ناجحاً، يتم فتح النموذج (الكود القديم)
    let formSection = document.getElementById("practicalFormSection");
    
    if (formSection.style.display === "none" || formSection.style.display === "") {
        formSection.style.display = "block"; // إظهار
        // الانتقال للأسفل بسلاسة
        formSection.scrollIntoView({ behavior: 'smooth' });
    } else {
        formSection.style.display = "none"; // إخفاء
    }
}

// =========================================
// 3. تأكيد الحجز
// =========================================
function confirmBooking() {
    let date = document.getElementById("bookingDate").value;
    let time = document.getElementById("bookingTime").value;
    let instructor = document.getElementById("instructor").value;
    let car = document.getElementById("carType").value;

    // التحقق من المدخلات
    if (date === "") {
        alert("الرجاء اختيار تاريخ الحصة.");
        return;
    }

    // إظهار رسالة النجاح
    let successMsg = document.getElementById("bookingSuccess");
    successMsg.style.display = "block";
    
    // إخفاء زر الحفظ أو تعطيله لمنع التكرار
    document.getElementById("practicalForm").style.display = "none";

    // طباعة في وحدة التحكم للفحص
    console.log("--- حجز حصة عملية ---");
    console.log("التاريخ: " + date);
    console.log("الوقت: " + time);
    console.log("المدرب: " + (instructor === 'male' ? 'رجل' : 'امرأة'));
    console.log("المركبة: " + car);

    alert("✅ تم حجز الحصة بنجاح!");
}