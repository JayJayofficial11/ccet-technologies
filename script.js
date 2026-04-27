document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('header');
    const reveals = document.querySelectorAll('.reveal');
    const detailedForm = document.getElementById('detailedProjectForm');

    // Sticky Header Logic
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header?.classList.add('scrolled');
        } else {
            header?.classList.remove('scrolled');
        }
        
        // Scroll Reveal Logic
        reveals.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once in case page starts scrolled

    // Form Submission Handling for Detailed Form
    if (detailedForm) {
        detailedForm.addEventListener('submit', async (e) => {
            // We are using Formspree, which handles the submission via the 'action' attribute.
            // But we can add a loading state and validation here.
            const submitBtn = detailedForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;
            
            submitBtn.innerText = 'Processing Submission...';
            submitBtn.disabled = true;

            // Formspree works better with standard submission, 
            // but we'll let it submit and the user will see the confirmation page.
            // If they wanted AJAX, we could use fetch().
        });
    }

    // Smooth Scroll for Nav Links (supporting cross-page anchor links)
    const navLinks = document.querySelectorAll('.nav-links a, .btn');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Check if it's an anchor on the current page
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
                // If it's something like index.html#about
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
        });
    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const menu = document.getElementById('menu');

    if (menuToggle && menu) {
        menuToggle.addEventListener('click', () => {
            menu.classList.toggle('active');
            // Change icon
            const icon = menuToggle.querySelector('i');
            if (menu.classList.contains('active')) {
                icon.className = 'bx bx-x';
            } else {
                icon.className = 'bx bx-menu';
            }
        });
    }

    // Close menu when clicking a link
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            if (icon) icon.className = 'bx bx-menu';
        });
    });
});
