/* DONNÉES DES ANIMAUX */
var animaux = [
    { id: 1, nom: "Max",   race: "Labrador",       age: 3, sexe: "Mâle",    ville: "Tunis",
      bio: "Joueur et affectueux, Max adore les promenades !", photo: "chat2.jpg",   espece: "chien" },
    { id: 2, nom: "Luna",  race: "Labrador",       age: 3, sexe: "Femelle", ville: "Tunis",
      bio: "Douce et câline, Luna adore jouer au parc.",       photo: "chat1.webp",  espece: "chien" },
    { id: 3, nom: "Coco",  race: "Perroquet",      age: 1, sexe: "Mâle",    ville: "Sousse",
      bio: "Coco dit bonjour à tout le monde !",               photo: "chat3.webp",  espece: "oiseau" },
    { id: 4, nom: "Simba", race: "Maine Coon",     age: 2, sexe: "Mâle",    ville: "Bizerte",
      bio: "Majestueux et indépendant, Simba aime les câlins.", photo: "match.webp", espece: "chat" },
    { id: 5, nom: "Bella", race: "Golden Retriever", age: 4, sexe: "Femelle", ville: "Sfax",
      bio: "Bella est la meilleure amie de tout le monde.",    photo: "chat1.webp",  espece: "chien" }
];

/* Index de l'animal actuellement affiché */
var indexActuel = 0;

/* Liste filtrée selon les selects */
var animauxFiltres = animaux.slice();


/* AFFICHER L'ANIMAL COURANT */
function afficherAnimalActuel() {
    if (animauxFiltres.length === 0) {
        /* Plus d'animaux à afficher */
        var carte = document.getElementById("carte-animal");
        if (carte) {
            carte.innerHTML = "<p style='text-align:center;padding:40px'>😿 Plus de profils pour le moment !<br><a href='matches.html'>Voir mes matches 🎉</a></p>";
        }
        return;
    }

    /* On boucle si on a tout vu */
    if (indexActuel >= animauxFiltres.length) {
        indexActuel = 0;
    }

    var animal = animauxFiltres[indexActuel];

    /* Mettre à jour les éléments HTML */
    var photo = document.getElementById("animal-photo");
    var nom   = document.getElementById("animal-nom");
    var tags  = document.querySelector(".swipe-tags");
    var bio   = document.getElementById("animal-bio");
    var cpt   = document.getElementById("compteur-profil");

    if (photo) photo.src = animal.photo;
    if (nom)   nom.textContent  = animal.nom;
    if (tags) {
        tags.innerHTML = "";

        var infos = [
            animal.age + " ans",
            animal.race,
            animal.sexe,
            "📍 " + animal.ville
        ];

        for (var i = 0; i < infos.length; i++) {
            var span = document.createElement("span");
            span.textContent = infos[i];
            tags.appendChild(span);
        }
    }
    if (bio)   bio.textContent  = animal.bio;
    if (cpt)   cpt.textContent  = "Profil " + (indexActuel + 1) + " sur " + animauxFiltres.length;
}


/* SWIPE OUI (bouton ♥) */
function swiperOui() {
    var animal = animauxFiltres[indexActuel];
    if (!animal) return;

    /* Sauvegarder le like dans localStorage */
    var likes = JSON.parse(localStorage.getItem("petmatch_likes") || "[]");
    if (likes.indexOf(animal.id) === -1) {
        likes.push(animal.id);
        localStorage.setItem("petmatch_likes", JSON.stringify(likes));
    }

    /* Simulation : 1 chance sur 2 de matcher */
    var estUnMatch = Math.random() > 0.5;

    if (estUnMatch) {
        /* Ajouter dans les matches */
        var matches = JSON.parse(localStorage.getItem("petmatch_matches") || "[]");
        var dejaDedans = false;
        for (var m = 0; m < matches.length; m++) {
            if (matches[m].id === animal.id) { dejaDedans = true; break; }
        }
        if (!dejaDedans) {
            matches.push(animal);
            localStorage.setItem("petmatch_matches", JSON.stringify(matches));
        }
        afficherPopupMatch(animal.nom);
    }

    /* Passer à l'animal suivant */
    indexActuel++;
    afficherAnimalActuel();
}


/*  SWIPE NON (bouton ✗)  */
function swiperNon() {
    /* Animation de disparition rapide */
    var carte = document.getElementById("carte-animal");
    if (carte) {
        carte.style.opacity    = "0";
        carte.style.transition = "opacity 0.3s ease";

        setTimeout(function () {
            carte.style.opacity = "1";
            indexActuel++;
            afficherAnimalActuel();
        }, 300);
    } else {
        indexActuel++;
        afficherAnimalActuel();
    }
}


/* POPUP MATCH */
function afficherPopupMatch(nomAnimal) {
    var popup  = document.getElementById("popup-match");
    var texte  = document.getElementById("popup-texte");
    if (popup) {
        if (texte) texte.textContent = "💕 C'est un Match avec " + nomAnimal + " !";
        popup.style.display = "flex";
    }
}

function fermerPopup() {
    var popup = document.getElementById("popup-match");
    if (popup) popup.style.display = "none";
}

/* Fermer le popup si on clique en dehors */
window.addEventListener("click", function (e) {
    var popup = document.getElementById("popup-match");
    if (popup && e.target === popup) {
        fermerPopup();
    }
});


/* FILTRES */
var filtreEspece = document.getElementById("filtre-espece");
var filtreAge    = document.getElementById("filtre-age");
var filtreVille  = document.getElementById("filtre-ville");

function appliquerFiltres() {
    var especeVoulue = filtreEspece ? filtreEspece.value : "";
    var ageVoulu     = filtreAge    ? filtreAge.value    : "";
    var villeVoulue  = filtreVille  ? filtreVille.value  : "";

    animauxFiltres = animaux.filter(function (a) {
        var especeOk = (especeVoulue === "" || a.espece === especeVoulue);
        var villeOk  = (villeVoulue  === "" || a.ville  === villeVoulue);

        var ageOk = true;
        if (ageVoulu === "puppy")  ageOk = a.age <= 1;
        if (ageVoulu === "young")  ageOk = a.age > 1 && a.age <= 3;
        if (ageVoulu === "adult")  ageOk = a.age > 3 && a.age <= 7;
        if (ageVoulu === "senior") ageOk = a.age > 7;

        return especeOk && ageOk && villeOk;
    });

    indexActuel = 0;
    afficherAnimalActuel();
}

/* Écouter les changements de filtres */
if (filtreEspece) filtreEspece.addEventListener("change", appliquerFiltres);
if (filtreAge)    filtreAge.addEventListener("change",    appliquerFiltres);
if (filtreVille)  filtreVille.addEventListener("change",  appliquerFiltres);


/* INITIALISATION */
/* Lancer l'affichage du premier animal dès que la page est chargée */
document.addEventListener("DOMContentLoaded", function () {
    afficherAnimalActuel();
});
