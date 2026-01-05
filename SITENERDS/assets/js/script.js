'use strict';

const menuMovel = document.querySelector('.navegacao-movel');
const botaoAbrirMenu = document.querySelector('.botao-menu-movel');
const botaoFecharMenu = document.querySelector('.botao-fechar-nav');


const alternarMenuFunc = function () { 
  menuMovel.classList.toggle('active'); 
}


if (botaoAbrirMenu) {
  botaoAbrirMenu.addEventListener('click', alternarMenuFunc);
}

if (botaoFecharMenu) {
  botaoFecharMenu.addEventListener('click', alternarMenuFunc);
}

document.querySelectorAll('.link-nav, .btn').forEach(link => {
  link.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    
   
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const idAlvo = href.substring(1);
      const elementoAlvo = document.getElementById(idAlvo);
      
      if (elementoAlvo) {
        window.scrollTo({
          top: elementoAlvo.offsetTop - 80, 
          behavior: 'smooth'
        });

        
        if (menuMovel.classList.contains('active')) alternarMenuFunc();
      }
    }
  });
});