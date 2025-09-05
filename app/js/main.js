const menuHeader = document.getElementById("menu");
const exitHeader = document.getElementById("exit");
const menuMobile = document.querySelector('.menu__mobile');
const buttonheader = document.querySelector('.header__btn');
const buttonhome = document.querySelector('.home__btn');
const popup = document.querySelector('.popup');
const main = document.querySelector('main');
const header = document.querySelector('header');
const exit = document.querySelector('.popup__exit');

buttonheader.addEventListener('click', function() {
    main.classList.add('blur');
    header.classList.add('blur');
    popup.classList.remove('hidden');
    document.body.style.overflow = "hidden";
    document.body.style.pointerEvents = "none";
});

menuHeader.addEventListener('click', function() {
    main.classList.add('blur');
    menuHeader.classList.add('hidden');
    menuMobile.classList.remove('hidden');
    exitHeader.classList.remove('hidden');
    document.body.style.overflow = "hidden";
    document.body.style.pointerEvents = "none";
});

buttonhome.addEventListener('click', function() {
    main.classList.add('blur');
    header.classList.add('blur');
    popup.classList.remove('hidden');
    document.body.style.overflow = "hidden";
    document.body.style.pointerEvents = "none";
});


exit.addEventListener('click', function() {
    main.classList.remove('blur');
    header.classList.remove('blur');
    popup.classList.add('hidden');
    document.body.style.overflow = "";
    document.body.style.pointerEvents = "all";
});

exitHeader.addEventListener('click', function() {
    main.classList.remove('blur');
    popup.classList.add('hidden');
    menuHeader.classList.remove('hidden');
    exitHeader.classList.add('hidden');
    menuMobile.classList.add('hidden');
    document.body.style.overflow = "";
    document.body.style.pointerEvents = "all";
});
