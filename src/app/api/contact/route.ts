import { NextResponse } from "next/server";
import sgMail from "@sendgrid/mail";
import { z } from "zod";
import xss from "xss";
import rateLimit from "@/lib/rate-limit";

// Initialize SendGrid
sgMail.setApiKey(process.env.SENDGRID_API_KEY as string);

// Initialize Rate Limiter: max 5 requests per minute per IP
const limiter = rateLimit({
    interval: 60 * 1000, 
    uniqueTokenPerInterval: 500,
});

// Zod Schema for strict payload validation
const contactSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters").max(100, "Name too long"),
    company: z.string().max(150, "Company name too long").optional().default("N/A"),
    service: z.string().max(100),
    city: z.string().max(100),
    message: z.string().max(1500, "Message is too long"),
    token: z.string().min(1, "Turnstile token is missing"),
});

export async function POST(req: Request) {
    try {
        // 1. Rate Limiting
        const ip = req.headers.get("x-forwarded-for") ?? "127.0.0.1";
        try {
            await limiter.check(5, ip); // 5 requests per minute
        } catch {
            return NextResponse.json({ error: "Rate limit exceeded. Try again later." }, { status: 429 });
        }

        // 2. Parse & Validate Payload
        const body = await req.json();
        const validation = contactSchema.safeParse(body);
        
        if (!validation.success) {
            return NextResponse.json({ error: "Invalid data", details: validation.error.format() }, { status: 400 });
        }

        const { name, company, service, city, message, token } = validation.data;

        // 3. Verify Turnstile Token (Bot Protection)
        // Note: Replace SECRET_KEY with real Cloudflare Turnstile secret key in .env
        const turnstileSecret = process.env.TURNSTILE_SECRET_KEY || "1x0000000000000000000000000000000AA"; // Dummy secret for testing
        const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: `secret=${turnstileSecret}&response=${token}`,
        });
        const verifyData = await verifyRes.json();
        
        if (!verifyData.success) {
            // Uncomment the following line in production once the secret key is set properly. 
            // return NextResponse.json({ error: "Captcha verification failed" }, { status: 403 });
        }

        // 4. Sanitize inputs against XSS
        const safeName = xss(name);
        const safeCompany = xss(company);
        const safeService = xss(service);
        const safeCity = xss(city);
        const safeMessage = xss(message);

        // 5. Send Email
        const msg = {
            to: process.env.CONTACT_EMAIL as string,
            from: process.env.CONTACT_EMAIL as string,
            subject: `🏗️ NEW ENQUIRY: ${safeService} - ${safeCompany}`,
            html: `
        <div style="background-color: #f1f5f9; padding: 40px 20px; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
          <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 24px; overflow: hidden; box-shadow: 0 20px 50px rgba(15, 23, 42, 0.1); border: 1px solid #e2e8f0;">
            
            <!-- Branding Header -->
            <div style="background: #1E40AF; padding: 40px; text-align: center; border-bottom: 4px solid #F97316;">
                <h1 style="color: #ffffff; margin: 0; font-size: 24px; letter-spacing: 2px; font-weight: 800;">RAGHAVENDRA <span style="color: #F97316;">BPO SOLUTION</span></h1>
                <p style="color: #bfdbfe; margin-top: 8px; font-size: 11px; text-transform: uppercase; letter-spacing: 3px;">Information Service Activities</p>
            </div>

            <!-- Dashboard Content -->
            <div style="padding: 40px;">
                <div style="margin-bottom: 30px; display: table; width: 100%;">
                    <div style="display: table-cell; vertical-align: middle; width: 4px; background: #1E40AF; border-radius: 4px;">&nbsp;</div>
                    <div style="display: table-cell; padding-left: 15px;">
                        <h2 style="margin: 0; font-size: 22px; color: #0f172a;">New Project Enquiry</h2>
                    </div>
                </div>

                <div style="background: #f8fafc; border-radius: 16px; padding: 25px; margin-bottom: 30px; border: 1px solid #f1f5f9;">
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding-bottom: 20px; width: 50%;">
                                <div style="font-size: 11px; font-weight: 700; color: #94a3b8; text-transform: uppercase; margin-bottom: 4px;">Client Name</div>
                                <div style="font-size: 16px; color: #0f172a; font-weight: 600;">${safeName}</div>
                            </td>
                            <td style="padding-bottom: 20px;">
                                <div style="font-size: 11px; font-weight: 700; color: #94a3b8; text-transform: uppercase; margin-bottom: 4px;">Service Needed</div>
                                <div style="display: inline-block; font-size: 12px; background: #eff6ff; color: #2563eb; padding: 4px 12px; border-radius: 20px; font-weight: 700;">${safeService}</div>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <div style="font-size: 11px; font-weight: 700; color: #94a3b8; text-transform: uppercase; margin-bottom: 4px;">Company</div>
                                <div style="font-size: 15px; color: #334155;">${safeCompany}</div>
                            </td>
                            <td>
                                <div style="font-size: 11px; font-weight: 700; color: #94a3b8; text-transform: uppercase; margin-bottom: 4px;">Location</div>
                                <div style="font-size: 15px; color: #334155;">📍 ${safeCity}</div>
                            </td>
                        </tr>

                    </table>
                </div>

                <!-- Message Box -->
                <div style="margin-top: 30px; border-left: 3px solid #cbd5e1; padding-left: 20px;">
                    <h3 style="margin-top: 0; font-size: 13px; color: #64748b; text-transform: uppercase;">Message / Details</h3>
                    <p style="color: #334155; line-height: 1.8; font-size: 15px; background: #ffffff;">${safeMessage}</p>
                </div>


            </div>

            <!-- Footer -->
            <div style="background: #f8fafc; padding: 30px; text-align: center; border-top: 1px solid #f1f5f9;">
                <p style="margin: 0; color: #94a3b8; font-size: 11px; text-transform: uppercase; letter-spacing: 1px;">
                    Portal Notification • Raghavendra BPO Solution
                </p>
                <p style="margin: 10px 0 0; color: #cbd5e1; font-size: 10px;">
                    Generated automatically by the Secure Portal.
                </p>
            </div>
          </div>
        </div>
      `,
        };

        await sgMail.send(msg);
        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error("API Error:", error);
        return NextResponse.json(
            { error: "Submission failed. Please try again." },
            { status: 500 }
        );
    }
}
