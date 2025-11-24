

new Splide('.splide', {
    type: 'slide',
    perPage: 5, // Количество видимых слайдов
     // Расстояние между слайдами
	perMove: 1, 
    arrows: true,
    pagination: false,
    breakpoints: {
        768: {
            perPage: 3
        }
    }
}).mount();

   




const menuBtn = document.querySelector('.menu__btn');
const nav__list = document.querySelector('.nav__list');
const searchEngine = document.querySelector('.search__engine');





menuBtn.addEventListener('click', () => {
    nav__list.classList.toggle('menu_open');
    searchEngine.classList.toggle('menu_open');
    menuBtn.classList.toggle('menu__Spans');

   
});




































