// Theme Toggle Functionality
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const themeIcon = themeToggle.querySelector('i');

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
body.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

// Typing Animation for Hero Section
document.addEventListener('DOMContentLoaded', () => {
    const typingText = document.querySelector('.typing-text');
    const typingText2 = document.querySelector('.typing-text-2');
    const roles1 = ['AI Engineer', 'ML Engineer', 'Deep Learning Expert', 'Problem Solver'];
    const roles2 = ['Data Science Enthusiast', 'Analytics Expert', 'Research Enthusiast', 'Innovation Driver'];
    
    let roleIndex1 = 0, roleIndex2 = 0;
    let charIndex1 = 0, charIndex2 = 0;
    let isDeleting1 = false, isDeleting2 = false;
    
    function typeRole1() {
        const currentRole = roles1[roleIndex1];
        
        if (isDeleting1) {
            typingText.textContent = currentRole.substring(0, charIndex1 - 1);
            charIndex1--;
        } else {
            typingText.textContent = currentRole.substring(0, charIndex1 + 1);
            charIndex1++;
        }
        
        let typeSpeed = isDeleting1 ? 50 : 100;
        
        if (!isDeleting1 && charIndex1 === currentRole.length) {
            typeSpeed = 2000;
            isDeleting1 = true;
        } else if (isDeleting1 && charIndex1 === 0) {
            isDeleting1 = false;
            roleIndex1 = (roleIndex1 + 1) % roles1.length;
            typeSpeed = 500;
        }
        
        setTimeout(typeRole1, typeSpeed);
    }
    
    function typeRole2() {
        const currentRole = roles2[roleIndex2];
        
        if (isDeleting2) {
            typingText2.textContent = currentRole.substring(0, charIndex2 - 1);
            charIndex2--;
        } else {
            typingText2.textContent = currentRole.substring(0, charIndex2 + 1);
            charIndex2++;
        }
        
        let typeSpeed = isDeleting2 ? 50 : 100;
        
        if (!isDeleting2 && charIndex2 === currentRole.length) {
            typeSpeed = 3000;
            isDeleting2 = true;
        } else if (isDeleting2 && charIndex2 === 0) {
            isDeleting2 = false;
            roleIndex2 = (roleIndex2 + 1) % roles2.length;
            typeSpeed = 700;
        }
        
        setTimeout(typeRole2, typeSpeed);
    }
    
    typeRole1();
    setTimeout(typeRole2, 1500);
});

themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    if (theme === 'dark') {
        themeIcon.className = 'fas fa-sun';
    } else {
        themeIcon.className = 'fas fa-moon';
    }
}

// Smooth Scrolling for Navigation Links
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

// Download CV Functionality
document.getElementById('download-cv').addEventListener('click', function(e) {
    // The download will work automatically with the updated href and download attributes
    // Add a visual feedback
    const btn = this;
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> Downloaded!';
    btn.style.background = '#10b981';
    
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
    }, 2000);
});

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        if (body.getAttribute('data-theme') === 'dark') {
            navbar.style.background = 'rgba(17, 24, 39, 0.95)';
        }
    } else {
        navbar.style.background = 'var(--bg-primary)';
    }
});

// Intersection Observer for Animation on Scroll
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

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.skill-category, .project-card, .education-item, .internship-item, .automation-skill');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Active Navigation Link Highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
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

// ChatGPT-style Streaming Effect for About Section
function streamingEffect() {
    const aboutText = document.getElementById('about-text');
    const fullText = aboutText.innerHTML;
    const words = fullText.split(' ');
    
    aboutText.innerHTML = '<span class="streaming-cursor"></span>';
    
    let wordIndex = 0;
    let currentText = '';
    
    function addWord() {
        if (wordIndex < words.length) {
            currentText += (wordIndex > 0 ? ' ' : '') + words[wordIndex];
            aboutText.innerHTML = currentText + '<span class="streaming-cursor"></span>';
            wordIndex++;
            
            // Variable delay for more natural feel
            const delay = Math.random() * 100 + 50; // 50-150ms
            setTimeout(addWord, delay);
        } else {
            // Remove cursor when done
            aboutText.innerHTML = currentText;
        }
    }
    
    // Start after a brief delay
    setTimeout(addWord, 800);
}

// Intersection Observer for About Section
const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            streamingEffect();
            aboutObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

// Experience Tabs Functionality
function initExperienceTabs() {
    const tabs = document.querySelectorAll('.experience-tab');
    const contents = document.querySelectorAll('.experience-detail');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.dataset.tab;
            
            // Remove active class from all tabs and contents
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            tab.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const aboutSection = document.getElementById('about-text');
    if (aboutSection) {
        aboutObserver.observe(aboutSection);
    }
    
    // Initialize experience tabs
    initExperienceTabs();
});

// Scroll to Top Button Functionality
const scrollToTopBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Add active link styles and typing cursor
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--primary-color) !important;
        font-weight: 600;
    }
    
    .typing-text::after {
        content: '|';
        animation: blink 1s infinite;
        color: var(--primary-color);
    }
    
    .typing-text-2::after {
        content: '|';
        animation: blink 1s infinite;
        color: var(--primary-color);
    }
    
    @keyframes blink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
    }
`;
document.head.appendChild(style);