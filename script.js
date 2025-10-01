// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Initialize EmailJS
(function() {
    // Initialize EmailJS with your public key
    emailjs.init("YOUR_PUBLIC_KEY"); // Replace with actual public key
})();

// Enhanced Form submission with EmailJS
document.querySelectorAll('.contact-form').forEach(contactForm => {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const formObject = {};
        formData.forEach((value, key) => {
            formObject[key] = value;
        });
        
        // Simple form validation
        const requiredFields = ['name', 'email', 'subject', 'message'];
        let isValid = true;
        
        requiredFields.forEach(field => {
            const input = this.querySelector(`[name="${field}"]`);
            if (!formObject[field] || formObject[field].trim() === '') {
                input.style.borderColor = '#e74c3c';
                isValid = false;
            } else {
                input.style.borderColor = '#e9ecef';
            }
        });
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const emailInput = this.querySelector('[name="email"]');
        if (!emailRegex.test(formObject.email)) {
            emailInput.style.borderColor = '#e74c3c';
            isValid = false;
        }
        
        if (isValid) {
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            const isArabic = document.documentElement.lang === 'ar';
            
            // Show loading state
            submitBtn.textContent = isArabic ? 'جاري الإرسال...' : 'Sending...';
            submitBtn.style.background = '#f39c12';
            submitBtn.disabled = true;
            
            // Prepare email parameters
            const templateParams = {
                from_name: formObject.name,
                from_email: formObject.email,
                phone: formObject.phone || 'Not provided',
                subject: formObject.subject,
                message: formObject.message,
                to_email: 'info@talaatalleikest.com',
                reply_to: formObject.email,
                language: isArabic ? 'Arabic' : 'English',
                timestamp: new Date().toLocaleString()
            };
            
            // Send email using EmailJS
            emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
                .then(() => {
                    // Success
                    submitBtn.textContent = isArabic ? 'تم الإرسال بنجاح!' : 'Message Sent Successfully!';
                    submitBtn.style.background = '#27ae60';
                    
                    // Reset form
                    this.reset();
                    
                    // Show success notification
                    showNotification(
                        isArabic ? 'تم إرسال رسالتك بنجاح. سنتواصل معك قريباً!' : 'Your message has been sent successfully. We\'ll get back to you soon!',
                        'success'
                    );
                    
                    // Reset button after 3 seconds
                    setTimeout(() => {
                        submitBtn.textContent = originalText;
                        submitBtn.style.background = '';
                        submitBtn.disabled = false;
                    }, 3000);
                    
                }, (error) => {
                    // Error fallback - use mailto
                    console.log('EmailJS failed, falling back to mailto:', error);
                    
                    const emailBody = `Name: ${formObject.name}
Email: ${formObject.email}
Phone: ${formObject.phone || 'Not provided'}
Subject: ${formObject.subject}

Message:
${formObject.message}

---
Sent from Talaat Alleik Est Contact Form
Date: ${new Date().toLocaleString()}`;
                    
                    const mailtoLink = `mailto:info@talaatalleikest.com?subject=Contact Form: ${formObject.subject}&body=${encodeURIComponent(emailBody)}`;
                    window.location.href = mailtoLink;
                    
                    submitBtn.textContent = isArabic ? 'فتح البريد الإلكتروني...' : 'Opening Email Client...';
                    submitBtn.style.background = '#3498db';
                    
                    setTimeout(() => {
                        submitBtn.textContent = originalText;
                        submitBtn.style.background = '';
                        submitBtn.disabled = false;
                        this.reset();
                    }, 2000);
                    
                    showNotification(
                        isArabic ? 'تم فتح تطبيق البريد الإلكتروني لإرسال رسالتك' : 'Email client opened to send your message',
                        'info'
                    );
                });
            
        } else {
            // Show error message
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            const isArabic = document.documentElement.lang === 'ar';
            
            submitBtn.textContent = isArabic ? 'يرجى ملء جميع الحقول المطلوبة' : 'Please fill all required fields';
            submitBtn.style.background = '#e74c3c';
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
            }, 3000);
            
            showNotification(
                isArabic ? 'يرجى ملء جميع الحقول المطلوبة بشكل صحيح' : 'Please fill all required fields correctly',
                'error'
            );
        }
    });
});

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '8px',
        color: 'white',
        fontWeight: '500',
        zIndex: '10000',
        maxWidth: '400px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease-in-out',
        fontSize: '14px',
        lineHeight: '1.4'
    });
    
    // Set background color based on type
    const colors = {
        success: '#27ae60',
        error: '#e74c3c',
        info: '#3498db',
        warning: '#f39c12'
    };
    notification.style.background = colors[type] || colors.info;
    
    // Add to document
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
    
    // Allow manual dismissal
    notification.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.about-card, .service-card, .contact-card');
    animateElements.forEach(el => {
        observer.observe(el);
    });
});

// Active navigation link highlighting
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Preloader (optional)
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Add smooth reveal animations for hero content
document.addEventListener('DOMContentLoaded', () => {
    const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-description, .hero-cta, .hero-stats');
    heroElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.animation = `fadeInUp 0.8s ease-out ${index * 0.2}s forwards`;
    });
});

// Parallax effect for hero background (subtle)
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    if (heroBackground) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Form input focus animations
document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        if (this.value === '') {
            this.parentElement.classList.remove('focused');
        }
    });
});

// Add loading states and micro-interactions
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function() {
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
    });
});

// Time-based Hero Background
function updateHeroBackground() {
    const heroBackground = document.querySelector('.hero-background');
    if (!heroBackground) return;
    
    const now = new Date();
    const hour = now.getHours();
    
    // Remove all time classes
    heroBackground.classList.remove('morning', 'afternoon', 'evening', 'night');
    
    // Add appropriate class based on time
    if (hour >= 6 && hour < 12) {
        heroBackground.classList.add('morning');
    } else if (hour >= 12 && hour < 17) {
        heroBackground.classList.add('afternoon');
    } else if (hour >= 17 && hour < 21) {
        heroBackground.classList.add('evening');
    } else {
        heroBackground.classList.add('night');
    }
}

// Enhanced Learn More button functionality
function initLearnMoreButton() {
    const learnMoreBtn = document.querySelector('a[href="#about"]');
    if (!learnMoreBtn) return;
    
    learnMoreBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Add visual feedback
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
        
        // Smooth scroll to about section with offset for fixed navbar
        const aboutSection = document.querySelector('#about');
        if (aboutSection) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = aboutSection.offsetTop - navbarHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Update hero background based on time
    updateHeroBackground();
    
    // Update every 30 minutes
    setInterval(updateHeroBackground, 30 * 60 * 1000);
    
    // Initialize Learn More button
    initLearnMoreButton();
    
    // Fix Arabic service cards visibility
    if (document.documentElement.lang === 'ar') {
        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards.forEach(card => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
            card.style.animation = 'none';
        });
    }
});

// Enhanced button interactions
function enhanceButtonInteractions() {
    // Add ripple effect to buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Add ripple animation CSS
const rippleCSS = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;

// Inject ripple CSS
const style = document.createElement('style');
style.textContent = rippleCSS;
document.head.appendChild(style);

// Initialize button interactions
document.addEventListener('DOMContentLoaded', enhanceButtonInteractions);