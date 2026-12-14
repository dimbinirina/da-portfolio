$(document).ready(function () {

    /* =========================
       WOW
    ==========================*/
    if (typeof WOW !== 'undefined') {
        new WOW().init();
    }

    /* =========================
       HEADER FIXED
    ==========================*/
    $(window).on('scroll', function () {
        if ($(window).scrollTop() >= 100) {
            $(".header").addClass('header-fixed');
        } else {
            $(".header").removeClass('header-fixed');
        }
        return false;
    });

    /* =========================
       RETURN UP
    ==========================*/
    const returnUp = document.querySelector(".ruturn-up");

    window.addEventListener("scroll", function () {
        if (!returnUp) return;

        if (window.scrollY > 100) {
            returnUp.classList.add("show");
        } else {
            returnUp.classList.remove("show");
        }
    });

    /* =========================
       SCROLL TOP BUTTON
    ==========================*/
    $("#to-header").on('click', function (event) {
        if (event.isTrigger == undefined) {
            $('html, body').animate({
                scrollTop: $("#wrapper").offset().top - 1500
            }, 1000);
        }
    });

    /* =========================
       PRELOADER
    ==========================*/
    $(".se-pre-con").fadeOut("slow");

    /* =========================
       SMOOTH SCROLL
    ==========================*/
    $(document).on("scroll", onscroll);

    $('a[href*="#"]').on('click', function (evt) {

        const url = new URL(this.href, window.location.href);
        const target = url.hash;

        // L'ancre n'existe pas sur la page actuelle :
        // on laisse WordPress/navigateur gérer la redirection.
        if (!target || !$(target).length) {
            return;
        }

        evt.preventDefault();

        $('html, body').stop().animate({
            scrollTop: $(target).offset().top - 130
        }, 30);
    });

    /* =========================
   NAV ACTIVE
==========================*/

function updateNavActive() {

    const navLinks = document.querySelectorAll(
        '.navbar-menu a, .kl-list-use a'
    );

    const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
    const isHome = currentPath === '/';

    // Retirer toutes les classes active
    navLinks.forEach(link => {
        link.classList.remove('active');
    });

    // Déterminer la section actuellement visible
    let currentSection = null;

    if (isHome) {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 150;

        sections.forEach(section => {
            if (section.offsetTop <= scrollPosition) {
                currentSection = section.id;
            }
        });
    }

    // Gérer les liens du menu
    navLinks.forEach(link => {

        const url = new URL(link.href, window.location.href);

        const linkPath = url.pathname.replace(/\/+$/, '') || '/';

        // Lien vers une section de la page d'accueil
        if (isHome && linkPath === '/' && url.hash) {

            if (url.hash === '#' + currentSection) {
                link.classList.add('active');
            }

            return;
        }

        // Lien vers une page React
        if (linkPath === currentPath && !url.hash) {
            link.classList.add('active');
        }

    });
}

// Au chargement
updateNavActive();

// Au scroll
window.addEventListener('scroll', updateNavActive);

// Au changement de page via React Router
document.addEventListener('click', function (event) {

    const link = event.target.closest(
        '.navbar-menu a, .kl-list-use a'
    );

    if (link) {
        setTimeout(updateNavActive, 100);
    }

});

// Navigation précédent / suivant
window.addEventListener('popstate', updateNavActive);
window.addEventListener('hashchange', updateNavActive);


    /* =========================
       PORTFOLIO
    ==========================*/

    $('#see-more').click(function () {
        $('.hidden-portfolio').slideDown().removeClass('hidden-portfolio');
        $('#see-more').fadeOut();
    });

});
