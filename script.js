// ===================================
// Smooth Scroll Navigation
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            const navMenu = document.getElementById('navMenu');
            navMenu.classList.remove('active');
        }
    });
});

// ===================================
// Mobile Menu Toggle
// ===================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ===================================
// Hero Form Submission
// ===================================
const heroForm = document.getElementById('heroForm');

if (heroForm) {
    heroForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(heroForm);
        const submitButton = heroForm.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;

        submitButton.disabled = true;
        submitButton.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (result.success) {
                showNotification('Thank you! We will contact you soon.', 'success');
                heroForm.reset();
            } else {
                throw new Error('Form submission failed');
            }
        } catch (error) {
            showNotification('Something went wrong. Please try again.', 'error');
            console.error('Hero form submission error:', error);
        } finally {
            submitButton.disabled = false;
            submitButton.innerHTML = originalText;
        }
    });
}

// ===================================
// Navbar Scroll Effect
// ===================================
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        navbar.style.padding = '0.2rem 0';
    } else {
        navbar.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
        navbar.style.padding = '0.5rem 0';
    }

    lastScroll = currentScroll;
});

// ===================================
// Scroll Animations (Intersection Observer)
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all sections and cards
const animatedElements = document.querySelectorAll(`
    .product-card,
    .feature-card,
    .about-content,
    .franchise-content,
    .contact-wrapper,
    .info-card,
    .promo-card,
    .grid-item,
    .cert-badge,
    .reveal-left,
    .reveal-right,
    .reveal-up
`);

animatedElements.forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// ===================================
// Form Validation and Submission
// ===================================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Get form data
    const formData = new FormData(contactForm);

    // Validate required fields
    const requiredFields = ['name', 'phone', 'email', 'city'];
    let isValid = true;

    requiredFields.forEach(field => {
        const input = document.getElementById(field);
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#f5576c';

            setTimeout(() => {
                input.style.borderColor = '';
            }, 3000);
        }
    });

    if (!isValid) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailInput = document.getElementById('email');
    if (!emailRegex.test(emailInput.value)) {
        emailInput.style.borderColor = '#f5576c';
        showNotification('Please enter a valid email address', 'error');

        setTimeout(() => {
            emailInput.style.borderColor = '';
        }, 3000);
        return;
    }

    // Validate phone
    const phoneRegex = /^[0-9]{10}$/;
    const phoneInput = document.getElementById('phone');
    const phoneValue = phoneInput.value.replace(/\D/g, '');

    if (!phoneRegex.test(phoneValue)) {
        phoneInput.style.borderColor = '#f5576c';
        showNotification('Please enter a valid 10-digit phone number', 'error');

        setTimeout(() => {
            phoneInput.style.borderColor = '';
        }, 3000);
        return;
    }

    // Show loading state
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;

    submitButton.disabled = true;
    submitButton.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';

    try {
        // Submit to Web3Forms
        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        });

        const result = await response.json();

        if (result.success) {
            // Show success message
            showNotification('Thank you! We will contact you soon.', 'success');

            // Reset form
            contactForm.reset();
        } else {
            throw new Error('Form submission failed');
        }
    } catch (error) {
        showNotification('Something went wrong. Please try again.', 'error');
        console.error('Form submission error:', error);
    } finally {
        // Restore button
        submitButton.disabled = false;
        submitButton.innerHTML = originalText;
    }
});

// ===================================
// Notification System
// ===================================
function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#00b894' : '#f5576c'};
        color: white;
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInRight 0.5s ease-out;
        font-family: 'Inter', sans-serif;
        font-weight: 500;
    `;

    const content = notification.querySelector('.notification-content');
    content.style.cssText = `
        display: flex;
        align-items: center;
        gap: 0.75rem;
    `;

    const icon = notification.querySelector('i');
    icon.style.fontSize = '1.5rem';

    // Add to page
    document.body.appendChild(notification);

    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 5000);
}

// Add notification animations to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

// ===================================
// Counter Animation for Stats
// ===================================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

// Animate stats when they come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            const statNumbers = entry.target.querySelectorAll('.stat-number');

            statNumbers.forEach(stat => {
                const text = stat.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                if (number) {
                    stat.textContent = '0';
                    setTimeout(() => {
                        animateCounter(stat, number);
                    }, 300);
                }
            });
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// ===================================
// Parallax Effect for Hero Section
// ===================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-background');

    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ===================================
// Active Navigation Link
// ===================================
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// ===================================
// Initialize on Page Load
// ===================================
window.addEventListener('load', () => {
    // Add loaded class to body for animations
    document.body.classList.add('loaded');

    // Hide scroll indicator after scroll
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 100) {
                scrollIndicator.style.opacity = '0';
            } else {
                scrollIndicator.style.opacity = '1';
            }
        }, { passive: true });
    }
});

// ===================================
// Performance Optimization
// ===================================
// Debounce function for scroll events
function debounce(func, wait = 10) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll handlers
window.addEventListener('scroll', debounce(() => {
    // Scroll handlers are already defined above
}, 10), { passive: true });

// ===================================
// 3D Carousel Logic
// ===================================
function init3DCarousel() {
    const carousel = document.getElementById('productCarousel');
    const items = carousel.querySelectorAll('.carousel-item');
    const totalItems = items.length;
    const angleStep = 360 / totalItems;
    let currentAngle = 0;
    let isDragging = false;
    let startX = 0;
    let rotationVelocity = 0.15; // Set to a slower, more elegant speed
    let isPaused = false;

    // Position items in a circle
    function positionItems() {
        const radius = window.innerWidth < 768 ? 320 : 450;
        items.forEach((item, index) => {
            const angle = index * angleStep;
            item.style.transform = `rotateY(${angle}deg) translateZ(${radius}px)`;
        });
    }

    positionItems();
    window.addEventListener('resize', positionItems);

    // Auto-rotation
    function rotate() {
        if (!isDragging && !isPaused) {
            currentAngle -= rotationVelocity;
            carousel.style.transform = `rotateY(${currentAngle}deg)`;
            updateActiveItem();
        }
        requestAnimationFrame(rotate);
    }

    // Pause on hover
    carousel.addEventListener('mouseenter', () => {
        isPaused = true;
    });

    carousel.addEventListener('mouseleave', () => {
        isPaused = false;
    });

    function updateActiveItem() {
        const normalizedAngle = ((-currentAngle % 360) + 360) % 360;
        const activeIndex = Math.round(normalizedAngle / angleStep) % totalItems;

        items.forEach((item, index) => {
            // Calculate shortest distance in the circle
            let diff = Math.abs(index - activeIndex);
            if (diff > totalItems / 2) diff = totalItems - diff;

            if (index === activeIndex) {
                item.classList.add('active');
                item.style.opacity = '1';
                item.style.filter = 'none';
                item.style.zIndex = '10';
            } else {
                item.classList.remove('active');
                // More aggressive fading for non-active items, but NO blurring as requested
                const fadeFactor = window.innerWidth < 768 ? 0.45 : 0.35;

                item.style.opacity = Math.max(0.1, 1 - (diff * fadeFactor));
                item.style.filter = 'none';
                item.style.zIndex = Math.round(10 - diff).toString();
            }
        });
    }

    // Interactive Dragging
    carousel.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.clientX;
        carousel.style.transition = 'none';
    });

    document.addEventListener('mousemove', (e) => {
        if (isDragging) {
            const dx = e.clientX - startX;
            currentAngle += dx * 0.2;
            startX = e.clientX;
            carousel.style.transform = `rotateY(${currentAngle}deg)`;
            updateActiveItem();
        }
    });

    document.addEventListener('mouseup', () => {
        isDragging = false;
        carousel.style.transition = 'transform 0.8s cubic-bezier(0.23, 1, 0.32, 1)';
    });

    // Touch support
    carousel.addEventListener('touchstart', (e) => {
        isDragging = true;
        startX = e.touches[0].clientX;
        carousel.style.transition = 'none';
    });

    carousel.addEventListener('touchmove', (e) => {
        if (isDragging) {
            const dx = e.touches[0].clientX - startX;
            currentAngle += dx * 0.2;
            startX = e.touches[0].clientX;
            carousel.style.transform = `rotateY(${currentAngle}deg)`;
            updateActiveItem();
        }
    });

    carousel.addEventListener('touchend', () => {
        isDragging = false;
        carousel.style.transition = 'transform 0.8s cubic-bezier(0.23, 1, 0.32, 1)';
    });

    rotate();
}

// Initialize on load
window.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('productCarousel')) {
        init3DCarousel();
    }
});

console.log('Zatropha Pharma Landing Page - Initialized Successfully ✓');

