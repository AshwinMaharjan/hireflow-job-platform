const nodemailer = require("nodemailer");

/*
 * Sends an email.
 *
 * Online (Render): Render's free plan blocks SMTP (Gmail) ports, so emails go
 * through Brevo's HTTPS API when BREVO_API_KEY is set.
 * Locally: without BREVO_API_KEY it uses Gmail SMTP (EMAIL_USER / EMAIL_PASS),
 * exactly like before.
 */

const senderEmail = () => process.env.EMAIL_FROM || process.env.EMAIL_USER;

const sendWithBrevo = async ({ to, subject, html }) => {
  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": process.env.BREVO_API_KEY,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      sender: { name: "HireFlow", email: senderEmail() },
      to: [{ email: to }],
      subject,
      htmlContent: html,
    }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(`Brevo error ${response.status}: ${data.message || JSON.stringify(data)}`);
  }

  return { messageId: data.messageId };
};

let transporter;
const sendWithGmail = async ({ to, subject, html }) => {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }

  return transporter.sendMail({
    from: `"HireFlow" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
  });
};

const sendEmail = async ({ to, subject, html }) => {
  try {
    const info = process.env.BREVO_API_KEY
      ? await sendWithBrevo({ to, subject, html })
      : await sendWithGmail({ to, subject, html });

    console.log("Email sent successfully:", info.messageId);

    return info;
  } catch (error) {
    console.error("Email sending failed:", error);
    throw error;
  }
};

module.exports = sendEmail;
