/* =========================================================
   MENU MOBILE
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    // Seleciona o botão do menu
    const menuButton = document.getElementById("menu-button");

    // Seleciona o menu
    const nav = document.getElementById("nav");

    // Verifica se os elementos existem
    if (!menuButton || !nav) {
        console.error("Menu mobile não encontrado.");
        return;
    }

    // Abre e fecha o menu
    menuButton.addEventListener("click", (event) => {

        // Impede que o clique seja interpretado como clique fora
        event.stopPropagation();

        // Abre/fecha o menu
        nav.classList.toggle("active");

        // Verifica se está aberto
        const menuAberto = nav.classList.contains("active");

        // Atualiza acessibilidade
        menuButton.setAttribute(
            "aria-expanded",
            String(menuAberto)
        );
    });


    // =====================================================
    // FECHAR AO CLICAR EM UM LINK
    // =====================================================

    const navLinks = nav.querySelectorAll("a");

    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            nav.classList.remove("active");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );
        });

    });


    // =====================================================
    // FECHAR AO CLICAR FORA
    // =====================================================

    document.addEventListener("click", (event) => {

        if (
            !nav.contains(event.target) &&
            !menuButton.contains(event.target)
        ) {

            nav.classList.remove("active");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );
        }

    });


    // =====================================================
    // HEADER AO ROLAR
    // =====================================================

    const header = document.querySelector(".header");

    if (header) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 50) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }

        });

    }

});