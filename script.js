// script.js
document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', e => {
            if (link.getAttribute('href') === '#') return;
            
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const target = document.getElementById(targetId);
            
            if (target) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY;
                
                window.scrollTo({
                    top: targetPosition - navHeight,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navLinksEl = document.getElementById('nav-links');
                if (navLinksEl.classList.contains('active')) {
                    navLinksEl.classList.remove('active');
                }
            }
        });
    });

    // Mobile hamburger
    const hamburger = document.getElementById('hamburger');
    const navLinksEl = document.getElementById('nav-links');
    
    hamburger.addEventListener('click', () => {
        navLinksEl.classList.toggle('active');
        
        // Animate hamburger
        const spans = hamburger.querySelectorAll('span');
        if (navLinksEl.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    const sunIcon = document.getElementById('sun-icon');
    const moonIcon = document.getElementById('moon-icon');
    
    function setTheme(isDark) {
        if (isDark) {
            document.body.classList.add('dark');
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark');
            sunIcon.classList.remove('hidden');
            moonIcon.classList.add('hidden');
            localStorage.setItem('theme', 'light');
        }
    }
    
    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        setTheme(true);
    } else {
        setTheme(false);
    }
    
    themeToggle.addEventListener('click', () => {
        const isDark = document.body.classList.contains('dark');
        setTheme(!isDark);
    });

    // Scroll reveal animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Animate skill bars
                if (entry.target.classList.contains('skill-bar')) {
                    const progress = entry.target.querySelector('.skill-progress');
                    if (progress) {
                        const width = progress.getAttribute('data-width');
                        progress.style.width = width + '%';
                    }
                }
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe sections
    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(40px)';
        section.style.transition = 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
        observer.observe(section);
    });
    
    // Observe individual skill bars
    document.querySelectorAll('.skill-bar').forEach(bar => {
        observer.observe(bar);
    });
    
    // Project cards also get a little delay
    document.querySelectorAll('.project-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(40px)';
        card.style.transition = `all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 120}ms`;
        observer.observe(card);
    });

    // Contact form validation
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        if (!name || !email || !message) {
            alert("Please fill in all fields ✨");
            return;
        }
        
        if (!email.includes('@')) {
            alert("Please enter a valid email address");
            return;
        }
        
        // Simulate sending
        const submitBtn = contactForm.querySelector('.form-submit');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            alert("Thank you! Your message has been received. I'll reply soon! 🎉");
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1200);
    });

    // Navbar background on scroll
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 80) {
            navbar.style.boxShadow = '0 10px 15px -3px rgb(0 0 0 / 0.05)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });

    // Keyboard shortcut for theme (Ctrl/Cmd + K)
    document.addEventListener('keydown', e => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const isDark = document.body.classList.contains('dark');
            setTheme(!isDark);
        }
    });

    // Add a small console message for fun
    console.log('%c👋 Hey there! Thanks for checking out my portfolio code in 2026 ✨', 'color:#6366f1; font-family:monospace; font-size:13px');
});