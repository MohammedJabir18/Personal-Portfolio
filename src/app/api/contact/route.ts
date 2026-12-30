import { google } from "googleapis";
import nodemailer from "nodemailer";
import { NextResponse, NextRequest } from "next/server";

const RATE_LIMIT_WINDOW = 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW });
    return false;
  }

  entry.count++;
  return entry.count > RATE_LIMIT_MAX;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function sanitizeSheetValue(value: string): string {
  if (/^[=+\-@]/.test(value)) {
    return `'${value}`;
  }
  return value;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_MESSAGE_LENGTH = 2000;
const MAX_NAME_LENGTH = 100;

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return true;
  if (
    origin === "http://localhost:3000" ||
    origin === "http://127.0.0.1:3000" ||
    origin === "https://mohammedjabir.me" ||
    origin === "https://www.mohammedjabir.me"
  ) {
    return true;
  }
  // Allow Vercel preview deployments for this repo safely
  return /^https:\/\/[a-z0-9-]+-mohammedjabir18s-projects\.vercel\.app$/i.test(origin) ||
    /^https:\/\/personal-portfolio-[a-z0-9-]+\.vercel\.app$/i.test(origin);
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { success: false, message: "Too many requests. Please wait a minute." },
        { status: 429 }
      );
    }

    const origin = req.headers.get("origin");
    if (!isAllowedOrigin(origin)) {
      return NextResponse.json({ success: false, message: "Forbidden." }, { status: 403 });
    }

    const body = await req.json();
    const { name, email, message } = body ?? {};

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "All fields are required." },
        { status: 400 }
      );
    }

    if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string") {
      return NextResponse.json({ success: false, message: "Invalid input types." }, { status: 400 });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (!cleanName || cleanName.length > MAX_NAME_LENGTH) {
      return NextResponse.json(
        { success: false, message: `Name must be 1–${MAX_NAME_LENGTH} characters.` },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!cleanMessage || cleanMessage.length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        { success: false, message: `Message must be 1–${MAX_MESSAGE_LENGTH} characters.` },
        { status: 400 }
      );
    }

    const now = new Date();
    const date = now.toLocaleDateString("en-IN", { timeZone: "Asia/Dubai" });
    const time = now.toLocaleTimeString("en-IN", { timeZone: "Asia/Dubai" });

    let sheetOk = false;
    let emailOk = false;

    const hasSheetsEnv = Boolean(
      process.env.GOOGLE_CLIENT_EMAIL &&
        process.env.GOOGLE_PRIVATE_KEY &&
        process.env.GOOGLE_SHEET_ID
    );
    const hasEmailEnv = Boolean(process.env.EMAIL_USER && process.env.EMAIL_PASS);

    if (!hasSheetsEnv && !hasEmailEnv) {
      console.error("Contact API misconfigured: neither Sheets nor Email env vars present.");
      return NextResponse.json(
        {
          success: false,
          message: "Direct form temporarily unavailable — please email jabirahmedz111@gmail.com directly.",
        },
        { status: 503 }
      );
    }

    // Independent delivery channel #1: Google Sheets (never blocks email if Sheets fails!)
    if (hasSheetsEnv) {
      try {
        const auth = new google.auth.GoogleAuth({
          credentials: {
            client_email: process.env.GOOGLE_CLIENT_EMAIL,
            private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
          },
          scopes: ["https://www.googleapis.com/auth/spreadsheets"],
        });
        const sheets = google.sheets({ version: "v4", auth });
        await sheets.spreadsheets.values.append({
          spreadsheetId: process.env.GOOGLE_SHEET_ID,
          range: "Sheet1!A:E",
          valueInputOption: "RAW",
          requestBody: {
            values: [
              [
                date,
                `${time} GST`,
                sanitizeSheetValue(cleanName),
                sanitizeSheetValue(cleanEmail),
                sanitizeSheetValue(cleanMessage),
              ],
            ],
          },
        });
        sheetOk = true;
      } catch (sheetError) {
        console.error(
          "Google Sheets delivery failed (continuing to email):",
          sheetError instanceof Error ? sheetError.message : sheetError
        );
      }
    }

    // Independent delivery channel #2: Email notification
    if (hasEmailEnv) {
      try {
        const safeName = escapeHtml(cleanName);
        const safeEmail = escapeHtml(cleanEmail);
        const safeMessage = escapeHtml(cleanMessage).replace(/\n/g, "<br />");

        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        });

        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: process.env.EMAIL_USER,
          replyTo: cleanEmail,
          subject: `Portfolio Inquiry: ${cleanName.replace(/[\r\n]/g, " ")}`,
          text: `Name: ${cleanName}\nEmail: ${cleanEmail}\n\nMessage:\n${cleanMessage}`,
          html: `
            <h3>New Portfolio Inquiry (mohammedjabir.me)</h3>
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Message:</strong></p>
            <p>${safeMessage}</p>
          `,
        });
        emailOk = true;
      } catch (emailError) {
        console.error(
          "Email delivery failed:",
          emailError instanceof Error ? emailError.message : emailError
        );
      }
    }

    if (!sheetOk && !emailOk) {
      return NextResponse.json(
        {
          success: false,
          message: "Could not deliver message right now. Please email jabirahmedz111@gmail.com directly.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Message received — I'll respond within 24 hours.",
    });
  } catch (error) {
    console.error("Contact API Error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to process message." },
      { status: 500 }
    );
  }
}
