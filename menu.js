document.addEventListener('DOMContentLoaded', function () {
    const botao = document.getElementById('menuToggle');
    const menu = document.querySelector('.menu');

    if (!botao || !menu) return;

    const icone = botao.querySelector('i');
    const links = menu.querySelectorAll('.menu-link');

    function fecharMenu() {
        menu.classList.remove('aberto');
        botao.setAttribute('aria-expanded', 'false');
        icone.classList.remove('fa-xmark');
        icone.classList.add('fa-bars');
    }

    function alternarMenu() {
        const abriu = menu.classList.toggle('aberto');
        botao.setAttribute('aria-expanded', String(abriu));
        icone.classList.toggle('fa-bars', !abriu);
        icone.classList.toggle('fa-xmark', abriu);
    }

    botao.addEventListener('click', alternarMenu);

    // Fecha o menu ao clicar em qualquer link de navegação
    links.forEach(function (link) {
        link.addEventListener('click', fecharMenu);
    });

    // Fecha o menu automaticamente se a tela crescer e o hambúrguer sumir
    window.addEventListener('resize', function () {
        if (window.innerWidth > 600) {
            fecharMenu();
        }
    });
});