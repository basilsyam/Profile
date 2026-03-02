/* ==================== Initialize Services ==================== */
(function() {
    emailjs.init("qEYRfp7-344GBJsQh"); // Public Key
})();

/* ==================== Form Handling ==================== */
const contactForm = document.getElementById('contact-form');
const btn = document.getElementById('submit-btn');
const statusMsg = document.getElementById('status');

if(contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        btn.innerText = 'Sending...';
        btn.disabled = true;

        emailjs.sendForm('service_dqpxt09', 'template_fpmrqtn', this)
            .then(() => {
                btn.innerText = 'Send Message';
                btn.disabled = false;
                statusMsg.className = "mt-3 fw-bold text-success";
                statusMsg.innerText = "✅ Message sent successfully!";
                contactForm.reset();
                setTimeout(() => statusMsg.innerText = "", 5000);
            }, (err) => {
                btn.innerText = 'Send Message';
                btn.disabled = false;
                statusMsg.className = "mt-3 fw-bold text-danger";
                statusMsg.innerText = "❌ Error. Try again.";
            });
    });
}

/* ==================== Scroll Reveal ==================== */
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 1500,
    delay: 100,
    reset: false
});

sr.reveal('.home-content, .heading', { origin: 'top' });
sr.reveal('.home-img, .about-card, .contact', { origin: 'bottom', interval: 200 });

/* ==================== Dynamic Footer ==================== */
const createFooter = () => {
    const footerHtml = `
    <footer class="footer border-top py-4">
        <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center">
            <p class="mb-0">© ${new Date().getFullYear()} | Developed by <span class="text-main fw-bold">Eng. Basel</span></p>
            <a href="#home" class="btn btn-main btn-sm rounded-circle shadow">
                <i class="fa-solid fa-angle-up p-2"></i>
            </a>
        </div>
    </footer>`;
    document.body.insertAdjacentHTML('beforeend', footerHtml);
};

createFooter();