const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.getElementById('main-nav');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!isOpen));
        navMenu.classList.toggle('is-open', !isOpen);
    });

    navMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navToggle.setAttribute('aria-expanded', 'false');
            navMenu.classList.remove('is-open');
        });
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 1024) {
            navToggle.setAttribute('aria-expanded', 'false');
            navMenu.classList.remove('is-open');
        }
    });
}