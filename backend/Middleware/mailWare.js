import nodemailer from 'nodemailer';


export default async function mailMiddleware(req, res) {
  const mailData = req.mailData;
  if (!mailData) return res.status(400).json({ error: 'Missing mail data' });

  const { to, subject, html } = mailData;

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject,
      html,
    });
    res.status(200).json({ message: 'OTP sent successfully' });
  } catch (err) {
    console.error('Email send error:', err);
    res.status(500).json({ error: 'Failed to send OTP', details: err });
  }
};
