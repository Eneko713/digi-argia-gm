// Abre y cierra el menú cuando se pulsa el botón en móvil.
const botonMenu = document.querySelector(".boton-menu");
const menuPrincipal = document.querySelector(".menu-principal");

if (botonMenu && menuPrincipal) {
  botonMenu.addEventListener("click", function () {
    const estaAbierto = menuPrincipal.classList.toggle("abierto");
    botonMenu.setAttribute("aria-expanded", String(estaAbierto));
  });

  // Cierra el menú al elegir una página.
  menuPrincipal.querySelectorAll("a").forEach(function (enlace) {
    enlace.addEventListener("click", function () {
      menuPrincipal.classList.remove("abierto");
      botonMenu.setAttribute("aria-expanded", "false");
    });
  });
}
