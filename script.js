// هذا الملف يمكن استخدامه لإضافة تفاعلات أكثر
// مثلاً، إنشاء جزيئات متحركة (Particles) أو إضافة تأثيرات عند التمرير

document.addEventListener('DOMContentLoaded', function() {
    // تأثير إضافي بسيط: تغيير شفافية الخلفية مع حركة الماوس في صفحة الدخول
    const portalContainer = document.querySelector('.portal-container');
    if (portalContainer) {
        document.addEventListener('mousemove', function(e) {
            const x = (e.clientX / window.innerWidth) * 20;
            const y = (e.clientY / window.innerHeight) * 20;
            // تأثير بسيط على موقع الخلفية (اختياري)
            const particles = document.querySelector('.particles');
            if (particles) {
                particles.style.backgroundPosition = `${x}% ${y}%`;
            }
        });
    }

    // يمكنك إضافة أي تأثير آخر هنا، مثل أصوات عند الضغط على الأزرار (اختياري)
    console.log("الموقع جاهز! استمتع بتجربتك الفاخرة.");
});