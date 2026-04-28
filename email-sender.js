const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "votreemail@gmail.com",
    pass: "votre_mot_de_passe_application"
  }
});

const mailOptions = {
  from: "votreemail@gmail.com",
  to: "votreemail@gmail.com",
  subject: "Test Node.js",
  text: "Hello depuis Node.js !"
};

transporter.sendMail(mailOptions, function(error, info) {
  if (error) {
    console.log(error);
  } else {
    console.log("Email envoyé : " + info.response);
  }
});