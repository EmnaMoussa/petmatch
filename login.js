var formConnexion = document.querySelector("form");

if (formConnexion) {
    formConnexion.addEventListener("submit", function (e) {
        e.preventDefault();

        var email = document.getElementById("email").value.trim();
        var motdepasse = document.getElementById("motdepasse").value;

        if (email === "" || email.indexOf("@") === -1) {
            alert("Veuillez entrer une adresse email valide.");
            return;
        }

        if (motdepasse === "") {
            alert("Veuillez entrer votre mot de passe.");
            return;
        }

        var compte = JSON.parse(localStorage.getItem("petmatch_user") || "null");
        if (compte && compte.email !== email) {
            alert("Aucun compte local ne correspond à cet email.");
            return;
        }

        localStorage.setItem("petmatch_session", JSON.stringify({ email: email }));
        alert("Connexion réussie !");
        window.location.href = "profil.html";
    });
}
