import { createTransport } from "nodemailer"

export async function POST(request: Request) {
  try {
    const { name, email, message, to } = await request.json()

    // Validate inputs
    if (!name || !email || !message) {
      return Response.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email) || !emailRegex.test(to)) {
      return Response.json({ error: "Invalid email format" }, { status: 400 })
    }

    const gmailUser = process.env.GMAIL_USER
    const gmailPassword = process.env.GMAIL_APP_PASSWORD

    if (!gmailUser || !gmailPassword) {
      console.error("[portfolio] Missing Gmail credentials")
      return Response.json({ error: "Email service not configured" }, { status: 500 })
    }

    // Create transporter with proper SMTP configuration
    const transporter = createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailPassword,
      },
    })

    // Send email to admin
    await transporter.sendMail({
      from: gmailUser,
      to: to,
      subject: `New Portfolio Contact: ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0e27; color: #e0e0e0; padding: 20px; border-radius: 12px; border: 1px solid #00d9ff;">
          <h2 style="color: #00d9ff; margin-bottom: 20px;">New Message from Your Portfolio</h2>
          <div style="background: #1a1f3a; padding: 20px; border-radius: 8px; border-left: 4px solid #00d9ff; margin-bottom: 20px;">
            <p style="margin: 8px 0;"><strong style="color: #00d9ff;">Name:</strong> ${name}</p>
            <p style="margin: 8px 0;"><strong style="color: #00d9ff;">Email:</strong> ${email}</p>
            <p style="margin: 8px 0;"><strong style="color: #00d9ff;">Message:</strong></p>
            <p style="white-space: pre-wrap; margin: 12px 0; line-height: 1.6;">${message}</p>
          </div>
          <p style="color: #888; font-size: 12px; margin-top: 20px; border-top: 1px solid #333; padding-top: 20px;">
            Reply directly to this email to respond to ${name}.
          </p>
        </div>
      `,
      replyTo: email,
    })

    // Send confirmation email to visitor
    await transporter.sendMail({
      from: gmailUser,
      to: email,
      subject: "We received your message",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0e27; color: #e0e0e0; padding: 20px; border-radius: 12px; border: 1px solid #00d9ff;">
          <h2 style="color: #00d9ff; margin-bottom: 20px;">Thanks for reaching out!</h2>
          <p style="margin-bottom: 16px; line-height: 1.6;">Hi ${name},</p>
          <p style="margin-bottom: 16px; line-height: 1.6;">I received your message and will get back to you as soon as possible. Thank you for your interest!</p>
          <div style="background: #1a1f3a; padding: 16px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #00d9ff;">
            <p style="margin: 4px 0; color: #00d9ff;"><strong>Your Message:</strong></p>
            <p style="white-space: pre-wrap; margin: 8px 0; line-height: 1.6;">${message}</p>
          </div>
          <p style="color: #888; font-size: 12px; margin-top: 20px; border-top: 1px solid #333; padding-top: 20px;">
            Best regards, Sage (Chukwuebuka)
          </p>
        </div>
      `,
    })

    console.log("[portfolio] Email sent successfully to", to)
    return Response.json({ success: true, message: "Email sent successfully" }, { status: 200 })
  } catch (error) {
    console.error("[portfolio] Email send error:", error)
    return Response.json({ error: "Failed to send email", details: (error as Error).message }, { status: 500 })
  }
}
