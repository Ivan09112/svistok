document.addEventListener('DOMContentLoaded', () => {
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    
    if (navbar && navbar.classList.contains('glass-nav')) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(2, 6, 23, 0.95)';
                navbar.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
            } else {
                navbar.style.background = 'linear-gradient(to bottom, rgba(2, 6, 23, 0.8), transparent)';
                navbar.style.borderBottom = 'none';
            }
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
