
// Бургер меню
const burgerBtn = document.querySelector('.burger-btn');
const mobileMenu = document.querySelector('.mobile-menu');
const closeBtn = document.querySelector('.mobile-close');
const overlay = document.querySelector('.menu-overlay');

function openMenu() {
    mobileMenu.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMenu() {
    mobileMenu.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

if (burgerBtn) burgerBtn.addEventListener('click', openMenu);
if (closeBtn) closeBtn.addEventListener('click', closeMenu);
if (overlay) overlay.addEventListener('click', closeMenu);


for (let n = 1; n <= 21; n++) {
        // Вычисляем G(n)
        if (n < 4) {
            g[n] = 2 * n;
        } else {
            // g[n] зависит от f[n-2], g[n-1] и f[n-3]
            g[n] = f[n - 2] + g[n - 1] - f[n - 3];
        }

        // Вычисляем F(n)
        if (n < 3) {
            f[n] = n + 5;
        } else {
            // f[n] зависит от f[n-1], g[n-1], g[n-2]
            // Важно: на шаге n=3 нам уже нужны g[2] и g[1], 
            // которые мы вычислили выше
            f[n] = f[n - 1] + 2 * g[n - 1] + 3 + g[n - 2];
        }
    }