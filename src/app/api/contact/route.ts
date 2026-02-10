import { NextResponse } from "next/server";
import sgMail from "@sendgrid/mail";

sgMail.setApiKey(process.env.SENDGRID_API_KEY as string);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, company, service, city, message } = body;

    const msg = {
      to: process.env.CONTACT_EMAIL as string,
      from: process.env.CONTACT_EMAIL as string, // Your verified SendGrid email
      replyTo: email,
      subject: `🏗️ NEW ENQUIRY: ${service} - ${company}`,
      html: `
        <div style="background-color: #f1f5f9; padding: 40px 20px; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
          <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 24px; overflow: hidden; box-shadow: 0 20px 50px rgba(15, 23, 42, 0.1); border: 1px solid #e2e8f0;">
            
            <!-- Branding Header -->
            <div style="background: #0f172a; padding: 40px; text-align: center; border-bottom: 4px solid #4c6fff;">
                <h1 style="color: #ffffff; margin: 0; font-size: 28px; letter-spacing: 2px; font-weight: 800;">WE WORK <span style="color: #4c6fff;">INDIA</span></h1>
                <p style="color: #64748b; margin-top: 8px; font-size: 12px; text-transform: uppercase; letter-spacing: 3px;">Industrial Workforce Solutions</p>
            </div>

            <!-- Dashboard Content -->
            <div style="padding: 40px;">
                <div style="margin-bottom: 30px; display: table; width: 100%;">
                    <div style="display: table-cell; vertical-align: middle; width: 4px; background: #4c6fff; border-radius: 4px;">&nbsp;</div>
                    <div style="display: table-cell; padding-left: 15px;">
                        <h2 style="margin: 0; font-size: 22px; color: #0f172a;">New Project Enquiry</h2>
                    </div>
                </div>

                <div style="background: #f8fafc; border-radius: 16px; padding: 25px; margin-bottom: 30px; border: 1px solid #f1f5f9;">
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding-bottom: 20px; width: 50%;">
                                <div style="font-size: 11px; font-weight: 700; color: #94a3b8; text-transform: uppercase; margin-bottom: 4px;">Client Name</div>
                                <div style="font-size: 16px; color: #0f172a; font-weight: 600;">${name}</div>
                            </td>
                            <td style="padding-bottom: 20px;">
                                <div style="font-size: 11px; font-weight: 700; color: #94a3b8; text-transform: uppercase; margin-bottom: 4px;">Service Needed</div>
                                <div style="display: inline-block; font-size: 12px; background: #eff6ff; color: #2563eb; padding: 4px 12px; border-radius: 20px; font-weight: 700;">${service}</div>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <div style="font-size: 11px; font-weight: 700; color: #94a3b8; text-transform: uppercase; margin-bottom: 4px;">Company</div>
                                <div style="font-size: 15px; color: #334155;">${company}</div>
                            </td>
                            <td>
                                <div style="font-size: 11px; font-weight: 700; color: #94a3b8; text-transform: uppercase; margin-bottom: 4px;">Location</div>
                                <div style="font-size: 15px; color: #334155;">📍 ${city}</div>
                            </td>
                        </tr>
                    </table>
                </div>

                <!-- Message Box -->
                <div style="margin-top: 30px; border-left: 3px solid #cbd5e1; padding-left: 20px;">
                    <h3 style="margin-top: 0; font-size: 13px; color: #64748b; text-transform: uppercase;">Message / Details</h3>
                    <p style="color: #334155; line-height: 1.8; font-size: 15px; background: #ffffff;">${message}</p>
                </div>

                <!-- Call to Action -->
                <div style="margin-top: 40px; text-align: center;">
                    <a href="https://wa.me/${phone.replace(/\D/g, '')}" style="display: inline-block; background: #22c55e; color: #ffffff; padding: 18px 35px; border-radius: 14px; text-decoration: none; font-weight: 700; font-size: 16px; box-shadow: 0 10px 20px rgba(34, 197, 94, 0.2);">
                        Reply via WhatsApp
                    </a>
                    <div style="margin-top: 15px;">
                        <a href="mailto:${email}" style="color: #4c6fff; font-size: 14px; text-decoration: none; font-weight: 500;">Or send an Email &rarr;</a>
                    </div>
                </div>
            </div>

            <!-- Footer -->
            <div style="background: #f8fafc; padding: 30px; text-align: center; border-top: 1px solid #f1f5f9;">
                <p style="margin: 0; color: #94a3b8; font-size: 11px; text-transform: uppercase; letter-spacing: 1px;">
                    Portal Notification • We Work India Enterprises
                </p>
                <p style="margin: 10px 0 0; color: #cbd5e1; font-size: 10px;">
                    Generated automatically by the Industrial Workforce Deployment Hub.
                </p>
            </div>
          </div>
        </div>
      `,
    };

    await sgMail.send(msg);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("SendGrid UI Error:", error);
    return NextResponse.json(
      { error: "Submission failed" },
      { status: 500 }
    );
  }
}
