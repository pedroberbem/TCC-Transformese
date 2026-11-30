/*=============== MOSTRAR MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
   navToggle = document.getElementById('nav-toggle'),
   navClose = document.getElementById('nav-close')

/* Show menu */
if (navToggle) {
   navToggle.addEventListener('click', () => {
      navMenu.classList.add('show-menu')
   })
}

/* Hide menu */
if (navClose) {
   navClose.addEventListener('click', () => {
      navMenu.classList.remove('show-menu')
   })
}

/*=============== REMOVER MENU  ===============*/
const navLink = document.querySelectorAll('.nav__link')

const linkAction = () => {
   const navMenu = document.getElementById('nav-menu')
   
   navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))



/*=============== CARROSSEL DE FUNDO AO CLICAR NO BANNER ===============*/
const homeSection = document.querySelector('.home');
const homeBg = document.querySelector('.home__bg');

// Detecta se o arquivo HTML atual está dentro de uma subpasta (HTML/)
const isSubfolder = window.location.pathname.includes('/HTML/') || window.location.pathname.includes('/html/');
const basePath = isSubfolder ? '../Imagens/Fundos Gradiente/' : 'Imagens/Fundos Gradiente/';

const bgImages = [
   `${basePath}gradiente1.webp`,
   `${basePath}gradiente2.webp`,
   `${basePath}gradiente3.webp`,
   `${basePath}gradiente4.webp`,
   `${basePath}gradiente5.webp`,
   `${basePath}gradiente6.webp`,
   `${basePath}gradiente7.webp`,
   `${basePath}gradiente8.webp`,
   `${basePath}gradiente9.webp`,
   `${basePath}gradiente10.webp`,
   `${basePath}gradiente11.webp`,
   `${basePath}gradiente12.webp`,
   `${basePath}gradiente13.webp`,
   `${basePath}gradiente14.webp`,
   `${basePath}gradiente15.webp`,
   `${basePath}gradiente16.webp`
];

let currentBgIndex = 0;

if (homeSection && homeBg) {
   homeSection.style.cursor = 'pointer';

   homeSection.addEventListener('click', (event) => {
      if (event.target.closest('a, button, .home__button')) {
         return;
      }

      currentBgIndex = (currentBgIndex + 1) % bgImages.length;

      homeBg.style.opacity = '0.2';

      setTimeout(() => {
         homeBg.src = bgImages[currentBgIndex];
         homeBg.style.opacity = '1';
      }, 200);
   });
}

/* Sumir ao clicar na tela */
const homeHint = document.getElementById('home-hint');

if (homeHint && homeSection){
   const removeHint = () => {
      homeHint.classList.add('fade-out');
      homeSection.removeEventListener('click', removeHint);
   };

   homeSection.addEventListener('click', removeHint);
}