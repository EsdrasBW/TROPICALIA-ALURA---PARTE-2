document.addEventListener('DOMContentLoaded', function() {
   const botãodeAcessibilidade = document.getElementById('botão-acessibilidade')
   const opçõesdeAcessibilidade = document.getElementById('opções-acessibilidade')

   botãodeAcessibilidade.addEventListener('click', function () {
   botãodeAcessibilidade.classList.toggle('rotação-botão')
   opçõesdeAcessibilidade.classList.toggle('apresenta-lista')

   const botaoSelecionado = botaoDeAcessibilidade.getAttribute('aria-expanded') === 'true';
   botaoDeAcessibilidade.setAttribute('aria-expanded', !botaoSelecionado)


   })



    const aumentaFonteBotão = document.getElementById('aumentar-fonte');
     const diminuiFonteBotão = document.getElementById('diminuir-fonte');

     const alternaContraste = document.getElementById('alterna-contraste')

    let tamanhoAtualFonte = 1;

    aumentaFonteBotão.addEventListener('click', function(){
    tamanhoAtualFonte += 0.1;
    document.body.style.fontSize = '${tamanhoAtualFonte}rem'

    })
    
    diminuiFonteBotãoFonteBotão.addEventListener('click', function(){
    tamanhoAtualFonte -= 0.1;
    document.body.style.fontSize = '${tamanhoAtualFonte}rem'

    })

    alternaContraste.addEventListener('click', function() {
    document.body.classList.toggle('alto-contraste')
    })
})

ScrollReveal().reveal('#inicio', { delay: 500 });
ScrollReveal().reveal('#tropicalia', { delay: 500 });
ScrollReveal().reveal('#galeria', { delay: 500 });
ScrollReveal().reveal('#contato', { delay: 500 });