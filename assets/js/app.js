
$(document).ready(function(){
    let slides = $('.hero-slide');
    let index = 0;

    setInterval(function(){
        slides.removeClass('active');
        index = (index + 1) % slides.length;
        slides.eq(index).addClass('active');
    },2500);
});

// banner part starts
$(function(){

  let slides = $('.slides');
  let index = 0;
  let timer;

  function showSlide(i){
    slides.removeClass('active');
    slides.eq(i).addClass('active');
  }

  function nextSlide(){
    index = (index + 1) % slides.length;
    showSlide(index);
  }

  function prevSlide(){
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
  }

  $('.next').click(function(){
    nextSlide();
    resetAuto();
  });

  $('.prev').click(function(){
    prevSlide();
    resetAuto();
  });

  function autoSlide(){
    timer = setInterval(nextSlide,2500);
  }

  function resetAuto(){
    clearInterval(timer);
    autoSlide();
  }

  autoSlide();
});
