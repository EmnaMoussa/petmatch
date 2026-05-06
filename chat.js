var conversations = {
    luna: {
        nom:       "Luna 🐶",
        avatar:    "chat1.webp",
        sousTitre: "Ce week-end au parc ? 🌳",
        messages: [
            { type: "recu",   texte: "Salut ! Mon chien adore les promenades 🐶", heure: "10h30" },
            { type: "envoye", texte: "Super ! Le mien aussi !",                    heure: "10h32" },
            { type: "recu",   texte: "On organise une rencontre ? 🐾",             heure: "10h33" },
            { type: "envoye", texte: "Avec plaisir ! Ce week-end ?",               heure: "10h35" },
            { type: "recu",   texte: "Ce week-end au parc ? 🌳",                   heure: "10h36" }
        ]
    },
    max: {
        nom:        "Max 🐶",
        avatar:     "chat2.jpg",
        sousTitre:  "Max a l'air adorable ! 🐶",
        messages: [
            { type: "recu",   texte: "Max a l'air adorable ! 🐶",  heure: "09h10" },
            { type: "envoye", texte: "Merci ! Il est très joueur.", heure: "09h15" }
        ]
    },
    coco: {
        nom:        "Coco 🦜",
        avatar:     "chat3.webp",
        sousTitre:  "Coco dit \"bonjour\"",
        messages: [
            { type: "recu", texte: "Coco dit \"bonjour\" 🦜", heure: "14h00" }
        ]
    },
    simba: {
        nom:        "Simba 🐱",
        avatar:     "match.webp",
        sousTitre:  "Simba aime les câlins.",
        messages: [
            { type: "recu", texte: "Simba serait ravi de rencontrer votre animal ! 🐾", heure: "16h20" }
        ]
    }
};

/* Conversation active au démarrage */
var convActive = "luna";

var conversationParMatch = {
    "1": "max",
    "2": "luna",
    "3": "coco",
    "4": "simba"
};


/* OUVRIR UNE CONVERSATION */
function ouvrirConversation(id) {
    var conv = conversations[id];
    if (!conv) return;
    convActive = id;

    /* Mettre à jour l'en-tête */
    var avatarEl    = document.getElementById("conv-avatar");
    var nomEl       = document.getElementById("conv-nom");
    var sousTitreEl = document.getElementById("conv-sous-titre");

    if (avatarEl)    avatarEl.src = conv.avatar;
    if (nomEl)       nomEl.textContent = conv.nom;
    if (sousTitreEl) sousTitreEl.textContent = conv.sousTitre || "";

    /* Vider et reconstruire la zone de messages */
    var zone = document.getElementById("zone-messages");
    if (zone) {
        zone.innerHTML = "";

        /* Lire les messages depuis localStorage (messages envoyés par l'user) */
        var cles      = "petmatch_conv_" + id;
        var sauvegardé = JSON.parse(localStorage.getItem(cles) || "null");
        var liste      = sauvegardé || conv.messages;

        for (var i = 0; i < liste.length; i++) {
            afficherMessage(liste[i].type, liste[i].texte, liste[i].heure, conv.avatar);
        }

        zone.scrollTop = zone.scrollHeight;
    }

    /* Marquer l'item de liste comme actif */
    var items = document.querySelectorAll(".conv-item");
    for (var j = 0; j < items.length; j++) {
        items[j].classList.remove("active");
        if (items[j].getAttribute("data-id") === id) {
            items[j].classList.add("active");
        }
    }
}

/* CRÉER ET AFFICHER UNE BULLE DE MESSAGE */
function afficherMessage(type, texte, heure, avatarSrc) {
    var zone = document.getElementById("zone-messages");
    if (!zone) return;

    var wrapper = document.createElement("div");
    wrapper.classList.add("msg", type);   

    /* Avatar */
    var img = document.createElement("img");
    img.classList.add("msg-avatar");
    img.src = type === "recu" ? (avatarSrc || "chat1.webp") : "profil1.webp";
    img.alt = type === "recu" ? "avatar" : "moi";

    /* Bulle */
    var bulle = document.createElement("div");
    bulle.classList.add("msg-bulle");

    var p = document.createElement("p");
    p.textContent = texte;

    var t = document.createElement("span");
    t.classList.add("msg-heure");
    t.textContent = heure;

    bulle.appendChild(p);
    bulle.appendChild(t);

    /* Ordre : avatar gauche pour reçu, droite pour envoyé */
    if (type === "recu") {
        wrapper.appendChild(img);
        wrapper.appendChild(bulle);
    } else {
        wrapper.appendChild(bulle);
        wrapper.appendChild(img);
    }

    zone.appendChild(wrapper);
    zone.scrollTop = zone.scrollHeight;
}


/* ENVOI D'UN MESSAGE */
var formMessage = document.getElementById("formMessage");

if (formMessage) {
    formMessage.addEventListener("submit", function (e) {
        e.preventDefault();

        var champMsg = document.getElementById("champMessage");
        if (!champMsg) return;

        var texte = champMsg.value.trim();
        if (texte === "") return;

        /* Heure courante */
        var now     = new Date();
        var heure   = (now.getHours()   < 10 ? "0" : "") + now.getHours() + "h" +
                      (now.getMinutes() < 10 ? "0" : "") + now.getMinutes();

        /* Afficher le message */
        var conv = conversations[convActive];
        afficherMessage("envoye", texte, heure, conv ? conv.avatar : "");

        /* Sauvegarder dans localStorage */
        var cle      = "petmatch_conv_" + convActive;
        var existant = JSON.parse(localStorage.getItem(cle) || "null");
        var historique = existant || (conv ? conv.messages.slice() : []);
        historique.push({ type: "envoye", texte: texte, heure: heure });
        localStorage.setItem(cle, JSON.stringify(historique));

        /* Vider le champ */
        champMsg.value = "";
        champMsg.focus();

        /* Réponse automatique simulée après 5s */
        var reponsesAuto = [
            "Super idée ! 🐾",
            "On se retrouve bientôt 😊",
            "Mes disponibilités : ce week-end !",
            "Parfait ! J'ai hâte que nos animaux se rencontrent 💕"
        ];
        var reponse = reponsesAuto[Math.floor(Math.random() * reponsesAuto.length)];

        setTimeout(function () {
            afficherMessage("recu", reponse, heure, conv ? conv.avatar : "chat1.webp");

            /* Sauvegarder la réponse aussi */
            var hist2 = JSON.parse(localStorage.getItem(cle) || "[]");
            hist2.push({ type: "recu", texte: reponse, heure: heure });
            localStorage.setItem(cle, JSON.stringify(hist2));
        }, 5000);
    });
}


/* INITIALISATION */
document.addEventListener("DOMContentLoaded", function () {
    var params = new URLSearchParams(window.location.search);
    var matchId = params.get("match");
    var conversationDemandee = conversationParMatch[matchId] || "luna";
    ouvrirConversation(conversationDemandee);
});
