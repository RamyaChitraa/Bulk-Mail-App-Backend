// ================================
// 📧 Bulk Mail Backend using Node.js + Express + Nodemailer
// ================================

const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();

// ✅ 1. Define CORS options
const corsOptions = {
  origin: ["https://bulk-mail-app-frontend-psi.vercel.app/"], // Frontend URL (no trailing slash)
  methods: ["GET", "POST", "OPTIONS", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Origin", "X-Requested-With", "Content-Type", "Accept"],
};

// ✅ 2. Apply CORS middleware
app.use(cors(corsOptions));

// ✅ 3. Optional manual CORS headers (for extra safety)
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "https://bulk-mail-app-frontend-psi.vercel.app/");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept"
  );
  res.header(
    "Access-Control-Allow-Methods",
    "GET, POST, OPTIONS, PUT, PATCH, DELETE"
  );
  next();
});

// ✅ 4. Handle pre-flight OPTIONS requests
app.options("*", (req, res) => {
  res.header("Access-Control-Allow-Origin", "https://bulk-mail-app-frontend-psi.vercel.app/");
  res.header(
    "Access-Control-Allow-Methods",
    "GET, POST, OPTIONS, PUT, PATCH, DELETE"
  );
  res.header("Access-Control-Allow-Headers", "Content-Type");
  res.sendStatus(200);
});

// ✅ 5. Parse incoming JSON requests
app.use(express.json());

// ✅ 6. Configure Nodemailer Transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "ramyaramyachitra@gmail.com", // Your Gmail
    pass: "whas swbn uzep nbil", // Gmail App Password (⚠️ keep private)
  },
});

// ✅ 7. Email Template Generator
const emailTemplate = (message, recipient) => ({
  from: "ramyaramyachitra@gmail.com",
  to: recipient, // dynamic receiver
  subject: "A Message from Bulk Mail App",
  text: message || "Hi, how are you?",
});

// ✅ 8. Send Multiple Mails Function
const sendMails = async ({ message, emailList }) => {
  for (const recipient of emailList) {
    const mailOptions = emailTemplate(message, recipient);
    await transporter.sendMail(mailOptions);
    console.log(`✅ Email sent to: ${recipient}`);
  }
  return "Success";
};

// ✅ 9. POST API Endpoint to Send Mail
app.post("/sendemail", async (req, res) => {
  try {
    const response = await sendMails(req.body);
    console.log(response);
    res.status(200).send({ success: true, message: "Emails sent successfully ✅" });
  } catch (error) {
    console.error("❌ Error:", error);
    res.status(500).send({ success: false, message: "Email sending failed ❌" });
  }
});

// ✅ 10. Start the Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server Started on port ${PORT}...`);
});
