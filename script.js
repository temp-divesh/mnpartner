// Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Navbar scroll effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            const offsetTop = target.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.15,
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
const animatedElements = document.querySelectorAll('.specialization-card, .service-category, .why-item');
animatedElements.forEach((element, index) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = `all 0.6s ease-out ${index * 0.1}s`;
    observer.observe(element);
});

// Observe dynamically added blog cards
const blogObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Form handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Here you would typically send the data to a server
        console.log('Form submitted:', data);
        
        // Show success message
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Message Sent!';
        submitButton.style.background = '#22c55e';
        submitButton.disabled = true;
        
        // Reset form
        contactForm.reset();
        
        // Reset button after 3 seconds
        setTimeout(() => {
            submitButton.textContent = originalText;
            submitButton.style.background = '';
            submitButton.disabled = false;
        }, 3000);
    });
}

// Parallax effect for hero accent
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroAccent = document.querySelector('.hero-accent');
    
    if (heroAccent) {
        heroAccent.style.transform = `translate(${scrolled * 0.05}px, ${scrolled * 0.05}px)`;
    }
});

// Add active state to navigation links based on scroll position
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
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

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Card hover effects
const cards = document.querySelectorAll('.specialization-card, .service-category, .why-item');
cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Smooth reveal animations
const revealElements = document.querySelectorAll('.nri-content, .about-content');
revealElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'all 0.8s ease-out';
    observer.observe(element);
});

// Blog: fetch Medium feed (@creatorschmidt) and render in #blog-list
(function () {
    const MEDIUM_RSS = 'https://medium.com/feed/@creatorschmidt';
    const RSS_TO_JSON = 'https://api.rss2json.com/v1/api.json';
    const blogList = document.getElementById('blog-list');
    const blogLoading = document.getElementById('blog-loading');
    const blogError = document.getElementById('blog-error');

    if (!blogList) return;

    function stripHtml(html) {
        const tmp = document.createElement('div');
        tmp.innerHTML = html || '';
        return (tmp.textContent || tmp.innerText || '').trim();
    }

    function formatDate(iso) {
        try {
            const d = new Date(iso);
            return d.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
        } catch (_) {
            return '';
        }
    }

    function excerpt(html, maxLen) {
        const text = stripHtml(html);
        if (text.length <= maxLen) return text;
        return text.slice(0, maxLen).trim() + '…';
    }

    fetch(RSS_TO_JSON + '?rss_url=' + encodeURIComponent(MEDIUM_RSS))
        .then(function (res) { return res.json(); })
        .then(function (data) {
            if (blogLoading) blogLoading.remove();
            if (blogError) blogError.hidden = true;

            if (data.status !== 'ok' || !Array.isArray(data.items) || data.items.length === 0) {
                if (blogError) blogError.hidden = false;
                return;
            }

            data.items.forEach(function (item, index) {
                const card = document.createElement('a');
                card.className = 'blog-card';
                card.href = item.link || '#';
                card.target = '_blank';
                card.rel = 'noopener noreferrer';
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                card.style.transition = 'all 0.6s ease-out ' + (index * 0.05) + 's';

                const img = item.thumbnail ? '<img class="blog-card-image" src="' + item.thumbnail + '" alt="" loading="lazy">' : '';
                card.innerHTML =
                    img +
                    '<div class="blog-card-body">' +
                    '<h3 class="blog-card-title">' + (item.title || 'Untitled').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</h3>' +
                    '<div class="blog-card-date">' + formatDate(item.pubDate) + '</div>' +
                    '<p class="blog-card-excerpt">' + excerpt(item.description, 140).replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</p>' +
                    '<span class="blog-card-read">Read on Medium →</span>' +
                    '</div>';

                blogList.appendChild(card);
                if (typeof blogObserver !== 'undefined') blogObserver.observe(card);
            });
        })
        .catch(function () {
            if (blogLoading) blogLoading.remove();
            if (blogError) blogError.hidden = false;
        });
})();
