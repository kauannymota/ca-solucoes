/* =========================================================
   MENU MOBILE
========================================================= */

// Seleciona o botão do menu
const menuButton = document.getElementById("menu-button");

// Seleciona o menu
const nav = document.getElementById("nav");


// Quando clicar no botão
menuButton.addEventListener("click", () => {

    // Adiciona ou remove a classe active
    nav.classList.toggle("active");

});



/* =========================================================
   FECHAR MENU AO CLICAR EM UM LINK
========================================================= */

const navLinks = document.querySelectorAll(".nav a");


navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

    });

});



/* =========================================================
   HEADER AO ROLAR A PÁGINA
========================================================= */

const header = document.querySelector(".header");


window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});