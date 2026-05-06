var profilForm = document.getElementById("profilForm");
var distanceMax = document.getElementById("distanceMax");

function getProfilData() {
    var compte = JSON.parse(localStorage.getItem("petmatch_user") || "null");
    return compte || {
        prenom: "Ahmed",
        nom: "Ben Ghorbel",
        email: "ahmed@email.com",
        ville: "Ariana",
        animal: {
            nom: "Buddy",
            espece: "chien",
            race: "Labrador",
            age: "5",
            sexe: "male",
            bio: "Doux et sociable . Adore courir dans les parcs et rencontrer de nouveaux amis !"
        },
        prefs: ["chiens"],
        distance: "30"
    };
}

function remplirProfil() {
    var compte = getProfilData();
    var animal = compte.animal || {};

    document.getElementById("prenomProprietaire").value = compte.prenom || "";
    document.getElementById("nomProprietaire").value = compte.nom || "";
    document.getElementById("emailProprietaire").value = compte.email || "";
    document.getElementById("villeProprietaire").value = compte.ville || "";
    document.getElementById("nomAnimalProfil").value = animal.nom || "";
    document.getElementById("especeProfil").value = animal.espece || "chien";
    document.getElementById("raceProfil").value = animal.race || "";
    document.getElementById("ageProfil").value = animal.age || "";
    document.getElementById("bioProfil").value = animal.bio || "";

    var sexe = animal.sexe || "male";
    var sexeInput = document.querySelector("input[name='sexe'][value='" + sexe + "']");
    if (sexeInput) sexeInput.checked = true;

    var prefs = compte.prefs || [];
    var prefInputs = document.querySelectorAll("input[name='prefs']");
    for (var i = 0; i < prefInputs.length; i++) {
        prefInputs[i].checked = prefs.indexOf(prefInputs[i].value) !== -1;
    }

    if (distanceMax) {
        distanceMax.value = compte.distance || distanceMax.value;
        majDistance();
    }
}

function majDistance() {
    if (!distanceMax) return;
    var label = distanceMax.parentElement.querySelector("span b");
    if (label) label.textContent = distanceMax.value + " km ";
}

if (distanceMax) {
    distanceMax.addEventListener("input", majDistance);
}

if (profilForm) {
    document.addEventListener("DOMContentLoaded", remplirProfil);

    profilForm.addEventListener("submit", function (e) {
        e.preventDefault();

        var sexeEl = document.querySelector("input[name='sexe']:checked");
        var compte = {
            prenom: document.getElementById("prenomProprietaire").value.trim(),
            nom: document.getElementById("nomProprietaire").value.trim(),
            email: document.getElementById("emailProprietaire").value.trim(),
            ville: document.getElementById("villeProprietaire").value.trim(),
            animal: {
                nom: document.getElementById("nomAnimalProfil").value.trim(),
                espece: document.getElementById("especeProfil").value,
                race: document.getElementById("raceProfil").value.trim(),
                age: document.getElementById("ageProfil").value,
                sexe: sexeEl ? sexeEl.value : "",
                bio: document.getElementById("bioProfil").value.trim()
            },
            prefs: Array.prototype.map.call(
                document.querySelectorAll("input[name='prefs']:checked"),
                function (el) { return el.value; }
            ),
            distance: distanceMax ? distanceMax.value : "30"
        };

        if (compte.prenom === "" || compte.nom === "" || compte.email.indexOf("@") === -1) {
            alert("Veuillez vérifier les informations du propriétaire.");
            return;
        }

        if (compte.animal.nom === "") {
            alert("Veuillez renseigner le nom de votre animal.");
            return;
        }

        localStorage.setItem("petmatch_user", JSON.stringify(compte));
        alert("Profil sauvegardé !");
    });
}
