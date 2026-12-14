function sendInquiry() {
    let name = document.getElementById("inqName").value;
    let phone = document.getElementById("inqPhone").value;
    let msg = document.getElementById("inqMsg").value;

    if (name === "" || phone === "" || msg === "") {
        alert("الرجاء تعبئة جميع الحقول.");
        return;
    }

    // إظهار رسالة النجاح
    document.getElementById("inqResult").style.display = "block";
    
    // إخفاء النموذج أو تفريغه
    document.getElementById("inquiryForm").reset();

    // طباعة في وحدة التحكم (Console)
    console.log("--- استفسار جديد ---");
    console.log("الاسم: " + name);
    console.log("الهاتف: " + phone);
    console.log("الرسالة: " + msg);

    alert("تم إرسال الاستفسار بنجاح!");
}