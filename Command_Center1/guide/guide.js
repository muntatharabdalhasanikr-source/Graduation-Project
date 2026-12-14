// =========================================
// دالة فحص شرط العمر (المحاضرة 9 و 10)
// =========================================
function checkAge() {
    // 1. قراءة القيمة من حقل الإدخال وتحويلها إلى رقم
    let ageValue = document.getElementById("ageInput").value;
    let age = Number(ageValue); // التحويل إلى عدد

    // 2. التحقق من أن الحقل ليس فارغاً وأن القيمة رقم صحيح
    if (ageValue === "" || Number.isNaN(age)) {
        alert("الرجاء إدخال عمر صحيح بالأرقام.");
        return; // إيقاف التنفيذ
    }

    // 3. جلب حاوية النتيجة
    let resultBox = document.getElementById("ageResult");

    // 4. الشرط المنطقي (if/else)
    if (age >= 18) {
        // إذا كان العمر 18 أو أكثر
        resultBox.innerHTML = "✅ أنت مؤهل للتسجيل! يمكنك المتابعة إلى صفحة التسجيل الإلكتروني.";
        resultBox.style.color = "#1e8e3e"; // لون أخضر للنجاح
        
        // إخراج في وحدة التحكم (Console)
        console.log("المستخدم مؤهل. العمر: " + age);
    } else {
        // إذا كان العمر أقل من 18
        resultBox.innerHTML = "❌ عذراً، يجب أن يكون عمرك 18 سنة على الأقل للتسجيل.";
        resultBox.style.color = "#d9534f"; // لون أحمر للخطأ
        
        console.log("المستخدم غير مؤهل. العمر: " + age);
    }
}

console.log("تم تحميل صفحة دليل التسجيل بنجاح.");