var formContact = document.getElementById("formContact");
var msgSuccesContact = document.getElementById("msg-succes-contact");

if (formContact) {
    formContact.addEventListener("submit", function(e) {
        e.preventDefault();

        var nom     = document.getElementById("c-nom").value.trim();
        var email   = document.getElementById("c-email").value.trim();
        var message = document.getElementById("c-message").value.trim();
        var sujet   = document.getElementById("c-sujet").value;

        var erreurNom     = document.getElementById("erreur-nom");
        var erreurCemail  = document.getElementById("erreur-cemail");
        var erreurMessage = document.getElementById("erreur-message");

        var valide = true;

        /* Validation nom */
        if (nom === "" || nom.length < 2) {
            erreurNom.textContent = "⚠️ Veuillez entrer votre nom.";
            document.getElementById("c-nom").style.borderColor = "#E91E8C";
            valide = false;
        } else {
            erreurNom.textContent = "";
            document.getElementById("c-nom").style.borderColor = "#4CAF50";
        }

        /* Validation email */
        if (email === "" || email.indexOf("@") === -1) {
            erreurCemail.textContent = "⚠️ Email invalide.";
            document.getElementById("c-email").style.borderColor = "#E91E8C";
            valide = false;
        } else {
            erreurCemail.textContent = "";
            document.getElementById("c-email").style.borderColor = "#4CAF50";
        }

        /* Validation sujet */
        if (sujet === "") {
            alert("⚠️ Veuillez choisir un sujet.");
            valide = false;
        }

        /* Validation message */
        if (message === "" || message.length < 10) {
            erreurMessage.textContent = "⚠️ Message trop court (minimum 10 caractères).";
            document.getElementById("c-message").style.borderColor = "#E91E8C";
            valide = false;
        } else {
            erreurMessage.textContent = "";
            document.getElementById("c-message").style.borderColor = "#4CAF50";
        }

        if (valide) {
            /* Afficher le message de succès */
            msgSuccesContact.style.display = "block";
            formContact.reset();

            /* Remettre les bordures en gris */
            var inputs = formContact.querySelectorAll("input, textarea, select");
            for (var i = 0; i < inputs.length; i++) {
                inputs[i].style.borderColor = "";
                inputs[i].style.backgroundColor = "";
            }

            /* Scroll vers le message de succès */
            msgSuccesContact.scrollIntoView({ behavior: "smooth" });

            /* Cacher après 5 secondes */
            setTimeout(function() {
                msgSuccesContact.style.display = "none";
            }, 5000);
        }
    });
}
