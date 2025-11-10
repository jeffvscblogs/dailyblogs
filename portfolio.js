// ============================================
// Juman Deep Bharati - Portfolio JavaScript
// Interactive Comic-Style Effects
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initScrollAnimations();
    initPortfolioFilters();
    initContactForm();
    initParallaxEffects();
    initDoodleAnimations();
    initTypewriterEffect();
    initCameraFlash();
    
    console.log('🎨 Portfolio loaded! Let\'s create something amazing!');
});

// ============================================
// NAVIGATION
// ============================================
function initNavigation() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-link');
    
    // Mobile menu toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Animate hamburger
            const spans = menuToggle.querySelectorAll('span');
            spans[0].style.transform = navLinks.classList.contains('active') 
                ? 'rotate(45deg) translateY(8px)' 
                : 'none';
            spans[1].style.opacity = navLinks.classList.contains('active') ? '0' : '1';
            spans[2].style.transform = navLinks.classList.contains('active') 
                ? 'rotate(-45deg) translateY(-8px)' 
                : 'none';
        });
    }
    
    // Smooth scroll and close mobile menu
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
                
                // Close mobile menu
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    const spans = menuToggle.querySelectorAll('span');
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                }
            }
        });
    });
    
    // Active link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                
                // Add wiggle effect to skill cards
                if (entry.target.classList.contains('skill-card')) {
                    entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards, wiggle 3s infinite ease-in-out';
                }
            }
        });
    }, observerOptions);
    
    // Observe elements
    const elementsToAnimate = document.querySelectorAll('.about-content, .skill-card, .contact-content');
    elementsToAnimate.forEach(el => observer.observe(el));
}

// ============================================
// PORTFOLIO FILTERS
// ============================================
function initPortfolioFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            
            portfolioItems.forEach((item, index) => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'none';
                    setTimeout(() => {
                        item.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`;
                    }, 10);
                } else {
                    item.style.display = 'none';
                }
            });
            
            // Add sketch sound effect (visual feedback)
            createSketchEffect(btn);
        });
    });
}

// ============================================
// CAMERA FLASH EFFECT
// ============================================
function initCameraFlash() {
    const portfolioCards = document.querySelectorAll('.portfolio-card');
    
    portfolioCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const flash = card.querySelector('.camera-flash');
            if (flash) {
                flash.style.animation = 'none';
                setTimeout(() => {
                    flash.style.animation = 'flash 0.5s ease-out';
                }, 10);
            }
        });
    });
}

// ============================================
// CONTACT FORM
// ============================================
function initContactForm() {
    const form = document.getElementById('contact-form');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Create success message
            showNotification(`Thanks ${name}! Your message has been sent! 🎨`, 'success');
            
            // Reset form
            form.reset();
            
            // Add sketch effect
            createSketchEffect(form);
        });
        
        // Add focus effects to form inputs
        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                input.parentElement.style.transform = 'translateX(5px)';
            });
            
            input.addEventListener('blur', () => {
                input.parentElement.style.transform = 'translateX(0)';
            });
        });
    }
}

// ============================================
// PARALLAX EFFECTS
// ============================================
function initParallaxEffects() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        // Parallax for doodles
        const doodles = document.querySelectorAll('.doodle');
        doodles.forEach((doodle, index) => {
            const speed = 0.5 + (index * 0.1);
            doodle.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.05}deg)`;
        });
        
        // Parallax for scribbles
        const scribbles = document.querySelectorAll('.scribble');
        scribbles.forEach((scribble, index) => {
            const speed = 0.3 + (index * 0.1);
            scribble.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// ============================================
// DOODLE ANIMATIONS
// ============================================
function initDoodleAnimations() {
    // Animate avatar eyes to follow cursor
    const eyes = document.querySelectorAll('.eye');
    
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        eyes.forEach(eye => {
            const rect = eye.getBoundingClientRect();
            const eyeX = rect.left + rect.width / 2;
            const eyeY = rect.top + rect.height / 2;
            
            const angle = Math.atan2(mouseY - eyeY, mouseX - eyeX);
            const distance = Math.min(3, Math.hypot(mouseX - eyeX, mouseY - eyeY) / 100);
            
            const pupilX = Math.cos(angle) * distance;
            const pupilY = Math.sin(angle) * distance;
            
            eye.style.transform = `translate(${pupilX}px, ${pupilY}px)`;
        });
    });
    
    // Wiggle sticky notes on hover
    const stickyNotes = document.querySelectorAll('.sticky-note');
    stickyNotes.forEach(note => {
        note.addEventListener('mouseenter', () => {
            note.style.animation = 'wiggle 0.5s ease-in-out';
        });
        
        note.addEventListener('animationend', () => {
            note.style.animation = '';
        });
    });
    
    // Bounce polaroid on hover
    const polaroids = document.querySelectorAll('.polaroid');
    polaroids.forEach(polaroid => {
        polaroid.addEventListener('mouseenter', () => {
            polaroid.style.animation = 'bounce 0.5s ease-in-out';
        });
        
        polaroid.addEventListener('animationend', () => {
            polaroid.style.animation = '';
        });
    });
}

// ============================================
// TYPEWRITER EFFECT
// ============================================
function initTypewriterEffect() {
    const typewriterElements = document.querySelectorAll('.typewriter');
    
    typewriterElements.forEach(element => {
        const text = element.textContent;
        element.textContent = '';
        element.style.width = '0';
        
        let index = 0;
        const speed = 100;
        
        function type() {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                element.style.width = 'auto';
                index++;
                setTimeout(type, speed);
            }
        }
        
        // Start typing after a delay
        setTimeout(type, 1000);
    });
}

// ============================================
// SKETCH EFFECT
// ============================================
function createSketchEffect(element) {
    const rect = element.getBoundingClientRect();
    const sketch = document.createElement('div');
    
    sketch.style.position = 'fixed';
    sketch.style.left = rect.left + 'px';
    sketch.style.top = rect.top + 'px';
    sketch.style.width = rect.width + 'px';
    sketch.style.height = rect.height + 'px';
    sketch.style.border = '2px solid #ff6b6b';
    sketch.style.pointerEvents = 'none';
    sketch.style.zIndex = '9999';
    sketch.style.animation = 'sketchDraw 0.5s ease-out forwards';
    
    document.body.appendChild(sketch);
    
    setTimeout(() => {
        sketch.remove();
    }, 500);
}

// Add sketch animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes sketchDraw {
        0% {
            opacity: 1;
            transform: scale(1);
        }
        100% {
            opacity: 0;
            transform: scale(1.1);
        }
    }
`;
document.head.appendChild(style);

// ============================================
// NOTIFICATION SYSTEM
// ============================================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const colors = {
        success: '#6bcf7f',
        error: '#ff6b6b',
        info: '#4ecdc4',
        warning: '#ffd93d'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: white;
        color: var(--ink-black);
        padding: 1.5rem 2rem;
        border: 3px solid ${colors[type]};
        box-shadow: 6px 6px 0 rgba(0, 0, 0, 0.1);
        z-index: 10000;
        font-family: var(--font-handwriting);
        font-size: 1.2rem;
        max-width: 400px;
        animation: slideInRight 0.5s ease-out, wiggle 0.5s ease-in-out 0.5s;
        transform: rotate(-2deg);
    `;
    
    notification.textContent = message;
    
    // Add close button
    const closeBtn = document.createElement('button');
    closeBtn.textContent = '×';
    closeBtn.style.cssText = `
        position: absolute;
        top: 5px;
        right: 10px;
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: var(--ink-black);
    `;
    closeBtn.onclick = () => notification.remove();
    notification.appendChild(closeBtn);
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => notification.remove(), 500);
    }, 5000);
}

// Add notification animations
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0) rotate(-2deg);
        }
        to {
            opacity: 0;
            transform: translateX(100%) rotate(5deg);
        }
    }
`;
document.head.appendChild(notificationStyle);

// ============================================
// EASTER EGGS
// ============================================
let clickCount = 0;
const logo = document.querySelector('.logo');

if (logo) {
    logo.addEventListener('click', () => {
        clickCount++;
        
        if (clickCount === 5) {
            showNotification('🕷️ With great creativity comes great responsibility!', 'info');
            createConfetti();
            clickCount = 0;
        }
    });
}

// ============================================
// CONFETTI EFFECT
// ============================================
function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#ffd93d', '#6bcf7f'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            top: -10px;
            left: ${Math.random() * 100}%;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            transform: rotate(${Math.random() * 360}deg);
            animation: confettiFall ${2 + Math.random() * 3}s linear forwards;
            z-index: 9999;
            pointer-events: none;
        `;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 5000);
    }
}

// Add confetti animation
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(confettiStyle);

// ============================================
// DRAWING ANIMATION ON SCROLL
// ============================================
function initDrawingAnimation() {
    const paths = document.querySelectorAll('.sketch-line');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'draw 2s ease-out forwards';
            }
        });
    }, { threshold: 0.5 });
    
    paths.forEach(path => observer.observe(path));
}

initDrawingAnimation();

// ============================================
// CURSOR TRAIL EFFECT
// ============================================
let cursorTrail = [];
const maxTrailLength = 10;

document.addEventListener('mousemove', (e) => {
    // Only on desktop
    if (window.innerWidth > 768) {
        const trail = document.createElement('div');
        trail.style.cssText = `
            position: fixed;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            width: 5px;
            height: 5px;
            background: var(--red-accent);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9998;
            opacity: 0.5;
            animation: trailFade 0.5s ease-out forwards;
        `;
        
        document.body.appendChild(trail);
        cursorTrail.push(trail);
        
        if (cursorTrail.length > maxTrailLength) {
            const oldTrail = cursorTrail.shift();
            oldTrail.remove();
        }
        
        setTimeout(() => trail.remove(), 500);
    }
});

// Add trail animation
const trailStyle = document.createElement('style');
trailStyle.textContent = `
    @keyframes trailFade {
        to {
            opacity: 0;
            transform: scale(0);
        }
    }
`;
document.head.appendChild(trailStyle);

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================
// Debounce function for scroll events
function debounce(func, wait) {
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

// Throttle function for mousemove events
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ============================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================
// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    // Press 'H' to go to home
    if (e.key === 'h' || e.key === 'H') {
        document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
    }
    
    // Press 'C' to go to contact
    if (e.key === 'c' || e.key === 'C') {
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    }
});

// Add focus visible for keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// Add focus styles
const focusStyle = document.createElement('style');
focusStyle.textContent = `
    .keyboard-nav *:focus {
        outline: 3px solid var(--red-accent);
        outline-offset: 3px;
    }
`;
document.head.appendChild(focusStyle);

// ============================================
// CONSOLE ART
// ============================================
console.log(`
    ╔═══════════════════════════════════════╗
    ║                                       ║
    ║   🎨 Juman Deep Bharati Portfolio    ║
    ║                                       ║
    ║   Made with ❤️ and lots of doodles   ║
    ║                                       ║
    ║   Press H for Home                    ║
    ║   Press C for Contact                 ║
    ║   Click logo 5 times for surprise!    ║
    ║                                       ║
    ╚═══════════════════════════════════════╝
`);

// ============================================
// LOADING COMPLETE
// ============================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    console.log('✨ All assets loaded! Ready to create!');
});
