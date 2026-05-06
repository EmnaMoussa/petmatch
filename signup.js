var formInscription = document.querySelector("form");

if (formInscription) {
    formInscription.addEventListener("submit", function (e) {
        e.preventDefault();

        var prenom = document.getElementById("prenom").value.trim();
        var nom = document.getElementById("nom").value.trim();
        var email = document.getElementById("emailInscription").value.trim();
        var mdp = document.getElementById("mdp").value;
        var mdp2 = document.getElementById("mdp2").value;
        var nomAnimal = document.getElementById("nomAnimal").value.trim();
        var espece = document.getElementById("espece").value;
        var race = document.getElementById("race").value.trim();
        var age = document.getElementById("age").value;
        var bio = document.getElementById("bio").value.trim();
        var sexeEl = document.querySelector("input[name='sexeAnimal']:checked");

        if (prenom.length < 2 || nom.length < 2) {
            alert("Veuillez renseigner votre prénom et votre nom.");
            return;
        }

        if (email === "" || email.indexOf("@") === -1) {
            alert("Veuillez entrer une adresse email valide.");
            return;
        }

        if (mdp.length < 8) {
            alert("Le mot de passe doit contenir au moins 8 caractères.");
            return;
        }

        if (mdp !== mdp2) {
            alert("Les mots de passe ne correspondent pas.");
            return;
        }

        if (nomAnimal === "" || espece === "") {
            alert("Veuillez renseigner le nom et l'espèce de votre animal.");
            return;
        }

        var compte = {
            prenom: prenom,
            nom: nom,
            email: email,
            telephone: document.getElementById("telephone").value.trim(),
            dateNaissance: document.getElementById("dateNaissance").value,
            animal: {
                nom: nomAnimal,
                espece: espece,
                race: race,
                age: age,
                sexe: sexeEl ? sexeEl.value : "",
                bio: bio
            },
            prefs: Array.prototype.map.call(
                document.querySelectorAll("input[name='prefs']:checked"),
                function (el) { return el.value; }
            )
        };

        localStorage.setItem("petmatch_user", JSON.stringify(compte));
        localStorage.setItem("petmatch_session", JSON.stringify({ email: email }));
        alert("Compte créé avec succès !");
        window.location.href = "profil.html";
    });
}
