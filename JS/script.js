/* =========================================================
   MENU MOBILE
========================================================= */

const SCROLL_THRESHOLD = 50;

// Espera o HTML inteiro carregar antes de executar o JavaScript
document.addEventListener("DOMContentLoaded", () => {

    // Seleciona o botão do menu
    const menuButton = document.getElementById("menu-button");

    // Seleciona o menu de navegação
    const nav = document.getElementById("nav");

    // Verifica se os elementos existem
    if (menuButton && nav) {

        // Abre e fecha o menu ao clicar no botão
        menuButton.addEventListener("click", () => {
            nav.classList.toggle("active");

            // Altera o aria-expanded para acessibilidade
            const menuAberto = nav.classList.contains("active");
            menuButton.setAttribute("aria-expanded", String(menuAberto));
        });

        // Seleciona todos os links dentro do menu
        const navLinks = nav.querySelectorAll("a");

        // Fecha o menu quando clicar em um link
        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                nav.classList.remove("active");
                menuButton.setAttribute("aria-expanded", "false");
            });
        });

        // Fecha o menu quando clicar fora dele
        const fecharMenuFora = (event) => {

            // Verifica se o clique foi fora do menu e do botão
            if (
                !nav.contains(event.target) &&
                !menuButton.contains(event.target)
            ) {
                nav.classList.remove("active");
                menuButton.setAttribute("aria-expanded", "false");
            }
        };

        document.addEventListener("click", fecharMenuFora);
    }


    /* =========================================================
       HEADER AO ROLAR A PÁGINA
    ========================================================= */

    // Seleciona o cabeçalho
    const header = document.querySelector(".header");

    // Verifica se o cabeçalho existe
    if (header) {

        // Detecta quando a página é rolada
        window.addEventListener("scroll", () => {

            if (window.scrollY > SCROLL_THRESHOLD) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }

        });
    }

});