let headerEL = document.querySelector('.header');
let menuIconEl = document.querySelector('.header__menu-icon');
let mobilenavEL = document.querySelector('.mobile-nav'); 

menuIconEl.addEventListener('click', () => {
    headerEL.classList.toggle('header--colored');
    mobilenavEL.classList.toggle('mobile-nav--active');
    
})

let accordeonArrowElList = document.querySelectorAll('.accordeon__arrow');

accordeonArrowElList.forEach((arrowEl) => {
    arrowEl.addEventListener('click', (e) => {
        document.querySelectorAll('.accordeon__item').forEach((itemEl) => {
            itemEl.classList.remove('accordeon__item--open');
        })
        e.target.parentNode.classList.add('accordeon__item--open');
    })
})