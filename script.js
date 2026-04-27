document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('header');
    const reveals = document.querySelectorAll('.reveal');
    const detailedForm = document.getElementById('detailedProjectForm');
    const menuToggle = document.getElementById('menu-toggle');
    const menu = document.getElementById('menu');

    // Intersection Observer for Reveal on Scroll
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

    const handleScroll = () => {
        if (window.scrollY > 50) {
            header?.classList.add('scrolled');
        } else {
            header?.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    // Form Submission Handling for Detailed Form
    if (detailedForm) {
        detailedForm.addEventListener('submit', (e) => {
            const submitBtn = detailedForm.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.innerText = 'Processing Submission...';
                submitBtn.disabled = true;
            }
        });
    }

    // Smooth Scroll and Menu Closing
    const navLinks = document.querySelectorAll('.nav-links a, .btn');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href.startsWith('#') && href.length > 1) {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            } else if (href.includes('#')) {
                const [page, anchor] = href.split('#');
                const currentPage = window.location.pathname.split('/').pop() || 'index.html';
                
                if (currentPage === page) {
                    e.preventDefault();
                    const targetElement = document.querySelector('#' + anchor);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                }
            }
            // Close mobile menu if open
            if (menu && menu.classList.contains('active')) {
                menu.classList.remove('active');
                const icon = menuToggle?.querySelector('i');
                if (icon) icon.className = 'bx bx-menu';
            }
        });
    });

    // Mobile Menu Toggle
    if (menuToggle && menu) {
        menuToggle.addEventListener('click', () => {
            menu.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                if (menu.classList.contains('active')) {
                    icon.className = 'bx bx-x';
                } else {
                    icon.className = 'bx bx-menu';
                }
            }
        });
    }
});
