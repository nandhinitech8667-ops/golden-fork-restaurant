const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");

const app = express();

/* -------------------- MIDDLEWARE -------------------- */
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));
app.use(express.json());

/* -------------------- DATABASE -------------------- */
connectDB();

/* -------------------- MAIL CONFIG -------------------- */
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASSWORD
  }
});

/* -------------------- ROUTES -------------------- */

// Test route (JSON only)
app.get("/", (req, res) => {
  res.json({ msg: "Backend is running 🚀" });
});

// Send Mail Route
app.post("/send-mail", async (req, res) => {
  console.log("📨 /send-mail HIT");
  console.log("📨 Request body:", req.body);

  const { to, subject, message } = req.body;

  try {
    console.log("🟢 Sending mail...");
    console.log("🟢 From:", process.env.EMAIL);
    console.log("🟢 To:", to);

    const info = await transporter.sendMail({
      from: `"Saffron Palace Orders" <${process.env.EMAIL}>`,
      to,
      subject,
      text: message
    });

    console.log("✅ Mail sent");
    console.log("📩 Message ID:", info.messageId);

    res.json({
      success: true,
      msg: "Mail sent successfully"
    });

  } catch (err) {
    console.error("❌ MAIL ERROR");
    console.error(err.message);

    res.status(500).json({
      success: false,
      msg: "Mail failed"
    });
  }
});



// Auth Routes
app.use("/api/auth", require("./routes/authRoutes"));

/* -------------------- SERVER -------------------- */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
