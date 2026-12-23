import nodemailer from "nodemailer";

interface SendMailBody {
  subject: string;
  message: string;
}

export async function POST(req: Request) {
  try {
    const body: SendMailBody = await req.json();
    const { subject, message } = body;

    if (!subject || !message) {
      return Response.json(
        { success: false, error: "Dati mancanti" },
        { status: 400 },
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: true, // 465 SSL
      tls: {
        rejectUnauthorized: false,
      },
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Giuseppe Ferlazzo" <${process.env.SMTP_USER}>`,
      to: "giuseppeferlazzo@outlook.it", // to,
      subject,
      text: message,
      html: `<p>${message}</p>`,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("SMTP ERROR:", error);
    return Response.json(
      { success: false, error: "Errore invio email" },
      { status: 500 },
    );
  }
}
