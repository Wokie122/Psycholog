// Skrypty dla całego serwisu

document.addEventListener("DOMContentLoaded", () => {
    // 1. Mobile Hamburger Menu Toggle
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const closeMenuBtn = document.getElementById("close-mobile-menu");
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener("click", () => {
            mobileMenu.classList.remove("-translate-x-full");
        });
    }

    if (closeMenuBtn && mobileMenu) {
        closeMenuBtn.addEventListener("click", () => {
            mobileMenu.classList.add("-translate-x-full");
        });
    }

    // 2. Sticky Header
    const header = document.getElementById('main-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('shadow-md', 'backdrop-blur-md', 'bg-[#F5F2EB]/95');
                header.classList.remove('bg-transparent');
            } else {
                header.classList.remove('shadow-md', 'backdrop-blur-md', 'bg-[#F5F2EB]/95');
                header.classList.add('bg-transparent');
            }
        });
    }

    // 3. Intersection Observer (Fade-In Animation on Scroll)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Opt-out after appearing once
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in-section');
    fadeElements.forEach(el => observer.observe(el));
});
