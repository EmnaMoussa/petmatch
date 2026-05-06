var matchesParDefaut = [
    { id: 2, nom: "Luna",  espece: "Chien",   race: "Labrador",    age: 3, ville: "Tunis",
      photo: "chat1.webp", date: "20 mars 2025" },
    { id: 1, nom: "Max",   espece: "Chien",   race: "Rottweiler",  age: 2, ville: "Sfax",
      photo: "chat2.jpg",  date: "27 mars 2025" },
    { id: 3, nom: "Coco",  espece: "Oiseau",  race: "Perroquet",   age: 1, ville: "Sousse",
      photo: "chat3.webp", date: "22 février 2026" },
    { id: 4, nom: "Simba", espece: "Chat",    race: "Maine Coon",  age: 2, ville: "Bizerte",
      photo: "match.webp", date: "26 avril 2025" }
];


/* LIRE LES MATCHES */
function getMatches() {
    var data = localStorage.getItem("petmatch_matches");
    if (data) {
        var parsed = JSON.parse(data);
        /* Si le tableau est vide, on retourne les matches par défaut */
        return parsed.length > 0 ? parsed : matchesParDefaut;
    }
    return matchesParDefaut;
}


/* CRÉER UNE CARTE MATCH EN HTML */
function creerCarteMatch(match) {
    var article = document.createElement("article");
    article.classList.add("match-card");

    /* Image */
    var img = document.createElement("img");
    img.src = match.photo || "chat1.webp";
    img.alt = match.nom;

    /* Infos */
    var div = document.createElement("div");
    div.classList.add("match-info");

    var espece = (match.espece || "").toLowerCase();
    var titre = document.createElement("h4");
    titre.textContent = match.nom + " " + (espece === "chien" ? "🐶" :
                        espece === "chat"   ? "🐱" :
                        espece === "oiseau" ? "🦜" : "🐾");

    var desc = document.createElement("p");
    desc.textContent = match.race + " · " + match.age + " ans · " + match.ville;

    var dateP = document.createElement("p");
    dateP.textContent = "Match le " + match.date;
    dateP.style.fontSize  = "0.85em";
    dateP.style.color     = "#888";

    var lien = document.createElement("a");
    lien.href          = "chat.html?match=" + match.id;
    lien.textContent   = "💬 Chatter";
    lien.classList.add("btn-chat");

    div.appendChild(titre);
    div.appendChild(desc);
    div.appendChild(dateP);
    div.appendChild(lien);

    article.appendChild(img);
    article.appendChild(div);

    return article;
}

/* AFFICHER TOUS LES MATCHES */
function afficherMatches() {
    var liste = document.getElementById("liste-matches");
    if (!liste) return; 

    var matches = getMatches();

    liste.innerHTML = "";

    if (matches.length === 0) {
        var msgVide = document.getElementById("msg-aucun-match");
        if (msgVide) msgVide.style.display = "block";
        return;
    }

    /* Créer une carte pour chaque match */
    for (var i = 0; i < matches.length; i++) {
        liste.appendChild(creerCarteMatch(matches[i]));
    }

    /* Mettre à jour le badge dans la nav (ex: "Matches 3" → "Matches n") */
    var navMatch = document.querySelector("nav a[href='matches.html']");
    if (navMatch) {
        navMatch.textContent = "Matches " + matches.length;
    }
}


/* INITIALISATION */
document.addEventListener("DOMContentLoaded", function () {
    afficherMatches();
});
