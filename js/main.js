(function ($) {
    "use strict";

    // Navbar on scrolling
    $(window).scroll(function () {
        if ($(this).scrollTop() > 200) {
            $('.navbar').fadeIn('slow').css('display', 'flex');
        } else {
            $('.navbar').fadeOut('slow').css('display', 'none');
        }
    });

    // Smooth scrolling on the navbar links
    $(".navbar-nav a, .btn-scroll").on('click', function (event) {
        if (this.hash !== "") {
            event.preventDefault();
            
            $('html, body').animate({
                scrollTop: $(this.hash).offset().top - 45
            }, 1500, 'easeInOutExpo');
            
            if ($(this).parents('.navbar-nav').length) {
                $('.navbar-nav .active').removeClass('active');
                $(this).closest('a').addClass('active');
            }
        }
    });

    // Scroll to Bottom
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.scroll-to-bottom').fadeOut('slow');
        } else {
            $('.scroll-to-bottom').fadeIn('slow');
        }
    });

    // Portfolio isotope and filter
    var portfolioIsotope = $('.portfolio-container').isotope({
        itemSelector: '.portfolio-item',
        layoutMode: 'fitRows'
    });
    $('#portfolio-flters li').on('click', function () {
        $("#portfolio-flters li").removeClass('active');
        $(this).addClass('active');

        portfolioIsotope.isotope({filter: $(this).data('filter')});
    });
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 200) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });

    // Gallery carousel
    $(".gallery-carousel").owlCarousel({
        autoplay: false,
        smartSpeed: 1500,
        dots: false,
        loop: true,
        nav : true,
        navText : [
            '<i class="fa fa-angle-left" aria-hidden="true"></i>',
            '<i class="fa fa-angle-right" aria-hidden="true"></i>'
        ],
        responsive: {
            0:{ items:1 },
            576:{ items:2 },
            768:{ items:3 },
            992:{ items:4 },
            1200:{ items:5 }
        }
    });

    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        items: 1,
        dots: false,
        loop: true,
        nav : true,
        navText : [
            '<i class="fa fa-angle-left" aria-hidden="true"></i>',
            '<i class="fa fa-angle-right" aria-hidden="true"></i>'
        ],
    });

    // Header carousel continuous rotation
    $('#header-carousel').carousel({
        interval: 2000,   // 2 sec = 2000ms
        ride: 'carousel',
        pause: false,    // never stop on hover
        wrap: true       // keep cycling
    });

})(jQuery);



document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.counter');
    let counted = false; // ensure counting happens only once

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if(entry.isIntersecting && !counted) {
                counters.forEach(counter => {
                    const updateCount = () => {
                        const target = +counter.getAttribute('data-target');
                        const count = +counter.innerText;
                        const increment = target / 100;

                        if(count < target) {
                            counter.innerText = Math.ceil(count + increment);
                            setTimeout(updateCount, 20);
                        } else {
                            counter.innerText = target + (target > 1 ? '+' : '');
                        }
                    }
                    updateCount();
                });
                counted = true;
            }
        });
    }, { threshold: 0.5 }); // trigger when 50% visible

    const aboutSection = document.getElementById('about');
    observer.observe(aboutSection);
});

$(document).ready(function(){
  $(".gallery-carousel").owlCarousel({
    loop:true,
    margin:15,
    nav:false,
    dots:false,
    autoplay:true,
    autoplayTimeout:1,          // no waiting
    autoplaySpeed:2000,         // speed of continuous slide (2s for full move)
    slideTransition:'linear',   // makes it smooth continuous
    smartSpeed:2000,
    autoplayHoverPause:true,
    responsive:{
      0:{ items:1 },
      576:{ items:2 },
      768:{ items:3 },
      992:{ items:4 }
    }
  });
});


// Counter animation function
function animateCounter(counter) {
    const target = +counter.getAttribute("data-target");
    const speed = 50; // smaller = faster

    let count = 0;
    const updateCount = () => {
        if (count < target) {
            count += Math.ceil(target / 100); // smooth increment
            counter.innerText = count > target ? target : count;
            requestAnimationFrame(updateCount);
        }
    };
    updateCount();
}

// Intersection Observer to trigger when visible
const counters = document.querySelectorAll(".counter");
const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target); // run once
            }
        });
    },
    { threshold: 0.5 } // trigger when 50% visible
);

counters.forEach(counter => {
    observer.observe(counter);
});