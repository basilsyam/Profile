/* ==================== 1. EmailJS Initialization ==================== */
(function() {
    // يتطلب إنترنت للإرسال، لكن وجوده هنا لا يعطل الكود أوفلاين
    emailjs.init("qEYRfp7-344GBJsQh"); 
})();

/* ==================== 2. Contact Form Logic ==================== */
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const statusMsg = document.getElementById('status');

if(contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        submitBtn.innerText = 'Sending...';
        submitBtn.disabled = true;

        emailjs.sendForm('service_dqpxt09', 'template_fpmrqtn', this)
            .then(() => {
                submitBtn.innerText = 'Send Message';
                submitBtn.disabled = false;
                statusMsg.className = "mt-3 fw-bold text-success text-center";
                statusMsg.innerText = "✅ Message sent successfully!";
                contactForm.reset();
                setTimeout(() => statusMsg.innerText = "", 5000);
            }, (err) => {
                submitBtn.innerText = 'Send Message';
                submitBtn.disabled = false;
                statusMsg.className = "mt-3 fw-bold text-danger text-center";
                statusMsg.innerText = "❌ Failed! Please check internet connection.";
            });
    });
}

/* ==================== 3. Scroll Reveal (Animations) ==================== */
// تأكد من وجود ملف js/scrollreveal.min.js محلياً
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 1500,
    delay: 200,
    reset: true // اجعلها false إذا أردت الحركة لمرة واحدة فقط
});

// تفعيل الحركات حسب اتجاه العناصر
sr.reveal('.home-content, .heading', { origin: 'top' });
sr.reveal('.home-img, .services-card, .portfolio-box, .contact form', { 
    origin: 'bottom', 
    interval: 150 
});
sr.reveal('.about-card:nth-child(1)', { origin: 'left' });
sr.reveal('.about-card:nth-child(2)', { origin: 'right' });

/* ==================== 4. Dynamic Footer Generation ==================== */
const generateFooter = () => {
    // منع التكرار
    if (document.querySelector('.footer')) return;

    const footerHtml = `
    <footer class="footer border-top py-4 bg-white mt-5">
        <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
            <p class="mb-0 text-center text-md-start">
                © ${new Date().getFullYear()} | Developed by <span class="text-main fw-bold">Eng. Basel Seyam</span>
            </p>
            <a href="#home" class="btn btn-main d-flex align-items-center justify-content-center shadow-sm" 
               style="width: 40px; height: 40px; border-radius: 50%;" title="Back to Top">
                <i class="fa-solid fa-angle-up"></i>
            </a>
        </div>
    </footer>`;
    
    document.body.insertAdjacentHTML('beforeend', footerHtml);
};

// تشغيل الفوتر عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', generateFooter);