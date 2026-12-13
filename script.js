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

// Simple reveal animation on scroll
const revealElements = document.querySelectorAll('.project-card, .about-section, .hero-content, .hero-image');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
};

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    revealObserver.observe(el);
});

// Theme Toggle Logic
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const themeIcon = themeToggle.querySelector('i');

// Verifica se há preferência salva
let currentTheme = null;
try { currentTheme = localStorage.getItem('theme'); } catch (e) {}
if (currentTheme === 'light') {
    body.classList.add('light-mode');
    themeIcon.classList.replace('fa-sun', 'fa-moon');
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    if (body.classList.contains('light-mode')) {
        try { localStorage.setItem('theme', 'light'); } catch (e) {}
        themeIcon.classList.replace('fa-sun', 'fa-moon');
    } else {
        try { localStorage.setItem('theme', 'dark'); } catch (e) {}
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }
});

// Alternador de idioma (PT padrão, EN secundário)
(function () {
    const nodes = Array.from(document.querySelectorAll('[data-en]'));
    nodes.forEach(n => n.setAttribute('data-pt', n.textContent));
    const btn = document.getElementById('lang-toggle');
    let en = false;
    try { en = localStorage.getItem('lang') === 'en'; } catch (e) {}
    function apply() {
        nodes.forEach(n => { n.textContent = en ? n.getAttribute('data-en') : n.getAttribute('data-pt'); });
        document.documentElement.lang = en ? 'en' : 'pt-BR';
        btn.textContent = en ? 'PT' : 'EN';
    }
    btn.addEventListener('click', () => {
        en = !en;
        try { localStorage.setItem('lang', en ? 'en' : 'pt'); } catch (e) {}
        apply();
    });
    if (en) apply();
})();
