// دالة حفظ البرنامج في المتصفح والانتقال لصفحة التسجيل
function selectProgram(programCode) {
    // حفظ نوع البرنامج في الذاكرة (LocalStorage)
    localStorage.setItem("selectedProgram", programCode);
    // الانتقال إلى صفحة التسجيل
    window.location.href = "../registration/index.html";
}