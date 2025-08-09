// SEARCH

$(document).ready(function () {
    $('.tag-search button').click(function () {
        $('.search-lbl-list').slideUp('');
        $('.tag-search-list').slideToggle('');
        event.stopPropagation();
    });
    $(document).click(function () {
        $('.tag-search-list').slideUp('');
        event.stopPropagation();
    });
    $('.tag-search-list').click(function () {
        event.stopPropagation();
    });
});

$('.search-lbl input').keyup(function () {
    if ($(this).val() > '0') {
        $('.search-lbl-list').slideDown();
    } else {
        $('.search-lbl-list').slideUp();
    }
});

// SEARCH


// OWL-SLIDER



// TRENDING-PRODUCTS-*-TOP-SELLING-*-NEW-ARRIVALS

$(document).ready(function () {
    $("#trending-products-slider, #top-selling-slider, #new-arrivals-slider, #deal-day-slider").owlCarousel({
        items: 4,
        loop: false,
        center: false,
        autoplay: true,
        margin: 20,
        dots: false,
        nav: true,
        rewind: true,
        autoplayTimeout: 6000,
        autoplaySpeed: 2000,
        autoplayHoverPause: true,
        responsive: {
            0: {
                items: 1,
            },
            600: {
                items: 3,
            },
            1000: {
                items: 4,
            }
        }
    });
    $(".owl-prev").html('<i class="far fa-chevron-left"></i>');
    $(".owl-next").html('<i class="far fa-chevron-right"></i>');
});

// $(document).ready(function () {
//     $("#new-arrivals-slider, #deal-day-slider").owlCarousel({
//         items: 5,
//         loop: false,
//         center: false,
//         autoplay: true,
//         margin: 20,
//         dots: false,
//         nav: true,
//         rewind: true,
//         autoplayTimeout: 3000,
//         autoplaySpeed: 1000,
//         autoplayHoverPause: true,
//         responsive: {
//             0: {
//                 items: 1,
//             },
//             600: {
//                 items: 3,
//             },
//             1000: {
//                 items: 5,
//             }
//         }
//     });
//     $(".owl-prev").html('<i class="far fa-chevron-left"></i>');
//     $(".owl-next").html('<i class="far fa-chevron-right"></i>');
// });


// TRENDING-PRODUCTS-*-TOP-SELLING-*-NEW-ARRIVALS

// PRODUCT-DETAILS-BOTTOM

$(document).ready(function () {
    $("#products-details-1, #products-details-2, #products-details-3").owlCarousel({
        items: 4,
        loop: false,
        center: false,
        autoplay: true,
        margin: 20,
        dots: false,
        nav: false,
        rewind: true,
        autoplayTimeout: 3000,
        autoplaySpeed: 1000,
        autoplayHoverPause: true,
        responsive: {
            0: {
                items: 1,
            },
            600: {
                items: 3,
            },
            1000: {
                items: 4,
            }
        }
    });
});


// OWL-SLIDER



// PASSOWRD-HIDE-SHOW


$(function () {

    $('.eye').click(function () {
        if ($(this).hasClass('eye-close')) {
            $(this).removeClass('eye-close');
            $(this).addClass('eye-open');
            $(this).parent().parent().find('.password').attr('type', 'text');
        } else {
            $(this).removeClass('eye-open');
            $(this).addClass('eye-close');
            $(this).parent().parent().find('.password').attr('type', 'password');
        }
    });
});

// PASSOWRD-HIDE-SHOW

// VERIFICATION-SECTION

$(".inputs").keyup(function () {
    if (this.value.length == this.maxLength) {
        $(this).next('.inputs').focus();
    }
    if (this.value.length == 0)
        $(this).prev('.inputs').focus();
});


// VERIFICATION-SECTION



// ADVACNE-SEARCH

$(document).ready(function () {
    $('.advance-drop-btn').click(function () {
        $(".advance-drop-list").not($(this).parent().find(".advance-drop-list").slideToggle()).slideUp();
        event.stopPropagation();
    });
    $(document).click(function () {
        $('.advance-drop-list').slideUp('');
        event.stopPropagation();
    });
    $('.advance-drop-list').click(function () {
        event.stopPropagation();
    });
});

$(document).ready(function () {
    $('.ad-src-btn').click(function () {
        $('.before-search').slideUp('');
        $('.after-search').slideDown('');
    });
    $('.ad-clr-btn').click(function () {
        $('.before-search').slideDown('');
        $('.after-search').slideUp('');
    });
});


// ADVACNE-SEARCH

// PRODUCT-LEFT-FILTER

$(document).ready(function () {
    $('.deal-filter h2').click(function () {
        $(".deal-filter-list").not($(this).parent().find('.deal-filter-list').slideToggle('fast')).slideUp();
        event.stopPropagation();
    });

    $('.deal-filter h2').click(function () {
        $(".deal-filter h2").not($(this).toggleClass('active')).removeClass('active');
    });
});

$(document).ready(function () {
    $('#deal-search-filter-1').click(function () {
        $(".deal-search-filter-list-1").slideToggle('fast');
        event.stopPropagation();
    });

    $('#deal-search-filter-2').click(function () {
        $(".deal-search-filter-list-2").slideToggle('fast');
        event.stopPropagation();
    });
    $('#deal-search-filter-3').click(function () {
        $(".deal-search-filter-list-3").slideToggle('fast');
        event.stopPropagation();
    });

    $('.deal-search-filter-list').click(function () {
        event.stopPropagation();
    });
});

// PRODUCT-LEFT-FILTER


// PRODUCT-RIGHT-FILTER

$(document).ready(function () {
    $('.deals-inner-filter h2').click(function () {
        $(".deals-inner-filter-list").not($(this).parent().find('.deals-inner-filter-list').slideToggle('fast')).slideUp();
        event.stopPropagation();
    });

    $(document).click(function () {
        $('.deals-inner-filter-list').slideUp('fast');
    });
});


// PRODUCT-RIGHT-FILTER


// PRODUCT-SHARE

$(document).ready(function () {
    $('.product-details-in-share-btn').click(function () {
        $(".product-details-in-share-list").slideToggle();
        event.stopPropagation();
    });
});


// PRODUCT-SHARE


// SHIPPING-PAGE


$(document).ready(function () {
    $('.radio-ship').click(function () {
        $(".pickup-address").slideUp('fast');
        $(".shipping-address").slideDown('fast');
    });

    $('.radio-pickup').click(function () {
        $(".shipping-address").slideUp('fast');
        $(".pickup-address").slideDown('fast');
    });
});


// PAYMENT-SECTION

$(document).ready(function () {
    $('#card-pay').click(function () {
        $(".bank-form").slideUp('fast');
        $(".card-form").slideDown('fast');
    });

    $('#bank-pay').click(function () {
        $(".card-form").slideUp('fast');
        $(".bank-form").slideDown('fast');
    });
});

// PAYMENT-SECTION

// SHIPPING-PAGE