// Main JavaScript for Almazdent Dental Website

document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all components
    initMobileMenu();
    initScrollToTop();
    initSmoothScrolling();
    initScrollAnimations();
    initContactForm();
    initPhoneLinks();
    initMapInteraction();
    
    console.log('Almazdent website initialized successfully');
});

// Mobile Menu Toggle
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            
            // Toggle icon
            const icon = mobileMenuBtn.querySelector('i');
            if (mobileMenu.classList.contains('hidden')) {
                icon.className = 'fas fa-bars text-xl';
            } else {
                icon.className = 'fas fa-times text-xl';
            }
        });
    }
}

// Scroll to Top Button
function initScrollToTop() {
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    
    if (scrollToTopBtn) {
        // Show/hide button based on scroll position
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.classList.remove('hidden');
                scrollToTopBtn.classList.add('opacity-100');
            } else {
                scrollToTopBtn.classList.add('hidden');
                scrollToTopBtn.classList.remove('opacity-100');
            }
        });
        
        // Scroll to top when clicked
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const mobileMenu = document.getElementById('mobile-menu');
                if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
                    const icon = mobileMenuBtn.querySelector('i');
                    icon.className = 'fas fa-bars text-xl';
                }
            }
        });
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                
                // Add staggered animation for service cards
                if (entry.target.classList.contains('service-card') || 
                    entry.target.classList.contains('doctor-card')) {
                    const cards = entry.target.parentElement.querySelectorAll('.service-card, .doctor-card');
                    cards.forEach((card, index) => {
                        setTimeout(() => {
                            card.classList.add('animate');
                        }, index * 100);
                    });
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
    
    // Add animate-on-scroll class to service and doctor cards
    document.querySelectorAll('.service-card, .doctor-card').forEach(card => {
        card.classList.add('animate-on-scroll');
        observer.observe(card);
    });
}

// Contact Form Handling (placeholder for future implementation)
function initContactForm() {
    const contactForms = document.querySelectorAll('.contact-form');
    
    contactForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show loading state
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Отправка...';
            submitBtn.disabled = true;
            submitBtn.classList.add('loading');
            
            // Simulate form submission (replace with actual implementation)
            setTimeout(() => {
                alert('Форма отправлена! Мы свяжемся с вами в ближайшее время.');
                form.reset();
                
                // Reset button state
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.classList.remove('loading');
            }, 2000);
        });
    });
}

// Phone Link Analytics (optional)
function initPhoneLinks() {
    document.querySelectorAll('a[href^="tel:"]').forEach(link => {
        link.addEventListener('click', function() {
            const phoneNumber = this.getAttribute('href').replace('tel:', '');
            console.log('Phone call initiated:', phoneNumber);
            
            // You can add analytics tracking here
            // gtag('event', 'phone_call', {
            //     'phone_number': phoneNumber
            // });
        });
    });
}

// Map Interaction
function initMapInteraction() {
    const mapContainer = document.querySelector('.map-container');
    
    if (mapContainer) {
        mapContainer.classList.add('cursor-pointer');
        
        mapContainer.addEventListener('click', function() {
            openMap();
        });
    }
}

// Open Map Function
function openMap() {
    const address = 'г. Минск, ул. Герасименко, 8';
    const encodedAddress = encodeURIComponent(address);
    
    // Try to open in different map applications
    const mapUrls = [
        `https://maps.google.com/maps?q=${encodedAddress}`,
        `https://yandex.ru/maps/?text=${encodedAddress}`,
        `https://maps.apple.com/?q=${encodedAddress}`
    ];
    
    // Open in new window/tab
    window.open(mapUrls[0], '_blank');
    
    console.log('Map opened for address:', address);
}

// Utility Functions

// Debounce function for performance optimization
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
        
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        
        if (callNow) func.apply(context, args);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Page Navigation Enhancement
function navigateToPage(pageName) {
    // This function can be used for future multi-page navigation
    console.log('Navigating to:', pageName);
    
    // For now, just scroll to section or show placeholder
    const section = document.getElementById(pageName);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    } else {
        alert(`Страница "${pageName}" находится в разработке`);
    }
}

// Form Validation Utilities
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\+]?[1-9][\d]{0,15}$/;
    return re.test(phone.replace(/\s/g, ''));
}

// Loading State Management
function showLoading(element) {
    element.classList.add('loading');
    element.disabled = true;
}

function hideLoading(element) {
    element.classList.remove('loading');
    element.disabled = false;
}

// Service Worker Registration (for future PWA functionality)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('Service Worker registered successfully');
            })
            .catch(function(error) {
                console.log('Service Worker registration failed');
            });
    });
}

// Add active navigation highlighting
window.addEventListener('scroll', throttle(function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('bg-blue-700', 'text-blue-200');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('bg-blue-700', 'text-blue-200');
        }
    });
}, 100));

// Error Handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error occurred:', e.error);
});

window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled promise rejection:', e.reason);
});

// Performance Monitoring
if ('performance' in window) {
    window.addEventListener('load', function() {
        setTimeout(function() {
            const perfData = performance.timing;
            const loadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`Page loaded in ${loadTime}ms`);
        }, 0);
    });
}

// Export functions for global use
window.AlmazDent = {
    openMap: openMap,
    navigateToPage: navigateToPage,
    validateEmail: validateEmail,
    validatePhone: validatePhone,
    showLoading: showLoading,
    hideLoading: hideLoading
};