export function initHeader() {
    const header = document.querySelector('#site-header');
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (header) {
        const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 20);
        updateHeader();
        window.addEventListener('scroll', updateHeader, { passive: true });
    }

    if (!header || !menuToggle || !navLinks) return;

    const closeMenu = () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menú');
    };

    menuToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    });

    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && navLinks.classList.contains('open')) {
            closeMenu();
            menuToggle.focus();
        }
    });
    document.addEventListener('click', event => {
        if (navLinks.classList.contains('open') && !header.contains(event.target)) closeMenu();
    });
}
