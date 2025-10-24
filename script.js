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

// Navbar background on scroll
window.addEventListener('scroll', function () {
    const nav = document.querySelector('.neon-nav');
    if (window.scrollY > 100) {
        nav.style.background = 'rgba(10, 10, 15, 0.95)';
        nav.style.backdropFilter = 'blur(15px)';
    } else {
        nav.style.background = 'rgba(10, 10, 15, 0.9)';
        nav.style.backdropFilter = 'blur(10px)';
    }
});

// Form submission
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');

    // Here you would typically send the data to a server
    // For now, we'll just show an alert
    alert(`Thank you, ${name}! Your message has been sent. I'll get back to you soon!`);
    this.reset();
});

// Typing effect for hero section
const titles = ['Advanced Application Engineer', 'MLOps Specialist', 'Full-Stack Developer', 'DevOps Engineer'];
let titleIndex = 0;
let charIndex = 0;
let currentTitle = '';
let isDeleting = false;

function typeEffect() {
    const titleElement = document.querySelector('.neon-subtitle');

    if (!isDeleting && charIndex <= titles[titleIndex].length) {
        currentTitle = titles[titleIndex].substring(0, charIndex);
        charIndex++;
        titleElement.textContent = currentTitle;
        setTimeout(typeEffect, 100);
    } else if (isDeleting && charIndex >= 0) {
        currentTitle = titles[titleIndex].substring(0, charIndex);
        charIndex--;
        titleElement.textContent = currentTitle;
        setTimeout(typeEffect, 50);
    } else {
        isDeleting = !isDeleting;
        if (!isDeleting) {
            titleIndex = (titleIndex + 1) % titles.length;
        }
        setTimeout(typeEffect, 1000);
    }
}

// Start typing effect when page loads
window.addEventListener('load', typeEffect);

// Add floating animation to project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Add parallax effect to background
window.addEventListener('scroll', function () {
    const scrolled = window.pageYOffset;
    const stars = document.getElementById('stars');
    const stars2 = document.getElementById('stars2');
    const stars3 = document.getElementById('stars3');

    stars.style.transform = `translateY(${scrolled * 0.5}px)`;
    stars2.style.transform = `translateY(${scrolled * 0.3}px)`;
    stars3.style.transform = `translateY(${scrolled * 0.1}px)`;
});