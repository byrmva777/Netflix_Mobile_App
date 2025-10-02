import nodemailer from "nodemailer";

export const sendVerificationCode = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  const verificationCode = Math.floor(100000 + Math.random() * 900000);

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const mailOptions = {
      from: `"Netflix" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Your Verification Code",
      html: `
        <h2>Hello!</h2>
        <p>Your verification code is:</p>
        <h1 style="color: #dc2626;">${verificationCode}</h1>
        <p>This code is valid for a short time. Please don’t share it with anyone.</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    return res.status(200).json({
      message: "Verification code sent successfully",
      code: verificationCode,
    });
  } catch (error) {
    console.error("Email sending error:", error);
    return res.status(500).json({ message: "Failed to send email" });
  }
};
