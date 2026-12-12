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
       NAV ACTIVE SCROLL
    ==========================*/
    var sections = $('section'),
        nav = $('.navbar-menu, .kl-list-use'),
        nav_height = 130;

    $(window).on('scroll', function () {

        var cur_pos = $(this).scrollTop();

        sections.each(function () {
            var top = $(this).offset().top - nav_height,
                bottom = top + $(this).outerHeight();

            if (cur_pos >= top && cur_pos <= bottom) {
                nav.find('a').removeClass('active');
                sections.removeClass('active');

                $(this).addClass('active');
                nav.find('a[href="#' + $(this).attr('id') + '"]').addClass('active');
            }
        });
    });

    /* =========================
       NAV CLICK
    ==========================*/
    nav.find('a').on('click', function () {
        var $el = $(this),
            id = $el.attr('href');

        if (!id || !$(id).length) return;

        $('html, body').animate({
            scrollTop: $(id).offset().top - nav_height
        }, 1000);

        return false;
    });

    /* =========================
       SLICK
    ==========================*/
    if ($.fn.slick) {

        $('.kl-list-slide-competence').slick({
            infinite: true,
            slidesToShow: 8,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 0,
            arrows: false,
            speed: 3000,
            cssEase: 'linear',
            responsive: [
                {
                    breakpoint: 768,
                    settings: { slidesToShow: 3 }
                },
                {
                    breakpoint: 992,
                    settings: { slidesToShow: 5 }
                }
            ]
        });

        $('.kl-list-testimonial').slick({
            infinite: true,
            autoplay: true,
            slidesToShow: 1,
            slidesToScroll: 1,
            arrows: false,
            centerPadding: '20px',
            responsive: [
                {
                    breakpoint: 768
                }
            ]
        });

    }

    /* =========================
       PORTFOLIO
    ==========================*/
    function checkRealisationCount() {
        var hiddenItems = $('.hidden-portfolio');
        var totalItems = $('.bloc-portfolio').length;

        if (totalItems <= 6) {
            $('#see-more').hide();
        } else {
            $('#see-more').show();
        }
    }

    $('#see-more').click(function () {
        $('.hidden-portfolio').slideDown().removeClass('hidden-portfolio');
        $('#see-more').fadeOut();
    });

    checkRealisationCount();
    
    if (typeof GLightbox !== 'undefined') {

        const lightbox = GLightbox({
            selector: '.glightbox',
            touchNavigation: true,
            loop: true
        });

    }

});
