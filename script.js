// ============================================
// MOBILE MENU TOGGLE
// ============================================

const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger
    const hamburger = mobileMenuToggle.querySelector('.hamburger');
    hamburger.style.background = navMenu.classList.contains('active') ? 'transparent' : '';
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const hamburger = mobileMenuToggle.querySelector('.hamburger');
        hamburger.style.background = '';
    });
});

// ============================================
// SMOOTH SCROLLING
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================

const navbar = document.getElementById('navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add shadow on scroll
    if (scrollTop > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScrollTop = scrollTop;
});

// ============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(section);
});

// ============================================
// STAGGERED ANIMATION FOR CARDS
// ============================================

const animateCards = (selector, delay = 100) => {
    const cards = document.querySelectorAll(selector);
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.5s ease-out ${index * delay}ms, transform 0.5s ease-out ${index * delay}ms`;
        
        const cardObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });
        
        cardObserver.observe(card);
    });
};

// Apply staggered animations
animateCards('.skill-item', 80);
animateCards('.project-card', 150);
animateCards('.achievement-card', 100);
animateCards('.education-card', 150);
animateCards('.contact-item', 100);

// ============================================
// FORM HANDLING (UI ONLY)
// ============================================

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Show success message (UI only)
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    submitButton.textContent = 'Message Sent!';
    submitButton.style.background = '#10B981';
    submitButton.disabled = true;
    
    // Reset form
    setTimeout(() => {
        contactForm.reset();
        submitButton.textContent = originalText;
        submitButton.style.background = '';
        submitButton.disabled = false;
    }, 3000);
});

// ============================================
// ACTIVE NAVIGATION LINK HIGHLIGHTING
// ============================================

const sections = document.querySelectorAll('section[id]');

const highlightNavigation = () => {
    const scrollPosition = window.pageYOffset + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
};

window.addEventListener('scroll', highlightNavigation);

// ============================================
// PARALLAX EFFECT FOR HERO DECORATION
// ============================================

const heroDecoration = document.querySelector('.hero-decoration');

if (heroDecoration) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.3;
        heroDecoration.style.transform = `translateY(${rate}px)`;
    });
}

// ============================================
// FLOATING ACCENTS ANIMATION
// ============================================

const floatingAccents = document.querySelectorAll('.floating-accent');

floatingAccents.forEach((accent, index) => {
    const speed = 3 + index;
    let position = 0;
    let direction = 1;
    
    setInterval(() => {
        position += direction * 0.5;
        
        if (position > 15 || position < -15) {
            direction *= -1;
        }
        
        accent.style.transform = `translate(${position}px, ${position * 0.5}px)`;
    }, speed * 20);
});

// ============================================
// SKILL ITEMS HOVER EFFECT
// ============================================

const skillItems = document.querySelectorAll('.skill-item');

skillItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transition = 'all 0.3s ease';
    });
});

// ============================================
// LOAD ANIMATION ON PAGE LOAD
// ============================================

window.addEventListener('load', () => {
    // Trigger initial animations
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroSection.style.opacity = '1';
        heroSection.style.transform = 'translateY(0)';
    }
    
    // Highlight active navigation on load
    highlightNavigation();
});

// ============================================
// DOWNLOAD CV TRACKING
// ============================================

const downloadCVButton = document.querySelector('a[download]');

if (downloadCVButton) {
    downloadCVButton.addEventListener('click', (e) => {
        // Check if file exists, otherwise show alert
        const href = downloadCVButton.getAttribute('href');
        
        // Visual feedback
        downloadCVButton.style.transform = 'scale(0.95)';
        setTimeout(() => {
            downloadCVButton.style.transform = '';
        }, 200);
    });
}

// ============================================
// RESPONSIVE IMAGE LOADING
// ============================================

const images = document.querySelectorAll('img');

images.forEach(img => {
    img.addEventListener('load', () => {
        img.style.opacity = '0';
        img.style.animation = 'fadeIn 0.5s ease-out forwards';
    });
    
    // Handle image errors
    img.addEventListener('error', () => {
        img.style.opacity = '0.3';
        img.alt = img.alt || 'Image not available';
    });
});

// ============================================
// CONSOLE MESSAGE
// ============================================

console.log('%c✨ Zahra Ali - Data Analyst Portfolio', 'font-size: 18px; font-weight: bold; color: #2563EB;');
console.log('%cBuilt with HTML, CSS, and JavaScript', 'font-size: 12px; color: #334155;');
