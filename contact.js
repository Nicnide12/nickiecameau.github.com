function sendEmail() {
  var emailDestinataire = document.getElementById("email").value;
  var messageUtilisateur = document.getElementById("message").value;

  Email.send({
    Host : "smtp.gmail.com", // Remplacez par votre serveur SMTP
    Username : "nicnidecolec@gmail.com", // Votre adresse email
    Password : "MaisondeDavid_12", // Votre mot de passe email
    To : emailDestinataire,
    From : "votre_email@example.com",
    Body : messageUtilisateur
  }).then(
    message => alert("Message envoyé avec succès!")
  ).catch(
    error => alert("Erreur lors de l'envoi de l'email: " + error)
  );
}
