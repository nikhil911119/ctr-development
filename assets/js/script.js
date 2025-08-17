$(document).ready(function () {
  $(".hero-slider").slick({
    slidesToShow: 1,
    dots: false,
    speed: 500,
    fade: true,
    cssEase: "linear",
    dots: true,
    
  });

  $(".showcase-slider").slick({
    slidesToShow: 3,
    dots: false,
    slidesToScroll: 1,
    pauseOnHover: false,
    pauseOnFocus: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
         dots:false,
        }
      },
      {
        breakpoint: 767.98,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
      // You can unslick at a given breakpoint now by adding:
      // settings: "unslick"
      // instead of a settings object
    ]
  });


  $(window).scroll(function () {
    if ($(window).scrollTop() > 50) {
      $(".navbar").addClass("fixed");
    } else {
      $(".navbar").removeClass("fixed");
    };


    if($(window).width()<992){
      $(".features .row").addClass("gy-3");
    }
    else{
      $(".features .row").removeClass("gy-3");

    }
  });
});
