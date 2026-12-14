// 1. استرجاع النتيجة من الذاكرة
let score = localStorage.getItem("examScore") || 0;
let percent = Math.round((score / 10) * 100);

// 2. عرض النتيجة في الدائرة
document.getElementById("finalScore").innerText = percent + "%";

// 3. عرض رسالة النجاح أو الرسوب
let statusMsg = document.getElementById("statusMessage");
if(percent >= 70) {
    statusMsg.innerHTML = "🎉 مبروك! لقد نجحت في الاختبار النظري.";
    statusMsg.style.color = "#1e8e3e";
    // إظهار نموذج الحجز إذا نجح
    document.getElementById("bookingSection").style.display = "block";
} else {
    statusMsg.innerHTML = "❌ للأسف، لم تتجاوز الاختبار. عليك إعادة المحاولة.";
    statusMsg.style.color = "#d9534f";
    // إخفاء نموذج الحجز إذا رسب
    document.getElementById("bookingSection").style.display = "none";
}

// 4. دالة تأكيد الحجز العملي
function confirmPractical() {
    let branch = document.getElementById("branchSelect").value;
    let date = document.getElementById("examDate").value;
    let time = document.getElementById("examTime").value;

    // التحقق من المدخلات
    if(branch === "" || date === "") {
        alert("الرجاء اختيار الفرع والتاريخ لإكمال الحجز.");
        return;
    }

    // إخفاء النموذج وإظهار رسالة النجاح
    document.getElementById("bookingSection").style.display = "none";
    document.getElementById("successBox").style.display = "block";
    
    // إخراج في وحدة التحكم (Console)
    console.log("--- تم حجز اختبار عملي ---");
    console.log("الفرع: " + branch);
    console.log("التاريخ: " + date);
    console.log("الوقت: " + time);
    
    alert("✅ تم تأكيد حجز الاختبار العملي بنجاح!");
}
