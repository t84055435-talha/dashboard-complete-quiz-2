// utils/sendEmail.js
const nodemailer = require("nodemailer");

const sendEmail = async (to, message) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "yourEmail@gmail.com",
      pass: "your-app-password", // app password
    },
  });

  await transporter.sendMail({
    from: "yourEmail@gmail.com",
    to,
    subject: "Password Reset",
    text: message,
  });

  console.log("📩 Email sent");
};

module.exports = sendEmail;
