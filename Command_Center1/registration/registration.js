let isDiscountApplied = false;

// =========================================
// قراءة البرنامج المختار من صفحة البرامج (عند تحميل الصفحة)
// =========================================
document.addEventListener("DOMContentLoaded", function() {
    let savedProgram = localStorage.getItem("selectedProgram");
    if (savedProgram) {
        // تعيين القيمة المحفوظة في القائمة المنسدلة
        document.getElementById("programType").value = savedProgram;
        // مسح القيمة من الذاكرة بعد استخدامها لكي لا تظل محفوظة للأبد
        localStorage.removeItem("selectedProgram");
        console.log("تم استرجاع البرنامج المختار: " + savedProgram);
    }
});

// =========================================
// دالة التحقق من العمر
// =========================================
function checkAge() {
    let ageValue = document.getElementById("studentAge").value;
    let age = Number(ageValue);

    if (ageValue === "" || Number.isNaN(age)) {
        alert("الرجاء إدخال العمر أولاً.");
        return false;
    }

    if (age >= 18) {
        alert("✅ عمرك مناسب للتسجيل.");
        return true;
    } else {
        alert("❌ عذراً، يجب أن يكون عمرك 18 سنة على الأقل.");
        return false;
    }
}

// =========================================
// دالة تطبيق الخصم
// =========================================
function applyDiscount() {
    if (isDiscountApplied) {
        alert("لقد قمت بتفعيل الخصم بالفعل.");
        return;
    }

    let studentName = prompt("أنت تسجل لأول مرة؟ يرجى إدخال اسمك الثلاثي لتأكيد خصم الطالب الجديد (10%):");
    
    if (studentName !== null && studentName.trim() !== "") {
        isDiscountApplied = true;
        document.getElementById("discountMsg").style.display = "block";
        document.getElementById("discountBtn").innerText = "✅ تم تفعيل الخصم";
        document.getElementById("discountBtn").style.backgroundColor = "#1e8e3e";
        console.log("تم تطبيق خصم الطالب الجديد للاسم: " + studentName);
    } else {
        alert("لم يتم تفعيل الخصم. يجب إدخال الاسم.");
    }
}

// =========================================
// دالة حساب الرسوم
// =========================================
function calculateFees() {
        // حفظ حالة التسجيل لإظهار قائمة الأسئلة
    localStorage.setItem("isRegistered", "true");
    
    // توجيه المستخدم إلى لوحة التحكم (أو فتح تبويب جديد)
    alert("تم التسجيل بنجاح! سيتم تحويلك إلى لوحة التحكم.");
    window.location.href = "../dashboard/index.html";
    let firstName = document.getElementById("firstName").value;
    let fatherName = document.getElementById("fatherName").value;
    let motherName = document.getElementById("motherName").value;
    let ageValue = document.getElementById("studentAge").value;
    let age = Number(ageValue);
    let phone1 = document.getElementById("phone1").value;
    let program = document.getElementById("programType").value;
    let extraSessions = Number(document.getElementById("extraSessions").value);
    let period = document.querySelector('input[name="period"]:checked').value;

    if (firstName.trim() === "" || fatherName.trim() === "" || motherName.trim() === "" || phone1.trim() === "" || ageValue === "") {
        alert("الرجاء إكمال جميع الحقول الأساسية.");
        return;
    }

    if (age < 18) {
        alert("لا يمكن إتمام التسجيل. يجب أن يكون العمر 18 سنة أو أكثر.");
        return;
    }

    if (!document.getElementById("docId").checked || !document.getElementById("docPhotos").checked || !document.getElementById("docMedical").checked) {
        alert("الرجاء تأكيد إرفاق جميع المستندات المطلوبة.");
        return;
    }

    // الحسابات بناءً على البرامج الجديدة
    let basePrice = 0;
    let programName = "";

    switch (program) {
        case "private": basePrice = 150000; programName = "برنامج السيارات الصالون"; break;
        case "truck": basePrice = 200000; programName = "برنامج الشاحنات الثقيلة"; break;
        case "bus": basePrice = 200000; programName = "برنامج الحافلات (الباص)"; break;
        case "pickup": basePrice = 180000; programName = "برنامج سيارات الحمل"; break;
        case "motorcycle": basePrice = 100000; programName = "برنامج الدراجات النارية"; break;
    }

    let sessionsCost = extraSessions * 25000;
    let periodCost = (period === "evening") ? 10000 : 0;
    let periodName = (period === "evening") ? "مسائية" : "صباحية";

    let subTotal = basePrice + sessionsCost + periodCost;
    let discountAmount = 0;
    
    if (isDiscountApplied) {
        discountAmount = subTotal * 0.10;
    }

    let finalTotal = subTotal - discountAmount;

    let invoiceHTML = `
        <p><strong>اسم الطالب:</strong> ${firstName} ${fatherName} ${motherName}</p>
        <p><strong>رقم الهاتف:</strong> ${phone1}</p>
        <p><strong>البرنامج المختار:</strong> ${programName} (${basePrice} دينار)</p>
        <p><strong>الحصص الإضافية:</strong> ${extraSessions} حصة (${sessionsCost} دينار)</p>
        <p><strong>الفترة:</strong> ${periodName} (${periodCost} دينار)</p>
        <hr>
        <p><strong>المجموع الفرعي:</strong> ${subTotal} دينار</p>
        <p style="color: #d9534f;"><strong>الخصم:</strong> ${discountAmount > 0 ? discountAmount + ' دينار' : 'لا يوجد'}</p>
        <h3 style="color: #1e8e3e;">المبلغ النهائي: ${finalTotal} دينار</h3>
    `;

    document.getElementById("resultSection").style.display = "block";
    document.getElementById("invoiceDetails").innerHTML = invoiceHTML;

    console.log("--- تسجيل جديد ---");
    console.log("البرنامج: " + programName);
    console.log("الإجمالي النهائي: " + finalTotal + " دينار");
        // حفظ بيانات الطالب في الذاكرة لكي تظهر في لوحة التحكم
    localStorage.setItem("studentName", firstName + " " + fatherName);
    localStorage.setItem("studentProgram", programName);
    localStorage.setItem("studentTotal", finalTotal);

    // توجيه المستخدم إلى صفحة لوحة التحكم (Dashboard) بدلاً من عرض الفاتورة هنا
    alert("تم التسجيل بنجاح! جاري تحويلك إلى لوحة التحكم...");
    window.location.href = "../dashboard/index.html"; // الانتقال للمجلد الجديدcalculateFees()
}
