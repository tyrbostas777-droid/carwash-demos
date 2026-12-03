/* Crystal Car Wash — клиентские скрипты */
(function () {
    'use strict';

    /* ---------- Мобильное меню ---------- */
    var burger = document.getElementById('burger');
    var mobileMenu = document.getElementById('mobileMenu');
    var menuClose = document.getElementById('menuClose');

    function openMenu() {
        if (!mobileMenu) return;
        mobileMenu.classList.add('open');
        mobileMenu.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }
    function closeMenu() {
        if (!mobileMenu) return;
        mobileMenu.classList.remove('open');
        mobileMenu.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }
    if (burger) burger.addEventListener('click', openMenu);
    if (menuClose) menuClose.addEventListener('click', closeMenu);
    if (mobileMenu) {
        mobileMenu.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', closeMenu);
        });
    }

    /* ---------- Появление блоков при скролле ---------- */
    var revealItems = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revealItems.forEach(function (el) { io.observe(el); });
    } else {
        revealItems.forEach(function (el) { el.classList.add('is-visible'); });
    }

    /* ---------- FAQ ---------- */
    document.querySelectorAll('.faq-q').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var item = btn.closest('.faq-item');
            var isOpen = item.classList.contains('open');
            item.parentElement.querySelectorAll('.faq-item.open').forEach(function (openItem) {
                openItem.classList.remove('open');
                var q = openItem.querySelector('.faq-q');
                if (q) q.setAttribute('aria-expanded', 'false');
            });
            if (!isOpen) {
                item.classList.add('open');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });

    /* ---------- Карусель галереи ---------- */
    var gallery = document.querySelector('.gallery-carousel');
    if (gallery) {
        if (window.Flickity) {
            new Flickity(gallery, {
                cellAlign: 'left',
                contain: true,
                wrapAround: true,
                prevNextButtons: true,
                pageDots: false,
                lazyLoad: 2
            });
        } else {
            gallery.classList.add('no-flickity');
        }
    }

    /* ---------- Лайтбокс ---------- */
    var modalEl = document.getElementById('imageModal');
    var modalImg = document.getElementById('modalImage');
    if (modalEl && modalImg && window.bootstrap) {
        var imageModal = new bootstrap.Modal(modalEl);
        document.querySelectorAll('.gallery-item').forEach(function (item) {
            item.addEventListener('click', function (e) {
                e.preventDefault();
                var src = item.getAttribute('data-img');
                if (!src) {
                    var img = item.querySelector('img');
                    src = img ? img.getAttribute('src') : '';
                }
                if (!src) return;
                modalImg.src = src;
                imageModal.show();
            });
        });
    }

    /* ---------- Клик по услуге → к блоку «Позвоните» ---------- */
    function scrollToCall() {
        var card = document.getElementById('call');
        if (!card) return;
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.remove('flash');
        void card.offsetWidth;
        card.classList.add('flash');
        setTimeout(function () { card.classList.remove('flash'); }, 1500);
    }

    document.querySelectorAll('[data-service]').forEach(function (el) {
        el.addEventListener('click', function (e) {
            e.preventDefault();
            scrollToCall();
        });
        el.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                scrollToCall();
            }
        });
    });

    /* ---------- Подсветка активного раздела ---------- */
    var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.main-nav a[href^="#"]'));
    if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
        var navObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                var id = '#' + entry.target.id;
                navLinks.forEach(function (link) {
                    link.classList.toggle('is-active', link.getAttribute('href') === id);
                });
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        sections.forEach(function (s) { navObserver.observe(s); });
    }

    /* ---------- Год в футере ---------- */
    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    /* ---------- Клик по логотипу: наверх ---------- */
    document.querySelectorAll('a.logo').forEach(function (logo) {
        logo.addEventListener('click', function (e) {
            if (logo.getAttribute('href') === 'index.html' && window.scrollY > 300) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });
})();
