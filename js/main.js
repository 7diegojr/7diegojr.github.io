/* HEADER - LINK ATIVO */
const linksHeader = document.querySelectorAll('.header__link');
const secoes = document.querySelectorAll('main section');

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            linksHeader.forEach((link) => {
                link.classList.toggle('ativo', link.getAttribute('href') === '#' + entrada.target.id);
            });
        }
    });
}, { rootMargin: '-50% 0px -50% 0px' });

secoes.forEach((secao) => observador.observe(secao));

/* HOME - DESÇA PARA EXPLORAR */
const atualizarRolagem = () => {
    document.body.classList.toggle('fora-do-topo', window.scrollY > 40);
};

window.addEventListener('scroll', atualizarRolagem, { passive: true });
atualizarRolagem();

/* HEADER - MENU */
const header = document.querySelector('.header');
const botaoMenu = document.querySelector('.header__menu');
const iconeMenu = botaoMenu.querySelector('i');

const alternarMenu = (abrir) => {
    header.classList.toggle('menu-aberto', abrir);
    botaoMenu.setAttribute('aria-expanded', abrir);
    botaoMenu.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
    iconeMenu.className = abrir ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
};

botaoMenu.addEventListener('click', () => {
    alternarMenu(!header.classList.contains('menu-aberto'));
});

linksHeader.forEach((link) => {
    link.addEventListener('click', () => alternarMenu(false));
});

document.addEventListener('click', (evento) => {
    if (!header.contains(evento.target)) {
        alternarMenu(false);
    }
});

document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape') {
        alternarMenu(false);
    }
});

/* PROJETOS - MODAL DE VÍDEO */
const modal = document.querySelector('.modal');
const modalVideo = modal.querySelector('.modal__video');
const modalTitulo = modal.querySelector('.modal__titulo');

document.querySelectorAll('[data-video]').forEach((botao) => {
    botao.addEventListener('click', () => {
        modalTitulo.textContent = botao.dataset.titulo;
        modalVideo.src = botao.dataset.video;
        modal.showModal();
        modalVideo.play().catch(() => {});
    });
});

modal.querySelector('.modal__fechar').addEventListener('click', () => modal.close());

modal.addEventListener('click', (evento) => {
    if (evento.target === modal) {
        modal.close();
    }
});

modal.addEventListener('close', () => {
    modalVideo.pause();
    modalVideo.removeAttribute('src');
    modalVideo.load();
});
