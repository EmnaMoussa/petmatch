var liensNav = document.querySelectorAll("nav a");

for (var i = 0; i < liensNav.length; i++) {
    /* Si le href du lien correspond à la page actuelle */
    if (liensNav[i].href === window.location.href) {
        liensNav[i].classList.add("active");
    }
}
/*ANIMATION D'APPARITION AU SCROLL*/
var elementsAnimes = document.querySelectorAll(
    ".step-card, .match-card, .card"
);

/* Opacité initiale à 0 pour l'animation */
for (var j = 0; j < elementsAnimes.length; j++) {
    elementsAnimes[j].style.opacity    = "0";
    elementsAnimes[j].style.transition = "opacity 0.5s ease";
}

/* Vérifie si un élément est dans la zone visible de l'écran */
function estVisible(el) {
    var rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom >= 0;
}

/* Rend visibles les éléments qui sont dans l'écran */
function animerAuScroll() {
    for (var k = 0; k < elementsAnimes.length; k++) {
        if (estVisible(elementsAnimes[k])) {
            elementsAnimes[k].style.opacity = "1";
        }
    }
}

/* Lancer au chargement et à chaque scroll */
window.addEventListener("load",   animerAuScroll);
window.addEventListener("scroll", animerAuScroll);

var footerP = document.getElementById("footer-annee");
if (footerP) {
    footerP.textContent = "© " + new Date().getFullYear() + " PetMatch — Tous droits réservés";
}
