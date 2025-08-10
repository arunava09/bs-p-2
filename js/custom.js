
$('.banner-in').slick({
  dots: true,
  speed: 300,
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: true,
  prevArrow:"<button type='button' class='slick-prev pull-left'><i class='fa fa-angle-left' aria-hidden='true'></i></button>",
  nextArrow:"<button type='button' class='slick-next pull-right'><i class='fa fa-angle-right' aria-hidden='true'></i></button>",
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        infinite: true,
        dots: true
      }
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }   
  ]
});

$(document).ready(function(){
  $(".toggle-right").click(function(){
    $(".menu-w").toggleClass("active");
  });
  
  $(".toggle-right").click(function(){
    $(".menu-bg").toggleClass("active");
  });
   $(".menu-bg").click(function(){
    $(this).toggleClass("active");
    $(".menu-w").toggleClass("active");
  });

});


$('.product-box-w').slick({
  dots: true,
  speed: 300,
  slidesToShow: 4,
  slidesToScroll: 1,
  arrows: true,
  prevArrow:"<button type='button' class='slick-prev pull-left'><i class='fa fa-angle-left' aria-hidden='true'></i></button>",
  nextArrow:"<button type='button' class='slick-next pull-right'><i class='fa fa-angle-right' aria-hidden='true'></i></button>",
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        infinite: true,
        dots: true
      }
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1
      }
    }   
  ]
});

$('.marquee').marquee({
    duration:10000,
    gap: 50,
    delayBeforeStart: 0,
    direction: 'left',
    duplicated: true
});

$('.c-product-list').slick({
  slidesToShow: 4,
  slidesToScroll:1,
  infinite: true,
  arrows: true,
  dots: false,
  autoplay: true,
  autoplaySpeed: 2500,
   prevArrow:"<button type='button' class='slick-prev c-bg-2-color'><i class='fa fa-angle-left' aria-hidden='true'></i></button>",
  nextArrow:"<button type='button' class='slick-next c-bg-color'><i class='fa fa-angle-right' aria-hidden='true'></i></button>",
  responsive: [
    {
      breakpoint: 991,
      settings: {
        slidesToShow: 3,
        slidesToScroll:1,
        infinite: true,
         dots: false,
      }
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 2,
        slidesToScroll:1,
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1
      }
    }
  ]
});


$('.c-testi-list').slick({
  arrows: true,
  slidesToShow: 1,
  infinite: true,
  dots: false,
  autoplay: true,
  autoplaySpeed: 1000,
  slidesToShow:2,
  prevArrow:"<button type='button' class='slick-prev c-bg-2-color'><i class='fa fa-angle-left' aria-hidden='true'></i></button>",
  nextArrow:"<button type='button' class='slick-next c-bg-color'><i class='fa fa-angle-right' aria-hidden='true'></i></button>",
  responsive: [
  {
      breakpoint: 1350,
      settings: {
        slidesToShow: 2
      }
    },
    {
      breakpoint: 991,
      settings: {
        slidesToShow: 1
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1
      }
    }
  ]
});