import nodemailer from "nodemailer";
import imaps from "imap-simple";

export const mailer = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const startEmailListener = async () => {
  const config = {
    imap: {
      user: process.env.IMAP_USER,
      password: process.env.IMAP_PASS,
      host: process.env.IMAP_HOST,
      port: process.env.IMAP_PORT,
      tls: true,
      authTimeout: 30000,
      tlsOptions: { rejectUnauthorized: false },
    },
  };

  try {
    const connection = await imaps.connect(config);
    console.log("IMAP Connected Successfully");

    await connection.openBox("INBOX");
    console.log("Inbox opened!");

    // Listen to new emails
    connection.on("mail", async () => {
      console.log("New email received!");
    });

  } catch (error) {
    console.error("IMAP Failed to Connect:", error.message);
  }
};
