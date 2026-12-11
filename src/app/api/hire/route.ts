import { Resend } from "resend";

export const runtime = "nodejs";

const windows = new Map<string, number>();
const allowedRoles = new Set(["Social Media Manager", "Digital Marketing Executive", "Content Strategist", "Freelance project", "Other"]);

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.replace(/\u0000/g, "").trim().slice(0, max) : "";
}

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char] || char);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid form submission." }, { status: 400 });
  }

  if (clean(body.website, 500)) return Response.json({ error: "Spam detected." }, { status: 400 });

  const fullName = clean(body.fullName, 80);
  const email = clean(body.email, 254).toLowerCase();
  const company = clean(body.company, 120);
  const role = clean(body.role, 60);
  const message = clean(body.message, 500);

  if (fullName.length < 2) return Response.json({ error: "Enter your full name." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  if (!allowedRoles.has(role)) return Response.json({ error: "Choose a valid hiring option." }, { status: 400 });
  if (message.length < 10 || message.length > 500) return Response.json({ error: "Message must be between 10 and 500 characters." }, { status: 400 });

  const ip = (request.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  const now = Date.now();
  const previous = windows.get(ip);
  if (previous && now - previous < 30000) {
    return Response.json({ error: `Please wait ${Math.ceil((30000 - (now - previous)) / 1000)} seconds before sending another inquiry.` }, { status: 429 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "gadhvikeyuri@gmail.com";
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !fromEmail) return Response.json({ error: "Email service is not configured. Please email Keyuri directly." }, { status: 503 });

  windows.set(ip, now);
  const resend = new Resend(apiKey);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");

  try {
    const result = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `Hiring inquiry: ${role} — ${fullName}`,
      html: `<h2>New hiring inquiry</h2><p><strong>Full name:</strong> ${escapeHtml(fullName)}</p><p><strong>Work email:</strong> ${escapeHtml(email)}</p><p><strong>Company:</strong> ${escapeHtml(company || "Not provided")}</p><p><strong>Hiring for:</strong> ${escapeHtml(role)}</p><p><strong>Message:</strong><br>${safeMessage}</p>`,
    });
    if (result.error) return Response.json({ error: "The email provider could not send this inquiry." }, { status: 502 });
    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "The email provider could not send this inquiry." }, { status: 502 });
  }
}
